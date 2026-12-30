import { createHash, randomBytes, randomInt } from 'node:crypto'
import { Injectable, type OnModuleInit } from '@nestjs/common'
import { Email, Role, type CheckReset, type ConfirmEmail, type ConfirmReset, type Login, type PasswordReset, type Register, type Registration, type Session, type User } from '@schinese/shared'
import { AppError } from '../common/app-error.js'
import { RateLimit } from '../common/rate-limit.js'
import { Prisma } from '../generated/prisma/client.js'
import { PrismaService } from '../prisma/prisma.service.js'
import { resetMail } from './code-mail.js'
import type { GoogleProfile } from './google-client.js'
import { Mailer } from './mailer.js'
import { hashPassword, verifyPassword } from './password.js'
import { PROFILE, toProfile } from './profile.js'

const DAY = 24 * 60 * 60 * 1000
/** The mail (code-mail.ts) and the page state it in words: change both together. */
const CODE_LIFETIME = 15 * 60 * 1000
const CODE_ATTEMPTS = 5
/** How long somebody can ask for a new code without typing everything again. */
const WAITING_LIFETIME = DAY
export const SESSION_LIFETIME = 30 * DAY
/** A session in use is extended at most this often, so that not every request writes to the database. */
const EXTEND_AFTER = DAY
/** How long a proof counts: a sign-in with Google for an account without a password, and the password for confirmSession(). */
const RECENT = 10 * 60 * 1000

const USER = { id: true, email: true } satisfies Prisma.UserSelect
const GOOGLE = 'google'
const isDuplicate = (e: unknown) => e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002'
/** The row that a new one points to is gone. */
const isOrphan = (e: unknown) => e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2003'
const codeExpired = () => new AppError(400, 'code_expired', 'The code is too old, was used, or was guessed too often')
const noAccount = () => new AppError(404, 'no_account', 'No account has this email')
/** Text in the database; anything unknown gives no rights. */
const toRole = (role: string | null) => Role.safeParse(role).data ?? null
const hashToken = (token: string) => new Uint8Array(createHash('sha256').update(token).digest())

/** What the browser sent along: its current token, if any, and its name. */
export type Client = { token?: string; userAgent: string }

@Injectable()
export class AuthService implements OnModuleInit {
  private dummyHash: string
  /** One for every place that asks for the current password, or somebody could guess more often. */
  private readonly proofByUser = new RateLimit(10, 15 * 60 * 1000)

  constructor(private readonly prisma: PrismaService, private readonly mailer: Mailer) {}

  async onModuleInit() {
    this.dummyHash = await hashPassword(randomBytes(16).toString('hex'))
  }

  /**
   * Sends a code to the email. There is no account until confirm(), so nobody can take an address that is not theirs.
   * A code and not a link: the owner of the address could click a link that a stranger caused.
   */
  async register({ email, password }: Register): Promise<Registration> {
    await this.refuseTaken(email)
    const [passwordHash, { code, data }] = await Promise.all([hashPassword(password), newCode()])
    await this.prisma.registration.deleteMany({ where: { createdAt: { lte: new Date(Date.now() - WAITING_LIFETIME) } } })
    const { id } = await this.prisma.registration.create({ data: { email, passwordHash, ...data } })
    await this.mailer.sendCode(email, code)
    return { id }
  }

  /** Who a request belongs to, also when its code is too old. */
  async waitingEmail(id: string) {
    const waiting = await this.prisma.registration.findFirst({
      where: { id, createdAt: { gt: new Date(Date.now() - WAITING_LIFETIME) } }, select: { email: true },
    })
    if (!waiting) throw new AppError(404, 'registration_over', 'This request to register is over')
    return waiting.email
  }

  async resend(id: string) {
    const email = await this.waitingEmail(id)
    await this.refuseTaken(email)
    const { code, data } = await newCode()
    // First the mail: if it fails, the code sent before still works
    await this.mailer.sendCode(email, code)
    await this.prisma.registration.updateMany({ where: { id }, data })
  }

  private async refuseTaken(email: string) {
    if (await this.prisma.user.count({ where: { email } })) throw new AppError(409, 'email_taken', 'This email already has an account')
  }

  async confirm({ id, code }: ConfirmEmail, client: Client) {
    // Counts before comparing, so that many guesses at once get no extra tries
    const { count } = await this.prisma.registration.updateMany({
      where: { id, attempts: { lt: CODE_ATTEMPTS }, expiresAt: { gt: new Date() } }, data: { attempts: { increment: 1 } },
    })
    const waiting = count ? await this.prisma.registration.findUnique({ where: { id } }) : null
    if (!waiting) throw codeExpired()
    if (!await verifyPassword(waiting.codeHash, code)) throw new AppError(400, 'wrong_code', 'Wrong code')
    const { email, passwordHash } = waiting
    try {
      return await this.prisma.$transaction(async (tx) => {
        if (!(await tx.registration.deleteMany({ where: { id } })).count) throw codeExpired()
        const user = await tx.user.create({ data: { email, passwordHash }, select: USER })
        await tx.registration.deleteMany({ where: { email } })
        return { user, token: await this.startSession(tx, user.id, client) }
      })
    } catch (e) {
      // The unique index decides, so two requests at once cannot both succeed
      if (isDuplicate(e)) throw new AppError(409, 'email_taken', 'This email already has an account')
      throw e
    }
  }

  async login({ email, password }: Login, client: Client) {
    const found = await this.prisma.user.findUnique({ where: { email }, select: { ...USER, passwordHash: true } })
    // Always verify something: a quick answer would reveal that the email is unknown or has no password
    const right = await verifyPassword(found?.passwordHash ?? this.dummyHash, password)
    if (!found?.passwordHash || !right) throw new AppError(401, 'invalid_credentials', 'Wrong email or password')
    const token = await this.prisma.$transaction(async (tx) => {
      // Locks the row: a password changed in the meantime has ended all sessions, and this one must not slip through
      const { count } = await tx.user.updateMany({ where: { id: found.id, passwordHash: found.passwordHash }, data: { passwordHash: found.passwordHash } })
      if (!count) throw new AppError(401, 'invalid_credentials', 'Wrong email or password')
      await tx.session.deleteMany({ where: { userId: found.id, expiresAt: { lte: new Date() } } })
      return this.startSession(tx, found.id, client)
    })
    return { user: { id: found.id, email: found.email }, token }
  }

  async findAccount(email: string): Promise<User> {
    const user = await this.prisma.user.findUnique({ where: { email }, select: USER })
    if (!user) throw noAccount()
    return user
  }

  /** Sends a code for a new password. Earlier codes keep working, so that a stranger who asks does not cancel the owner's. */
  async askReset({ id: userId, email }: User): Promise<PasswordReset> {
    const { code, data } = await newCode()
    await this.prisma.passwordReset.deleteMany({ where: { expiresAt: { lte: new Date() } } })
    // First the mail: if it fails, no request is left behind
    await this.mailer.sendCode(email, code, resetMail)
    try {
      return await this.prisma.passwordReset.create({ data: { userId, ...data }, select: { id: true } })
    } catch (e) {
      // The account was deleted while the mail was on its way
      if (isOrphan(e)) throw noAccount()
      throw e
    }
  }

  /** The request and its account if the code is right; every call counts as a guess. */
  private async guessReset({ id, code }: CheckReset) {
    // Counts before comparing, as in confirm()
    const { count } = await this.prisma.passwordReset.updateMany({
      where: { id, attempts: { lt: CODE_ATTEMPTS }, expiresAt: { gt: new Date() } }, data: { attempts: { increment: 1 } },
    })
    const waiting = count ? await this.prisma.passwordReset.findUnique({ where: { id }, include: { user: { select: USER } } }) : null
    if (!waiting) throw codeExpired()
    if (!await verifyPassword(waiting.codeHash, code)) throw new AppError(400, 'wrong_code', 'Wrong code')
    return waiting
  }

  /** Changes nothing. confirmReset() checks the code again, because this answer reaches only the browser. */
  async checkReset(body: CheckReset) {
    await this.guessReset(body)
    // A right code is no guess: it has to work again with the password, also after four wrong ones
    await this.prisma.passwordReset.updateMany({ where: { id: body.id, attempts: { gt: 0 } }, data: { attempts: { decrement: 1 } } })
  }

  /** Sets the new password, also the first one of an account that only used Google, and signs in here and nowhere else. */
  async confirmReset({ id, code, password }: ConfirmReset, client: Client) {
    const { user } = await this.guessReset({ id, code })
    const passwordHash = await hashPassword(password)
    const token = await this.prisma.$transaction(async (tx) => {
      // Locks the account first, so that of two resets at once the second finds its request gone
      const { count } = await tx.user.updateMany({ where: { id: user.id }, data: { passwordHash } })
      if (!count || !(await tx.passwordReset.deleteMany({ where: { id } })).count) throw codeExpired()
      await this.endResets(tx, user.id)
      await this.endSessions(tx, user.id)
      return this.startSession(tx, user.id, client)
    })
    return { user, token }
  }

  /** A changed password makes every code that was sent before useless. */
  async endResets(tx: Prisma.TransactionClient, userId: string) {
    await tx.passwordReset.deleteMany({ where: { userId } })
  }

  /**
   * Opens the account linked to this person at Google, else links the account with the same email, else creates one.
   * Safe because both sides have proved that the address is theirs: Google here, the code in confirm().
   */
  async loginWithGoogle(profile: GoogleProfile, client: Client): Promise<string> {
    const email = verifiedEmail(profile)
    const key = { provider_subject: { provider: GOOGLE, subject: profile.subject } }
    const signIn = () => this.prisma.$transaction(async (tx) => {
      const known = await tx.identity.findUnique({ where: key })
      if (known) {
        if (known.email !== email) await tx.identity.update({ where: key, data: { email } })
        await tx.session.deleteMany({ where: { userId: known.userId, expiresAt: { lte: new Date() } } })
        return this.startSession(tx, known.userId, client)
      }
      const same = await tx.user.findUnique({ where: { email }, select: { id: true, identities: { where: { provider: GOOGLE } } } })
      if (same) {
        if (same.identities.length) throw new AppError(409, 'google_email_taken', 'The account with this email is linked to another Google account')
        await tx.identity.create({ data: { ...key.provider_subject, userId: same.id, email } })
        await tx.session.deleteMany({ where: { userId: same.id, expiresAt: { lte: new Date() } } })
        return this.startSession(tx, same.id, client)
      }
      const { first, last } = profile
      const user = await tx.user.create({
        data: { email, first, last, identities: { create: { provider: GOOGLE, subject: profile.subject, email } } }, select: USER,
      })
      return this.startSession(tx, user.id, client)
    })
    // Another request created or linked the account in the same moment; the second look finds it
    return signIn().catch((e) => { if (isDuplicate(e)) return signIn(); throw e })
  }

  async linkGoogle(userId: string, profile: GoogleProfile) {
    const email = verifiedEmail(profile)
    const { subject } = profile
    const check = async () => {
      const found = await this.prisma.identity.findMany({ where: { provider: GOOGLE, OR: [{ subject }, { userId }] } })
      if (found.some((i) => i.userId !== userId)) throw new AppError(409, 'google_in_use', 'This Google account belongs to another account')
      if (found.some((i) => i.subject !== subject)) throw new AppError(409, 'google_already_linked', 'Another Google account is linked')
      return found.length > 0
    }
    if (await check()) return
    try {
      await this.prisma.identity.create({ data: { provider: GOOGLE, subject, userId, email } })
    } catch (e) {
      if (!isDuplicate(e) || !await check()) throw e
    }
  }

  async unlinkGoogle(userId: string) {
    const where = { userId, provider: GOOGLE }
    // One statement checks and deletes, so nothing can change in between
    const { count } = await this.prisma.identity.deleteMany({ where: { ...where, user: { passwordHash: { not: null } } } })
    if (!count && await this.prisma.identity.count({ where })) {
      throw new AppError(409, 'last_sign_in_method', 'The account has no password, so this is the only way to sign in')
    }
  }

  /** For an account without a password: a new sign-in with its own Google account, which confirm() then accepts for a while. */
  async confirmWithGoogle(userId: string, { subject }: GoogleProfile, client: Client): Promise<string> {
    if (!await this.prisma.identity.count({ where: { provider: GOOGLE, subject, userId } })) {
      throw new AppError(403, 'google_wrong_account', 'This is not the Google account that is linked')
    }
    return this.prisma.$transaction((tx) => this.startSession(tx, userId, client))
  }

  /**
   * Makes sure that the owner is at the keyboard, not somebody who found an open browser.
   * Gives the stored hash; a change must apply only while it is still the same.
   */
  async prove(userId: string, token: string | undefined, password: string | undefined): Promise<string | null> {
    this.proofByUser.hit(userId)
    const user = await this.prisma.user.findUnique({ where: { id: userId }, select: { passwordHash: true } })
    if (!user) throw new AppError(401, 'unauthorized', 'Sign in first')
    if (user.passwordHash) {
      if (!password || !await verifyPassword(user.passwordHash, password)) throw new AppError(400, 'wrong_password', 'Wrong password')
      this.proofByUser.clear(userId)
      return user.passwordHash
    }
    const recent = token && await this.prisma.session.count({
      where: { tokenHash: hashToken(token), userId, createdAt: { gt: new Date(Date.now() - RECENT) } },
    })
    if (!recent) throw new AppError(403, 'confirmation_needed', 'Sign in with Google again first')
    return null
  }

  /** Remembers in this session that the owner is at the keyboard, for requireConfirmed(). */
  async confirmSession(userId: string, token: string, password: string) {
    await this.requirePassword(userId)
    await this.prove(userId, token, password)
    await this.prisma.session.updateMany({ where: { tokenHash: hashToken(token) }, data: { confirmedAt: new Date() } })
  }

  /** Lets nobody through who has not typed the password in this session a moment ago. */
  async requireConfirmed(userId: string, token: string) {
    if (await this.prisma.session.count({ where: { tokenHash: hashToken(token), confirmedAt: { gt: new Date(Date.now() - RECENT) } } })) return
    await this.requirePassword(userId)
    throw new AppError(403, 'password_needed', 'Type the password again first')
  }

  /** An account that only uses Google has to set one first. */
  private async requirePassword(userId: string) {
    if (await this.prisma.user.count({ where: { id: userId, passwordHash: null } })) throw new AppError(403, 'password_missing', 'Set a password first')
  }

  /** Asked anew for every request, so that a role that was taken away is gone at once. */
  async role(userId: string): Promise<Role | null> {
    const user = await this.prisma.user.findUnique({ where: { id: userId }, select: { role: true } })
    return user && toRole(user.role)
  }

  /** Ends the sessions of this person in every browser, except the one with this token. */
  async endSessions(tx: Prisma.TransactionClient, userId: string, except?: string) {
    await tx.session.deleteMany({ where: { userId, ...(except && { tokenHash: { not: hashToken(except) } }) } })
  }

  async describe(userId: string): Promise<Pick<Session, 'signIn' | 'profile' | 'role'>> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId }, select: { ...PROFILE, passwordHash: true, role: true, identities: { where: { provider: GOOGLE }, select: { email: true } } },
    })
    // Deleted in this very moment
    if (!user) return {}
    return {
      signIn: { password: !!user.passwordHash, google: user.identities[0]?.email ?? null },
      profile: toProfile(user),
      role: toRole(user.role),
    }
  }

  async logout(token: string) {
    await this.prisma.session.deleteMany({ where: { tokenHash: hashToken(token) } })
  }

  /** The user of a valid session, or null. extended: the cookie needs a new date as well. */
  async findSession(token: string): Promise<{ user: User; extended: boolean } | null> {
    const tokenHash = hashToken(token)
    const now = Date.now()
    const session = await this.prisma.session.findUnique({ where: { tokenHash }, include: { user: { select: USER } } })
    if (!session || session.expiresAt.getTime() <= now) return null
    if (now - session.lastUsedAt.getTime() < EXTEND_AFTER) return { user: session.user, extended: false }
    // updateMany: the session may have ended in the meantime, and then there is nothing to extend
    const { count } = await this.prisma.session.updateMany({
      where: { tokenHash },
      data: { lastUsedAt: new Date(now), expiresAt: new Date(now + SESSION_LIFETIME) },
    })
    return count ? { user: session.user, extended: true } : null
  }

  /** Every sign-in gets a new token; the one this browser had before stops working. */
  private async startSession(tx: Prisma.TransactionClient, userId: string, { token: old, userAgent }: Client) {
    if (old) await tx.session.deleteMany({ where: { tokenHash: hashToken(old) } })
    const token = randomBytes(32).toString('base64url')
    await tx.session.create({
      data: { tokenHash: hashToken(token), userId, expiresAt: new Date(Date.now() + SESSION_LIFETIME), userAgent: userAgent.slice(0, 300) },
    })
    return token
  }
}

async function newCode() {
  const code = String(randomInt(1_000_000)).padStart(6, '0')
  return { code, data: { codeHash: await hashPassword(code), attempts: 0, expiresAt: new Date(Date.now() + CODE_LIFETIME) } }
}

/** Google's answer counts only if Google itself has confirmed the address. */
function verifiedEmail({ email, emailVerified }: GoogleProfile) {
  const parsed = Email.safeParse(email)
  if (!emailVerified || !parsed.success) throw new AppError(403, 'google_unverified', 'Google has not verified this email')
  return parsed.data
}
