import { createHash, randomBytes } from 'node:crypto'
import { Injectable, type OnModuleInit } from '@nestjs/common'
import type { Login, Register, User } from '@schinese/shared'
import { AppError } from '../common/app-error.js'
import { Prisma } from '../generated/prisma/client.js'
import { PrismaService } from '../prisma/prisma.service.js'
import { hashPassword, verifyPassword } from './password.js'

const DAY = 24 * 60 * 60 * 1000
export const SESSION_LIFETIME = 30 * DAY
/** A session in use is extended at most this often, so that not every request writes to the database. */
const EXTEND_AFTER = DAY

const USER = { id: true, email: true } satisfies Prisma.UserSelect
const hashToken = (token: string) => new Uint8Array(createHash('sha256').update(token).digest())

/** What the browser sent along: its current token, if any, and its name. */
export type Client = { token?: string; userAgent: string }

@Injectable()
export class AuthService implements OnModuleInit {
  private dummyHash: string

  constructor(private readonly prisma: PrismaService) {}

  async onModuleInit() {
    this.dummyHash = await hashPassword(randomBytes(16).toString('hex'))
  }

  async register({ email, password }: Register, client: Client) {
    const passwordHash = await hashPassword(password)
    try {
      return await this.prisma.$transaction(async (tx) => {
        const user = await tx.user.create({ data: { email, passwordHash }, select: USER })
        return { user, token: await this.startSession(tx, user.id, client) }
      })
    } catch (e) {
      // The unique index decides, so two requests at once cannot both succeed
      if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002') {
        throw new AppError(409, 'email_taken', 'This email already has an account')
      }
      throw e
    }
  }

  async login({ email, password }: Login, client: Client) {
    const found = await this.prisma.user.findUnique({ where: { email }, select: { ...USER, passwordHash: true } })
    // Always verify something: a quick answer would reveal that the email is unknown or has no password
    const right = await verifyPassword(found?.passwordHash ?? this.dummyHash, password)
    if (!found?.passwordHash || !right) throw new AppError(401, 'invalid_credentials', 'Wrong email or password')
    const token = await this.prisma.$transaction(async (tx) => {
      await tx.session.deleteMany({ where: { userId: found.id, expiresAt: { lte: new Date() } } })
      return this.startSession(tx, found.id, client)
    })
    return { user: { id: found.id, email: found.email }, token }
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
