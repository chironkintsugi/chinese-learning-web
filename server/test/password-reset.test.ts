import { ApiError, PasswordReset, Session } from '@schinese/shared'
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { GoogleClient } from '../src/auth/google-client.js'
import { Mailer } from '../src/auth/mailer.js'
import { AppError } from '../src/common/app-error.js'
import { PrismaService } from '../src/prisma/prisma.service.js'
import { startApp, type TestApp } from './app.js'
import { openBrowser, password } from './browser.js'
import { CLIENT, startFakeGoogle, type FakeGoogle } from './fake-google.js'

const AN = 'an@example.com'
const BINH = 'binh@example.com'
const next = 'a completely new one'

let server: TestApp
let db: PrismaService
let google: FakeGoogle
beforeAll(async () => {
  google = await startFakeGoogle()
  server = await startApp({ ...CLIENT, PUBLIC_URL: 'http://localhost:5173' })
  server.app.get(GoogleClient).issuer = new URL(google.issuer)
  db = server.app.get(PrismaService)
})
afterAll(async () => {
  await server?.close()
  await google?.close()
})
beforeEach(async () => {
  await db.user.deleteMany()
  await db.registration.deleteMany()
})

const browser = (ip?: string) => openBrowser(server, google, ip)
type Browser = ReturnType<typeof browser>
const registered = async (email = AN) => {
  const b = browser()
  await b.register(email)
  return b
}
const signIn = (word: string, email = AN, b = browser()) => b.send('POST', '/auth/login', { email, password: word })
const signedIn = async (b: Browser) => !!(await b.session()).user
/** Status and, after a failure, the code. */
const result = ({ status, text }: { status: number; text: string }) => [status, ...(status < 400 ? [] : [ApiError.parse(JSON.parse(text)).error.code])]

const request = (email = AN, b = browser()) => b.send('POST', '/auth/password/reset', { email })
/** Asks for a code and gives what the owner of the mailbox then knows. */
const ask = async (email = AN) => {
  const res = await request(email)
  return { id: PasswordReset.parse(JSON.parse(res.text)).id, code: server.codes.get(email)! }
}
const confirm = (body: object, b = browser()) => b.send('POST', '/auth/password/reset/confirm', { password: next, ...body })
const check = (body: object, b = browser()) => b.send('POST', '/auth/password/reset/check', body)
const wrong = (code: string) => (code === '000000' ? '000001' : '000000')

describe('asking for a code', () => {
  it('sends the mail for resetting and changes nothing yet', async () => {
    const a = await registered()
    const res = await request(' An@Example.com')
    expect([res.status, res.set, Object.keys(JSON.parse(res.text))]).toEqual([201, [], ['id']])
    expect(server.subjects.get(AN)).toBe(`Mã đặt lại mật khẩu SCHINESE: ${server.codes.get(AN)}`)
    expect(await signedIn(a)).toBe(true)
    expect(result(await signIn(password))).toEqual([200])
  })
  it('says when the email has no account, also while a registration is waiting', async () => {
    await browser().send('POST', '/auth/register', { email: AN, password })
    expect(result(await request())).toEqual([404, 'no_account'])
    expect(result(await request('an'))).toEqual([400, 'invalid_input'])
    expect(await db.passwordReset.count()).toBe(0)
  })
  it('stores no readable code', async () => {
    await registered()
    const { code } = await ask()
    const [row] = await db.passwordReset.findMany()
    expect(row.codeHash).toMatch(/^\$argon2id\$/)
    expect(Object.values(row)).not.toContain(code)
  })
  it('leaves no request behind when the mail cannot be sent', async () => {
    await registered()
    const other = await startApp({ SMTP_HOST: '127.0.0.1', SMTP_PORT: 1, SMTP_USER: 'me@example.com', SMTP_PASSWORD: 'x' })
    const res = await other.call('/auth/password/reset', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: AN }) })
    expect(result({ status: res.status, text: await res.text() })).toEqual([503, 'mail_failed'])
    await other.close()
    expect(await db.passwordReset.count()).toBe(0)
  })
  it('a failed mail does not cancel a code sent before', async () => {
    await registered()
    const asked = await ask()
    const mailer = server.app.get(Mailer)
    const send = mailer.sendCode
    mailer.sendCode = async () => { throw new AppError(503, 'mail_failed', 'The mail could not be sent') }
    try {
      expect(result(await request())).toEqual([503, 'mail_failed'])
    } finally {
      mailer.sendCode = send
    }
    expect(result(await confirm(asked))).toEqual([200])
  })
  it('answers like an unknown email when the account is deleted while the mail is on its way', async () => {
    await registered()
    const mailer = server.app.get(Mailer)
    const send = mailer.sendCode
    mailer.sendCode = async () => { await db.user.deleteMany() }
    try {
      expect(result(await request())).toEqual([404, 'no_account'])
    } finally {
      mailer.sendCode = send
    }
  })
  it('removes requests that are too old, and keeps the others', async () => {
    await registered()
    const old = await ask()
    await db.passwordReset.updateMany({ data: { expiresAt: new Date(Date.now() - 1000) } })
    const [first, second] = [await ask(), await ask()]
    const ids = (await db.passwordReset.findMany()).map((r) => r.id)
    expect(ids.sort()).toEqual([first.id, second.id].sort())
    expect(ids).not.toContain(old.id)
  })
})

describe('setting the new password', () => {
  it('signs in here, ends every earlier session and replaces the old password', async () => {
    const [a, b] = [await registered(), browser()]
    await signIn(password, AN, b)
    const c = browser()
    const res = await confirm(await ask(), c)
    expect(result(res)).toEqual([200])
    expect(Session.parse(JSON.parse(res.text))).toEqual({ user: { id: expect.any(String), email: AN } })
    expect(res.set).toEqual([expect.stringMatching(/^schinese_session=[\w-]{43}; Max-Age=2592000; Path=\/; Expires=.+; HttpOnly; SameSite=Lax$/)])
    expect([await signedIn(a), await signedIn(b), await signedIn(c)]).toEqual([false, false, true])
    expect(result(await signIn(password))).toEqual([401, 'invalid_credentials'])
    expect(result(await signIn(next))).toEqual([200])
  })
  it('works in a browser that is signed in, and its old cookie stops working', async () => {
    const a = await registered()
    const old = browser()
    for (const [name, value] of a.cookies) old.cookies.set(name, value)
    expect(result(await confirm(await ask(), a))).toEqual([200])
    expect([await signedIn(a), await signedIn(old)]).toEqual([true, false])
  })
  it('keeps the account and its data', async () => {
    const a = await registered()
    await a.send('PATCH', '/me', { first: 'An' })
    const before = await db.user.findFirstOrThrow()
    await confirm(await ask())
    const after = await db.user.findFirstOrThrow()
    expect(after).toEqual({ ...before, passwordHash: expect.any(String) })
    expect(after.passwordHash).not.toBe(before.passwordHash)
  })
  it('changes only the account the code was sent for', async () => {
    const [, binh] = [await registered(), await registered(BINH)]
    const [an, other] = [await ask(), await ask(BINH)]
    if (an.code !== other.code) expect(result(await confirm({ id: other.id, code: an.code }))).toEqual([400, 'wrong_code'])
    expect(result(await confirm({ ...an, email: BINH }))).toEqual([200])
    expect(await signedIn(binh)).toBe(true)
    expect(result(await signIn(password, BINH))).toEqual([200])
    // The request of the other person is still there
    expect(result(await confirm(other))).toEqual([200])
  })
  it('gives an account that only used Google a password and keeps Google', async () => {
    const a = browser()
    await a.google()
    const c = browser()
    expect(result(await confirm(await ask(), c))).toEqual([200])
    expect((await c.session()).signIn).toEqual({ password: true, google: AN })
    expect(await signedIn(a)).toBe(false)
    expect(result(await signIn(next))).toEqual([200])
    await a.google()
    expect((await a.session()).user).toEqual((await c.session()).user)
  })
})

describe('checking the code before the password is chosen', () => {
  beforeEach(() => registered())

  it('says whether the code is right, signs nobody in, and changes nothing', async () => {
    const { id, code } = await ask()
    const b = browser()
    expect(result(await check({ id, code: wrong(code) }, b))).toEqual([400, 'wrong_code'])
    const res = await check({ id, code }, b)
    expect([res.status, res.set, res.text]).toEqual([204, [], ''])
    expect(await signedIn(b)).toBe(false)
    expect(result(await signIn(password))).toEqual([200])
    expect(result(await confirm({ id, code }))).toEqual([200])
    expect(result(await check({ id, code }))).toEqual([400, 'code_expired'])
  })
  it('a right code works for the password also after four wrong ones, and when it was checked often', async () => {
    const { id, code } = await ask()
    for (let i = 0; i < 4; i++) await check({ id, code: wrong(code) })
    for (let i = 0; i < 3; i++) expect(result(await check({ id, code }))).toEqual([204])
    expect(result(await confirm({ id, code }))).toEqual([200])
  })
  it('shares the five guesses with setting the password, also when they arrive at once', async () => {
    const { id, code } = await ask()
    const all = await Promise.all(Array.from({ length: 8 }, (_, i) => (i % 2 ? check : confirm)({ id, code: wrong(code) })))
    expect(all.map((r) => result(r)[1]).sort()).toEqual([...Array(3).fill('code_expired'), ...Array(5).fill('wrong_code')])
    expect(result(await check({ id, code }))).toEqual([400, 'code_expired'])
    expect(result(await confirm({ id, code }))).toEqual([400, 'code_expired'])
  })
  it('refuses a code that is too old, malformed or for another request', async () => {
    const { id, code } = await ask()
    expect(result(await check({ id, code: '12345' }))).toEqual([400, 'invalid_input'])
    expect(result(await check({ id: '00000000-0000-4000-8000-000000000001', code }))).toEqual([400, 'code_expired'])
    await db.passwordReset.updateMany({ data: { expiresAt: new Date(Date.now() - 1000) } })
    expect(result(await check({ id, code }))).toEqual([400, 'code_expired'])
  })
})

describe('the code', () => {
  beforeEach(() => registered())

  it('allows five guesses, also when they arrive at once', async () => {
    const { id, code } = await ask()
    const all = await Promise.all(Array.from({ length: 8 }, () => confirm({ id, code: wrong(code) })))
    expect(all.map((r) => result(r)[1]).sort()).toEqual([...Array(3).fill('code_expired'), ...Array(5).fill('wrong_code')])
    expect(result(await confirm({ id, code }))).toEqual([400, 'code_expired'])
    expect(result(await signIn(password))).toEqual([200])
  })
  it('is refused when it is too old', async () => {
    const asked = await ask()
    const { expiresAt } = await db.passwordReset.findFirstOrThrow()
    expect(Math.abs(expiresAt.getTime() - Date.now() - 15 * 60_000)).toBeLessThan(10_000)
    await db.passwordReset.updateMany({ data: { expiresAt: new Date(Date.now() - 1000) } })
    expect(result(await confirm(asked))).toEqual([400, 'code_expired'])
    expect(result(await signIn(password))).toEqual([200])
  })
  it('works once, and takes the other codes of the account with it', async () => {
    const [first, second] = [await ask(), await ask()]
    expect(result(await confirm(first))).toEqual([200])
    for (const asked of [first, second]) expect(result(await confirm({ ...asked, password: 'yet another password' }))).toEqual([400, 'code_expired'])
    expect(result(await signIn(next))).toEqual([200])
  })
  it('is not used up by a password that is too short or a made-up request', async () => {
    const asked = await ask()
    expect(result(await confirm({ ...asked, password: 'short' }))).toEqual([400, 'invalid_input'])
    expect(result(await confirm({ ...asked, id: '00000000-0000-4000-8000-000000000001' }))).toEqual([400, 'code_expired'])
    expect((await db.passwordReset.findFirstOrThrow()).attempts).toBe(0)
  })
  it.each([['the same code', true], ['two codes', false]])('of two resets at once with %s, one succeeds', async (_, same) => {
    const first = await ask()
    const second = same ? first : await ask()
    const passwords = ['the first password', 'the second password']
    const all = await Promise.all([first, second].map((asked, i) => confirm({ ...asked, password: passwords[i] })))
    expect(all.map(result).sort()).toEqual([[200], [400, 'code_expired']])
    const winner = all.findIndex((r) => r.status === 200)
    expect(result(await signIn(passwords[winner]))).toEqual([200])
    expect(result(await signIn(passwords[1 - winner]))).toEqual([401, 'invalid_credentials'])
  })
  it('ends when the password is changed on the profile page', async () => {
    const a = browser()
    await signIn(password, AN, a)
    const asked = await ask()
    expect(result(await a.send('POST', '/me/password', { current: password, password: 'changed on the profile' }))).toEqual([204])
    expect(result(await confirm(asked))).toEqual([400, 'code_expired'])
    expect(result(await signIn('changed on the profile'))).toEqual([200])
  })
  it('ends when the account is deleted', async () => {
    const asked = await ask()
    await db.user.deleteMany()
    expect(await db.passwordReset.count()).toBe(0)
    expect(result(await confirm(asked))).toEqual([400, 'code_expired'])
  })
})

describe('limits', () => {
  it('sends five codes to one account, and more after a reset', async () => {
    await registered()
    const asked = await ask()
    const more = await Promise.all(Array.from({ length: 5 }, () => request()))
    expect(more.map((r) => r.status).sort()).toEqual([201, 201, 201, 201, 429])
    expect(result(await confirm(asked))).toEqual([200])
    expect(result(await request())).toEqual([201])
  })
  it('a reset forgives failed sign-ins', async () => {
    await registered()
    await Promise.all(Array.from({ length: 10 }, () => signIn('wrong')))
    expect(result(await signIn(password))).toEqual([429, 'too_many_requests'])
    await confirm(await ask())
    expect(result(await signIn(next))).toEqual([200])
  })
  it('stops one address that asks or guesses a lot', async () => {
    const a = browser('10.8.8.8')
    const asks = await Promise.all(Array.from({ length: 21 }, (_, i) => request(`x${i}@example.com`, a)))
    expect(asks.filter((r) => r.status === 429)).toHaveLength(1)
    const body = { id: '00000000-0000-4000-8000-000000000001', code: '000000' }
    const guesses = await Promise.all(Array.from({ length: 51 }, (_, i) => (i % 2 ? check : confirm)(body, a)))
    expect(guesses.filter((r) => r.status === 429)).toHaveLength(1)
  })
})
