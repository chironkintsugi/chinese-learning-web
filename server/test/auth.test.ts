import { Controller, Get, Module, UseGuards } from '@nestjs/common'
import { ApiError, Session, type User } from '@schinese/shared'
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
beforeEach(() => db.user.deleteMany())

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
    user: async () => Session.parse((await me.send('GET', '/session')).body).user,
  }
  return me
}
const code = (r: { body: unknown }) => ApiError.parse(r.body).error.code

describe('register', () => {
  it('creates an account and signs in', async () => {
    const a = browser()
    const res = await a.post('/auth/register', { email: ' An@Example.com', password })
    expect(res.status).toBe(201)
    expect(Session.parse(res.body).user?.email).toBe('an@example.com')
    expect(Object.keys(res.body.user).sort()).toEqual(['email', 'id'])
    expect(res.set).toMatch(/^schinese_session=[\w-]{43}; Max-Age=2592000; Path=\/; Expires=.+; HttpOnly; SameSite=Lax$/)
    expect(res.headers.get('cache-control')).toBe('no-store')
    expect(await a.user()).toEqual(res.body.user)
  })
  it('names the wrong fields', async () => {
    const res = await browser().post('/auth/register', { email: 'an', password: 'short' })
    expect([res.status, code(res), Object.keys(res.body.error.fields)]).toEqual([400, 'invalid_input', ['email', 'password']])
    expect((await browser().post('/auth/register')).status).toBe(400)
    expect(await db.user.count()).toBe(0)
  })
  it('refuses an email that is taken, also in other spelling, and leaves that account alone', async () => {
    await browser().post('/auth/register', { email: 'an@example.com', password })
    const b = browser()
    const res = await b.post('/auth/register', { email: 'AN@example.com', password: 'something else' })
    expect([res.status, code(res), res.set]).toEqual([409, 'email_taken', undefined])
    expect((await b.post('/auth/login', { email: 'an@example.com', password })).status).toBe(200)
  })
  it('creates one account when two requests arrive at once', async () => {
    const all = await Promise.all([1, 2, 3].map(() => browser().post('/auth/register', { email: 'an@example.com', password })))
    expect(all.map((r) => r.status).sort()).toEqual([201, 409, 409])
    expect([await db.user.count(), await db.session.count()]).toEqual([1, 1])
  })
})

describe('sign in and out', () => {
  beforeEach(() => browser().post('/auth/register', { email: 'an@example.com', password }))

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
    await other.post('/auth/register', { email: 'binh@example.com', password })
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
    await a.post('/auth/register', { email: 'an@example.com', password })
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
    await a.post('/auth/register', { email: 'an@example.com', password })
    await b.post('/auth/register', { email: 'binh@example.com', password })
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
    await a.post('/auth/register', body)
    expect((await a.post('/auth/logout', undefined, { origin: 'https://evil.example' })).status).toBe(403)
    expect(await a.user()).not.toBeNull()
  })
})

describe('rate limits', () => {
  it('stops guessing the password of one account from many addresses, even with the right one', async () => {
    await browser().post('/auth/register', { email: 'target@example.com', password })
    const tries = await Promise.all(Array.from({ length: 11 }, () => browser().post('/auth/login', { email: 'target@example.com', password: 'wrong' })))
    expect(tries.map((r) => r.status).sort()).toEqual([...Array(10).fill(401), 429])
    const res = await browser().post('/auth/login', { email: 'Target@example.com', password })
    expect([res.status, code(res)]).toEqual([429, 'too_many_requests'])
  })
  it('forgets failed tries after a successful sign-in', async () => {
    await browser().post('/auth/register', { email: 'clumsy@example.com', password })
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
  const production = await startApp({ NODE_ENV: 'production' })
  const res = await production.call('/auth/register', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: 'an@example.com', password }),
  })
  await production.close()
  expect(res.headers.getSetCookie()[0]).toMatch(/; Secure/)
})
