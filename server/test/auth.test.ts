import { Controller, Get, Module, UseGuards } from '@nestjs/common'
import { ApiError, Registration, Session, type User } from '@schinese/shared'
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { AuthModule } from '../src/auth/auth.module.js'
import { CurrentUser, SessionGuard } from '../src/auth/session.guard.js'
import { PrismaService } from '../src/prisma/prisma.service.js'
import { startApp, type TestApp } from './app.js'

const DAY = 24 * 60 * 60 * 1000
const password = 'correct horse battery'

// No endpoint of this milestone needs an account, so the guard gets one here
@Controller('guarded')
class GuardedController {
  @Get()
  @UseGuards(SessionGuard)
  get(@CurrentUser() user: User) { return user }
}
@Module({ imports: [AuthModule], controllers: [GuardedController] })
class GuardedModule {}

let server: TestApp
let db: PrismaService
beforeAll(async () => {
  server = await startApp({}, [GuardedModule])
  db = server.app.get(PrismaService)
})
afterAll(() => server?.close())
beforeEach(async () => {
  await db.user.deleteMany()
  await db.registration.deleteMany()
})

let lastIp = 0
/** A browser with its own cookies and, because of the rate limits, its own address. */
function browser(ip = `10.0.${lastIp >> 8}.${lastIp++ & 255}`) {
  const me = {
    cookie: '',
    async send(method: string, path: string, body?: unknown, headers: Record<string, string> = {}) {
      const res = await server.call(path, {
        method,
        headers: { 'x-forwarded-for': ip, cookie: me.cookie, ...(body !== undefined && { 'content-type': 'application/json' }), ...headers },
        body: body === undefined ? undefined : JSON.stringify(body),
      })
      const set = res.headers.getSetCookie()[0]
      if (set) me.cookie = set.split(';')[0]
      const text = await res.text()
      return { status: res.status, headers: res.headers, set, text, body: text ? JSON.parse(text) : null }
    },
    post: (path: string, body?: unknown, headers?: Record<string, string>) => me.send('POST', path, body, headers),
    /** Both steps; signs in. */
    async register(email: string) {
      const { body } = await me.post('/auth/register', { email, password })
      return me.post('/auth/register/confirm', { id: body.id, code: server.codes.get(email) })
    },
    user: async () => Session.parse((await me.send('GET', '/session')).body).user,
  }
  return me
}
const code = (r: { body: unknown }) => ApiError.parse(r.body).error.code

describe('register', () => {
  const body = { email: 'an@example.com', password }
  const ask = async (b = browser(), as: object = body) => {
    const res = await b.post('/auth/register', as)
    return { id: Registration.parse(res.body).id, code: server.codes.get('an@example.com')! }
  }
  const wrong = (code: string) => (code === '000000' ? '000001' : '000000')

  it('sends a code and creates the account only when it comes back', async () => {
    const a = browser()
    const first = await a.post('/auth/register', { email: ' An@Example.com', password })
    expect([first.status, first.set, Object.keys(first.body)]).toEqual([201, undefined, ['id']])
    expect([await db.user.count(), await a.user()]).toEqual([0, null])
    expect((await browser().post('/auth/login', body)).status).toBe(401)
    const code = server.codes.get('an@example.com')!
    expect(code).toMatch(/^\d{6}$/)
    const res = await a.post('/auth/register/confirm', { id: first.body.id, code })
    expect(res.status).toBe(201)
    expect(Session.parse(res.body).user?.email).toBe('an@example.com')
    expect(Object.keys(res.body.user).sort()).toEqual(['email', 'id'])
    expect(res.set).toMatch(/^schinese_session=[\w-]{43}; Max-Age=2592000; Path=\/; Expires=.+; HttpOnly; SameSite=Lax$/)
    expect(res.headers.get('cache-control')).toBe('no-store')
    expect(await a.user()).toEqual(res.body.user)
    expect(await db.registration.count()).toBe(0)
  })
  it('names the wrong fields', async () => {
    const res = await browser().post('/auth/register', { email: 'an', password: 'short' })
    expect([res.status, code(res), Object.keys(res.body.error.fields)]).toEqual([400, 'invalid_input', ['email', 'password']])
    expect((await browser().post('/auth/register')).status).toBe(400)
    expect((await browser().post('/auth/register/confirm', { id: 'x', code: '12' })).status).toBe(400)
    expect(await db.registration.count()).toBe(0)
  })
  it('refuses an email that is taken, also in other spelling, and leaves that account alone', async () => {
    await browser().register('an@example.com')
    const b = browser()
    const res = await b.post('/auth/register', { email: 'AN@example.com', password: 'something else' })
    expect([res.status, code(res), res.set]).toEqual([409, 'email_taken', undefined])
    expect((await b.post('/auth/login', body)).status).toBe(200)
  })
  it('a stranger who asked first gets nothing, and the owner is not hindered', async () => {
    const stranger = await ask(browser(), { ...body, password: 'password of the stranger' })
    const owner = await ask()
    // The code of one request does not fit the other
    if (owner.code !== stranger.code) expect(code(await browser().post('/auth/register/confirm', { id: stranger.id, code: owner.code }))).toBe('wrong_code')
    expect((await browser().post('/auth/register/confirm', owner)).status).toBe(201)
    expect(code(await browser().post('/auth/register/confirm', stranger))).toBe('code_expired')
    expect((await browser().post('/auth/login', { ...body, password: 'password of the stranger' })).status).toBe(401)
    expect((await browser().post('/auth/login', body)).status).toBe(200)
  })
  it('allows five guesses, also when they arrive at once', async () => {
    const { id, code: right } = await ask()
    const all = await Promise.all(Array.from({ length: 8 }, () => browser().post('/auth/register/confirm', { id, code: wrong(right) })))
    expect(all.map(code).sort()).toEqual([...Array(3).fill('code_expired'), ...Array(5).fill('wrong_code')])
    expect(code(await browser().post('/auth/register/confirm', { id, code: right }))).toBe('code_expired')
    expect(await db.user.count()).toBe(0)
  })
  it('refuses an old code, and a new one can be sent for the same request', async () => {
    const old = await ask()
    await db.registration.updateMany({ data: { expiresAt: new Date(Date.now() - 1000), attempts: 5 } })
    expect(code(await browser().post('/auth/register/confirm', old))).toBe('code_expired')
    expect((await browser().post('/auth/register/resend', { id: old.id })).status).toBe(204)
    const fresh = server.codes.get('an@example.com')!
    if (fresh !== old.code) expect(code(await browser().post('/auth/register/confirm', old))).toBe('wrong_code')
    expect((await browser().post('/auth/register/confirm', { id: old.id, code: fresh })).status).toBe(201)
    expect((await browser().post('/auth/login', body)).status).toBe(200)
  })
  it('forgets a request after a day', async () => {
    const { id } = await ask()
    await db.registration.updateMany({ data: { createdAt: new Date(Date.now() - DAY - 1000) } })
    const res = await browser().post('/auth/register/resend', { id })
    expect([res.status, code(res)]).toEqual([404, 'registration_over'])
    await ask()
    expect(await db.registration.count()).toBe(1)
  })
  it('sends no new code when the email got an account in the meantime, or for a made-up request', async () => {
    const { id } = await ask()
    await db.user.create({ data: { email: 'an@example.com' } })
    expect(code(await browser().post('/auth/register/resend', { id }))).toBe('email_taken')
    expect(code(await browser().post('/auth/register/resend', { id: '00000000-0000-4000-8000-000000000001' }))).toBe('registration_over')
    expect((await browser().post('/auth/register/resend', { id: 'x' })).status).toBe(400)
  })
  it('creates one account when the same code arrives several times at once', async () => {
    const asked = await ask()
    const all = await Promise.all([1, 2, 3].map(() => browser().post('/auth/register/confirm', asked)))
    expect(all.map((r) => r.status).sort()).toEqual([201, 400, 400])
    expect([await db.user.count(), await db.session.count()]).toEqual([1, 1])
  })
  it('creates one account when two requests for one email are confirmed at once', async () => {
    const [a, b] = [await ask(), await ask()]
    const all = await Promise.all([a, b].map((x) => browser().post('/auth/register/confirm', x)))
    expect(all.filter((r) => r.status === 201)).toHaveLength(1)
    expect(await db.user.count()).toBe(1)
  })
  it('stores neither the password nor the code', async () => {
    const { code } = await ask()
    const [row] = await db.registration.findMany()
    expect([row.passwordHash, row.codeHash]).toEqual([expect.stringMatching(/^\$argon2id\$/), expect.stringMatching(/^\$argon2id\$/)])
    expect(row.codeHash).not.toBe(code)
  })
  it('says so when the mail cannot be sent', async () => {
    const other = await startApp({ SMTP_HOST: '127.0.0.1', SMTP_PORT: 1, SMTP_USER: 'me@example.com', SMTP_PASSWORD: 'x' })
    const res = await other.call('/auth/register', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
    expect([res.status, ApiError.parse(await res.json()).error.code]).toEqual([503, 'mail_failed'])
    await other.close()
  })
  it('counts new codes towards the limit of an address', async () => {
    const { body: { id } } = await browser().post('/auth/register', { email: 'again@example.com', password })
    const all = await Promise.all(Array.from({ length: 10 }, () => browser().post('/auth/register/resend', { id })))
    expect(all.map((r) => r.status).sort()).toEqual([...Array(9).fill(204), 429])
  })
  it('sends at most ten mails a day to one address', async () => {
    const all = await Promise.all(Array.from({ length: 11 }, () => browser().post('/auth/register', { email: 'flood@example.com', password })))
    expect(all.filter((r) => r.status === 429)).toHaveLength(1)
  })
})

describe('sign in and out', () => {
  beforeEach(() => browser().register('an@example.com'))

  it('answers an unknown email, a wrong password and an account without password alike', async () => {
    await db.user.create({ data: { email: 'google@example.com' } })
    const answers = []
    for (const body of [{ email: 'nobody@example.com', password }, { email: 'an@example.com', password: 'wrong' }, { email: 'google@example.com', password }]) {
      const res = await browser().post('/auth/login', body)
      answers.push([res.status, res.text, res.set, [...res.headers.keys()].sort()])
    }
    expect(answers[0].slice(0, 3)).toEqual([401, expect.stringContaining('invalid_credentials'), undefined])
    expect(answers[1]).toEqual(answers[0])
    expect(answers[2]).toEqual(answers[0])
  })
  it('ends the session at once, also when the old cookie is sent again', async () => {
    const a = browser()
    await a.post('/auth/login', { email: 'an@example.com', password })
    const old = a.cookie
    expect(await a.user()).not.toBeNull()
    const out = await a.post('/auth/logout')
    expect([out.status, out.set]).toEqual([204, expect.stringContaining('schinese_session=; Path=/; Expires=Thu, 01 Jan 1970')])
    a.cookie = old
    expect(await a.user()).toBeNull()
    expect((await a.send('GET', '/guarded')).status).toBe(401)
    expect((await a.post('/auth/logout')).status).toBe(204)
  })
  it('signing out does not touch other browsers or people', async () => {
    const [a, b, other] = [browser(), browser(), browser()]
    await a.post('/auth/login', { email: 'an@example.com', password })
    await b.post('/auth/login', { email: 'an@example.com', password })
    await other.register('binh@example.com')
    await a.post('/auth/logout')
    expect([(await b.user())?.email, (await other.user())?.email]).toEqual(['an@example.com', 'binh@example.com'])
  })
  it('gives a new token on every sign-in and drops the old one of this browser', async () => {
    const a = browser()
    await a.post('/auth/login', { email: 'an@example.com', password })
    const old = a.cookie
    await a.post('/auth/login', { email: 'an@example.com', password })
    expect(a.cookie).not.toBe(old)
    const b = browser()
    b.cookie = old
    expect(await b.user()).toBeNull()
  })
  it('answers null without a session or with a made-up one', async () => {
    const a = browser()
    expect(await a.user()).toBeNull()
    a.cookie = 'schinese_session=made-up'
    expect(await a.user()).toBeNull()
  })
  it('stores neither password nor token', async () => {
    const a = browser()
    await a.post('/auth/login', { email: 'an@example.com', password })
    const token = a.cookie.split('=')[1]
    const rows = JSON.stringify(await db.$queryRaw`SELECT u::text AS u, s::text AS s FROM users u JOIN sessions s ON s.user_id = u.id`)
    expect(rows).toContain('$argon2id$')
    // bytea is printed as hex, so look for the raw bytes of the token as well
    for (const secret of [password, token, Buffer.from(token).toString('hex'), Buffer.from(token, 'base64url').toString('hex')]) expect(rows).not.toContain(secret)
  })
})

describe('session lifetime', () => {
  const signIn = async () => {
    const a = browser()
    await a.register('an@example.com')
    return a
  }
  it('is extended when used after a day, cookie included', async () => {
    const a = await signIn()
    expect((await a.send('GET', '/session')).set).toBeUndefined()
    await db.session.updateMany({ data: { lastUsedAt: new Date(Date.now() - 2 * DAY), expiresAt: new Date(Date.now() + DAY) } })
    expect((await a.send('GET', '/session')).set).toContain('Max-Age=2592000')
    const { expiresAt } = await db.session.findFirstOrThrow()
    expect(expiresAt.getTime()).toBeGreaterThan(Date.now() + 29 * DAY)
  })
  it('ends, and the next sign-in removes the leftover', async () => {
    const a = await signIn()
    await db.session.updateMany({ data: { expiresAt: new Date(Date.now() - 1000) } })
    expect(await a.user()).toBeNull()
    await browser().post('/auth/login', { email: 'an@example.com', password })
    expect(await db.session.count()).toBe(1)
  })
})

describe('guard', () => {
  it('lets a signed-in person through as themselves and nobody else', async () => {
    const [a, b] = [browser(), browser()]
    await a.register('an@example.com')
    await b.register('binh@example.com')
    expect((await a.send('GET', '/guarded')).body.email).toBe('an@example.com')
    expect((await b.send('GET', '/guarded')).body.email).toBe('binh@example.com')
    const res = await browser().send('GET', '/guarded')
    expect([res.status, code(res)]).toEqual([401, 'unauthorized'])
  })
})

describe('requests from other sites', () => {
  const body = { email: 'an@example.com', password }
  it.each(['https://evil.example', 'null', '', 'http://127.0.0.1:1'])('refuses Origin "%s"', async (origin) => {
    const res = await browser().post('/auth/register', body, { origin })
    expect([res.status, code(res)]).toEqual([403, 'forbidden'])
    expect(await db.user.count()).toBe(0)
  })
  it('refuses a body that is not JSON, as an HTML form would send it', async () => {
    const res = await browser().post('/auth/register', body, { 'content-type': 'text/plain' })
    expect([res.status, code(res)]).toEqual([415, 'unsupported_type'])
  })
  it('does not sign anybody out', async () => {
    const a = browser()
    await a.register(body.email)
    expect((await a.post('/auth/logout', undefined, { origin: 'https://evil.example' })).status).toBe(403)
    expect(await a.user()).not.toBeNull()
  })
})

describe('rate limits', () => {
  it('stops guessing the password of one account from many addresses, even with the right one', async () => {
    await browser().register('target@example.com')
    const tries = await Promise.all(Array.from({ length: 11 }, () => browser().post('/auth/login', { email: 'target@example.com', password: 'wrong' })))
    expect(tries.map((r) => r.status).sort()).toEqual([...Array(10).fill(401), 429])
    const res = await browser().post('/auth/login', { email: 'Target@example.com', password })
    expect([res.status, code(res)]).toEqual([429, 'too_many_requests'])
  })
  it('forgets failed tries after a successful sign-in', async () => {
    await browser().register('clumsy@example.com')
    for (let round = 0; round < 2; round++) {
      await Promise.all(Array.from({ length: 9 }, () => browser().post('/auth/login', { email: 'clumsy@example.com', password: 'wrong' })))
      expect((await browser().post('/auth/login', { email: 'clumsy@example.com', password })).status).toBe(200)
    }
  })
  it('stops one address that tries many accounts or registers many', async () => {
    const a = browser('10.9.9.9')
    const logins = await Promise.all(Array.from({ length: 51 }, (_, i) => a.post('/auth/login', { email: `x${i}@example.com`, password })))
    expect(logins.filter((r) => r.status === 429)).toHaveLength(1)
    const registers = await Promise.all(Array.from({ length: 21 }, (_, i) => a.post('/auth/register', { email: `y${i}@example.com`, password })))
    expect(registers.filter((r) => r.status === 429)).toHaveLength(1)
    expect((await browser().post('/auth/login', { email: 'x1@example.com', password })).status).toBe(401)
  })
})

it('marks the cookie as secure in production', async () => {
  await browser().register('an@example.com')
  const production = await startApp({ NODE_ENV: 'production' })
  const res = await production.call('/auth/login', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: 'an@example.com', password }),
  })
  await production.close()
  expect(res.headers.getSetCookie()[0]).toMatch(/; Secure/)
})
