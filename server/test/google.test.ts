import { ApiError, Session } from '@schinese/shared'
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { GoogleClient } from '../src/auth/google-client.js'
import { PrismaService } from '../src/prisma/prisma.service.js'
import { startApp, type TestApp } from './app.js'
import { AN, CLIENT, startFakeGoogle } from './fake-google.js'

const password = 'correct horse battery'
const PUBLIC_URL = 'http://localhost:5173'

let server: TestApp
let db: PrismaService
let google: Awaited<ReturnType<typeof startFakeGoogle>>
beforeAll(async () => {
  google = await startFakeGoogle()
  server = await startApp({ ...CLIENT, PUBLIC_URL })
  server.app.get(GoogleClient).issuer = new URL(google.issuer)
  db = server.app.get(PrismaService)
})
afterAll(async () => {
  await server?.close()
  await google?.close()
})
beforeEach(() => db.user.deleteMany())

let lastIp = 0
/** A browser that keeps several cookies and does not follow redirects. */
function browser(ip = `10.1.${lastIp >> 8}.${lastIp++ & 255}`) {
  const cookies = new Map<string, string>()
  const me = {
    cookies,
    async send(method: string, path: string, body?: unknown) {
      const res = await server.call(path, {
        method, redirect: 'manual', body: body === undefined ? undefined : JSON.stringify(body),
        headers: {
          'x-forwarded-for': ip, cookie: [...cookies].map((c) => c.join('=')).join('; '), ...(body !== undefined && { 'content-type': 'application/json' }),
        },
      })
      const set = res.headers.getSetCookie()
      for (const line of set) {
        const [name, value] = line.split(';')[0].split('=')
        if (value) cookies.set(name, value)
        else cookies.delete(name)
      }
      const text = await res.text()
      return { status: res.status, to: res.headers.get('location') ?? '', set, text }
    },
    start: async (link = false) => (await me.send('GET', `/auth/google${link ? '?link=1' : ''}`)).to,
    back: (query: URLSearchParams) => me.send('GET', `/auth/google/callback?${query}`),
    /** The whole way to Google and back; gives the page the browser ends on. */
    async google(claims: object = AN, { link = false, forged = false } = {}) {
      return (await me.back(google.agree(await me.start(link), claims, forged))).to
    },
    async register(email: string) {
      const { id } = JSON.parse((await me.send('POST', '/auth/register', { email, password })).text)
      return me.send('POST', '/auth/register/confirm', { id, code: server.codes.get(email) })
    },
    unlink: () => me.send('DELETE', '/me/identities/google'),
    session: async () => Session.parse(JSON.parse((await me.send('GET', '/session')).text)),
  }
  return me
}
const code = (r: { text: string }) => ApiError.parse(JSON.parse(r.text)).error.code

describe('signing in', () => {
  it('sends the browser to Google with state, nonce and PKCE, and remembers them for 10 minutes', async () => {
    const res = await browser().send('GET', '/auth/google')
    const url = new URL(res.to)
    expect([res.status, url.origin]).toEqual([302, google.issuer])
    expect(Object.fromEntries(url.searchParams)).toMatchObject({
      client_id: 'test-client', response_type: 'code', scope: 'openid email profile', code_challenge_method: 'S256',
      redirect_uri: `${PUBLIC_URL}/api/auth/google/callback`, state: expect.any(String), nonce: expect.any(String), code_challenge: expect.any(String),
    })
    expect(res.set).toEqual([expect.stringMatching(/^schinese_google=[^;]+; Max-Age=600; Path=\/api\/auth\/google; Expires=.+; HttpOnly; SameSite=Lax$/)])
  })
  it('creates an account without a password and with the name from Google', async () => {
    const a = browser()
    expect(await a.google()).toBe('/login')
    expect([...a.cookies.keys()]).toEqual(['schinese_session'])
    expect(await a.session()).toMatchObject({ user: { email: 'an@example.com' }, providers: ['google'], signIn: { password: false, google: 'an@example.com' } })
    expect(await db.user.findFirst()).toMatchObject({ first: 'An', last: 'Nguyễn', avatar: '', passwordHash: null })
  })
  it('opens the same account again, also after the email has changed at Google', async () => {
    const [a, b] = [browser(), browser()]
    await a.google()
    await b.google({ ...AN, email: 'New@Example.com' })
    const [before, after] = [await a.session(), await b.session()]
    expect(after.user).toEqual(before.user)
    expect(after.signIn?.google).toBe('new@example.com')
    expect(await db.user.count()).toBe(1)
  })
  it('creates one account when the same person arrives twice at once', async () => {
    const all = await Promise.all([browser(), browser(), browser()].map(async (b) => { await b.google(); return (await b.session()).user?.id }))
    expect(new Set(all).size).toBe(1)
    expect(all[0]).toBeDefined()
    expect(await db.user.count()).toBe(1)
  })
  it('opens and links the account that already has this email, and its password keeps working', async () => {
    const [a, b, c] = [browser(), browser(), browser()]
    await a.register('an@example.com')
    expect(await b.google({ ...AN, email: 'An@Example.com' })).toBe('/login')
    expect((await b.session()).user).toEqual((await a.session()).user)
    expect((await b.session()).signIn).toEqual({ password: true, google: 'an@example.com' })
    expect((await c.send('POST', '/auth/login', { email: 'an@example.com', password })).status).toBe(200)
    expect(await db.user.count()).toBe(1)
  })
  it('links once when the same person arrives twice at once', async () => {
    const a = browser()
    await a.register('an@example.com')
    const id = (await a.session()).user?.id
    const all = await Promise.all([browser(), browser(), browser()].map(async (b) => { await b.google(); return (await b.session()).user?.id }))
    expect(all).toEqual([id, id, id])
    expect([await db.user.count(), await db.identity.count()]).toEqual([1, 1])
  })
  it('is not hindered by a stranger who asked for an account with this email', async () => {
    const stranger = browser()
    const { id } = JSON.parse((await stranger.send('POST', '/auth/register', { email: 'an@example.com', password })).text)
    const a = browser()
    expect(await a.google()).toBe('/login')
    expect((await a.session()).signIn).toEqual({ password: false, google: 'an@example.com' })
    expect(code(await stranger.send('POST', '/auth/register/confirm', { id, code: server.codes.get('an@example.com') }))).toBe('email_taken')
  })
  it('does not open an account by email when Google has not verified it', async () => {
    await browser().register('an@example.com')
    const b = browser()
    expect(await b.google({ ...AN, email_verified: false })).toBe('/login?error=google_unverified')
    expect((await b.session()).user).toBeNull()
    expect(await db.identity.count()).toBe(0)
  })
  it('does not open an account by email that is linked to another Google account', async () => {
    await browser().google()
    const b = browser()
    expect(await b.google({ ...AN, sub: 'google-2' })).toBe('/login?error=google_email_taken')
    expect((await b.session()).user).toBeNull()
    expect(await db.identity.count()).toBe(1)
  })
  it('stores no token from Google', async () => {
    await browser().google()
    const rows = JSON.stringify(await db.$queryRaw`SELECT u::text AS u, i::text AS i, s::text AS s FROM users u, identities i, sessions s`)
    expect(rows).toContain('google-1')
    expect(rows).not.toMatch(/fake-access-token|eyJ/)
  })
})

describe('answers that are refused', () => {
  /** Nobody is signed in afterwards, and nothing was created. */
  const refused = async (b: ReturnType<typeof browser>, to: string, error: string) => {
    expect(to).toBe(`/login?error=${error}`)
    expect([...b.cookies.keys()]).toEqual([])
    expect([await db.user.count(), await db.session.count()]).toEqual([0, 0])
  }
  const past = Math.floor(Date.now() / 1000) - 3600
  it.each([
    ['a wrong nonce', { ...AN, nonce: 'other' }, 'google_failed'],
    ['an expired token', { ...AN, exp: past, iat: past - 60 }, 'google_failed'],
    ['a token for another app', { ...AN, aud: 'other-client' }, 'google_failed'],
    ['a token from another issuer', { ...AN, iss: 'https://evil.example' }, 'google_failed'],
    ['an unverified email', { ...AN, email_verified: false }, 'google_unverified'],
    ['no email', { sub: 'google-1' }, 'google_unverified'],
  ])('%s', async (_, claims, error) => {
    const b = browser()
    await refused(b, await b.google(claims), error)
  })
  it('a token signed by somebody else', async () => {
    const b = browser()
    await refused(b, await b.google(AN, { forged: true }), 'google_failed')
  })
  it('a wrong state', async () => {
    const b = browser()
    const query = google.agree(await b.start())
    query.set('state', 'made-up')
    await refused(b, (await b.back(query)).to, 'google_expired')
  })
  it('an answer that another browser asked for', async () => {
    const [a, b] = [browser(), browser()]
    const query = google.agree(await a.start())
    await refused(b, (await b.back(query)).to, 'google_expired')
  })
  it('cancel at Google', async () => {
    const b = browser()
    const state = new URL(await b.start()).searchParams.get('state')!
    await refused(b, (await b.back(new URLSearchParams({ error: 'access_denied', state }))).to, 'google_cancelled')
  })
  it('the same answer a second time, even with the old cookie', async () => {
    const b = browser()
    const query = google.agree(await b.start())
    const kept = b.cookies.get('schinese_google')!
    expect((await b.back(query)).to).toBe('/login')
    b.cookies.delete('schinese_session')
    expect((await b.back(query)).to).toBe('/login?error=google_expired')
    b.cookies.set('schinese_google', kept)
    expect((await b.back(query)).to).toBe('/login?error=google_failed')
    expect((await b.session()).user).toBeNull()
  })
})

describe('linking', () => {
  const linking = { link: true }
  it('lets a password account sign in with Google as well, whatever the address there', async () => {
    const a = browser()
    await a.register('an@example.com')
    expect(await a.google({ ...AN, email: 'other@example.com' }, linking)).toBe('/profile?google=linked')
    expect((await a.session()).signIn).toEqual({ password: true, google: 'other@example.com' })
    const b = browser()
    expect(await b.google()).toBe('/login')
    expect((await b.session()).user).toEqual((await a.session()).user)
    expect(await a.google(AN, linking)).toBe('/profile?google=linked') // a second time changes nothing
    expect(await db.identity.count()).toBe(1)
  })
  it('refuses a Google account of somebody else, and a second one', async () => {
    const [a, b] = [browser(), browser()]
    await a.google()
    await b.register('binh@example.com')
    expect(await b.google(AN, linking)).toBe('/profile?error=google_in_use')
    expect(await a.google({ ...AN, sub: 'google-2' }, linking)).toBe('/profile?error=google_already_linked')
    expect((await b.session()).signIn?.google).toBeNull()
    expect(await db.identity.count()).toBe(1)
  })
  it('needs a session, and the same one at the end', async () => {
    const a = browser()
    expect(await a.start(true)).toBe('/profile?error=unauthorized')
    await a.register('an@example.com')
    const query = google.agree(await a.start(true))
    await a.register('binh@example.com')
    expect((await a.back(query)).to).toBe('/profile?error=google_expired')
    expect(await db.identity.count()).toBe(0)
  })
  it('keeps the link when two answers arrive at once', async () => {
    const a = browser()
    await a.register('an@example.com')
    const b = browser()
    b.cookies.set('schinese_session', a.cookies.get('schinese_session')!)
    expect(await Promise.all([a.google(AN, linking), b.google(AN, linking)])).toEqual(['/profile?google=linked', '/profile?google=linked'])
    expect(await db.identity.count()).toBe(1)
  })
})

describe('unlinking', () => {
  it('works with a password, also twice, and only for oneself', async () => {
    const [a, b] = [browser(), browser()]
    await a.register('an@example.com')
    await a.google(AN, { link: true })
    await b.register('binh@example.com')
    await b.google({ ...AN, sub: 'google-2' }, { link: true })
    expect([(await a.unlink()).status, (await a.unlink()).status]).toEqual([204, 204])
    expect((await a.session()).signIn).toEqual({ password: true, google: null })
    expect((await b.session()).signIn?.google).toBe('an@example.com')
  })
  it('keeps the last way to sign in', async () => {
    const a = browser()
    await a.google()
    const res = await a.unlink()
    expect([res.status, code(res)]).toEqual([409, 'last_sign_in_method'])
    expect(await db.identity.count()).toBe(1)
  })
  it('needs a session', async () => expect((await browser().unlink()).status).toBe(401))
})

it('stops an address that starts very often, with a page that explains it', async () => {
  const a = browser('10.9.9.8')
  const all = await Promise.all(Array.from({ length: 101 }, () => a.start()))
  expect(all.filter((to) => to === '/login?error=too_many_requests')).toHaveLength(1)
})

describe('without Google', () => {
  it('starts without the settings and says that Google is not offered', async () => {
    const plain = await startApp()
    expect(Session.parse(await (await plain.call('/session')).json())).toEqual({ user: null, providers: [] })
    for (const path of ['/auth/google', '/auth/google/callback?code=x&state=y']) {
      const res = await plain.call(path, { redirect: 'manual' })
      expect([res.status, res.headers.get('location')]).toEqual([302, expect.stringMatching(/^\/login\?error=google_(unavailable|expired)$/)])
    }
    await plain.close()
  })
  it('explains when Google cannot be reached, and works again afterwards', async () => {
    const other = await startApp({ ...CLIENT, PUBLIC_URL })
    const client = other.app.get(GoogleClient)
    const start = async () => (await other.call('/auth/google', { redirect: 'manual' })).headers.get('location')
    client.issuer = new URL('http://127.0.0.1:1')
    expect(await start()).toBe('/login?error=google_failed')
    client.issuer = new URL(google.issuer)
    expect(await start()).toContain(`${google.issuer}/auth?`)
    await other.close()
  })
})
