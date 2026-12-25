import { ApiError, Profile } from '@schinese/shared'
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { GoogleClient } from '../src/auth/google-client.js'
import { PrismaService } from '../src/prisma/prisma.service.js'
import { startApp, type TestApp } from './app.js'
import { openBrowser, password } from './browser.js'
import { AN, CLIENT, startFakeGoogle, type FakeGoogle } from './fake-google.js'

const MINUTE = 60_000
const next = 'a completely new one'
const AVATAR = 'data:image/jpeg;base64,/9j/4A=='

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

const browser = () => openBrowser(server, google)
type Browser = ReturnType<typeof browser>
const registered = async (email = 'an@example.com') => {
  const b = browser()
  await b.register(email)
  return b
}
const signIn = (b: Browser, word = password, email = 'an@example.com') => b.send('POST', '/auth/login', { email, password: word })
const signedIn = async (b: Browser) => !!(await b.session()).user
/** Status and, after a failure, the code. */
const result = ({ status, text }: { status: number; text: string }) => [status, ...(status < 400 ? [] : [ApiError.parse(JSON.parse(text)).error.code])]
/** The sign-in of everybody was some time ago. */
const later = () => db.session.updateMany({ data: { createdAt: new Date(Date.now() - 11 * MINUTE) } })

it.each([
  ['PATCH', '/me', { first: 'An' }], ['POST', '/me/password', { current: password, password: next }], ['POST', '/me/logout-all', undefined], ['DELETE', '/me', { password }],
])('%s %s needs a session', async (method, path, body) => {
  await registered()
  expect(result(await browser().send(method, path, body))).toEqual([401, 'unauthorized'])
  expect(await db.session.count()).toBe(1)
})

describe('profile', () => {
  it('shows a change in another browser, and only for oneself', async () => {
    const [a, b, other] = [await registered(), browser(), await registered('binh@example.com')]
    await signIn(b)
    expect((await b.session()).profile).toEqual({ first: '', last: '', avatar: '', saved: false })
    const res = await a.send('PATCH', '/me', { first: ' An ', last: 'Nguyễn' })
    expect([res.status, Profile.parse(JSON.parse(res.text))]).toEqual([200, { first: 'An', last: 'Nguyễn', avatar: '', saved: true }])
    expect((await b.session()).profile).toEqual({ first: 'An', last: 'Nguyễn', avatar: '', saved: true })
    expect((await other.session()).profile?.first).toBe('')
  })
  it('leaves out what was not sent, also when two changes arrive at once', async () => {
    const a = await registered()
    await a.send('PATCH', '/me', { last: 'Nguyễn' })
    await Promise.all([a.send('PATCH', '/me', { first: 'An' }), a.send('PATCH', '/me', { avatar: AVATAR })])
    expect((await a.session()).profile).toEqual({ first: 'An', last: 'Nguyễn', avatar: AVATAR, saved: true })
    await a.send('PATCH', '/me', { avatar: '' })
    expect((await a.session()).profile).toMatchObject({ first: 'An', avatar: '' })
  })
  it('refuses wrong values and changes nothing but the profile', async () => {
    const a = await registered()
    for (const body of [{}, { first: 'x'.repeat(41) }, { first: null }, { avatar: 'https://evil.example/x.png' }, { avatar: AVATAR + 'A'.repeat(200 * 1024) }]) {
      expect(result(await a.send('PATCH', '/me', body))).toEqual([400, 'invalid_input'])
    }
    const before = await db.user.findFirstOrThrow()
    expect(before.profileUpdatedAt).toBeNull()
    await a.send('PATCH', '/me', { first: 'An', email: 'new@example.com', premiumUntil: '2099-01-01T00:00:00Z', id: before.id })
    expect(await db.user.findFirstOrThrow()).toEqual({ ...before, first: 'An', profileUpdatedAt: expect.any(Date), rev: 1n, ownRev: 1n })
  })
  it('gives the name from Google, marked as not saved yet', async () => {
    const a = browser()
    await a.google()
    expect((await a.session()).profile).toEqual({ first: 'An', last: 'Nguyễn', avatar: '', saved: false })
  })
})

describe('changing the password', () => {
  const change = (b: Browser, body: object = { current: password, password: next }) => b.send('POST', '/me/password', body)

  it('signs out the other browsers and not this one, and leaves other people alone', async () => {
    const [a, b, other] = [await registered(), browser(), await registered('binh@example.com')]
    await signIn(b)
    expect(result(await change(a))).toEqual([204])
    expect([await signedIn(a), await signedIn(b), await signedIn(other)]).toEqual([true, false, true])
    expect(result(await signIn(browser()))).toEqual([401, 'invalid_credentials'])
    expect(result(await signIn(b, next))).toEqual([200])
    expect(result(await signIn(browser(), password, 'binh@example.com'))).toEqual([200])
  })
  it('needs the current password, however recent the sign-in', async () => {
    const [a, b] = [await registered(), browser()]
    await signIn(b)
    for (const current of ['wrong', '', undefined]) expect(result(await change(a, { current, password: next }))).toEqual([400, 'wrong_password'])
    expect(result(await change(a, { current: password, password: 'short' }))).toEqual([400, 'invalid_input'])
    expect(await signedIn(b)).toBe(true)
    expect(result(await signIn(browser()))).toEqual([200])
  })
  it('works once when sent twice at once', async () => {
    const [a, b] = [await registered(), browser()]
    await signIn(b)
    const all = await Promise.all([change(a), change(b, { current: password, password: 'the other new one' })])
    expect(all.map((r) => r.status).filter((s) => s === 204)).toHaveLength(1)
    expect([await signedIn(a), await signedIn(b)].filter(Boolean)).toHaveLength(1)
  })
  it('leaves no session behind that signs in with the old password at the same moment', async () => {
    const a = await registered()
    const others = Array.from({ length: 5 }, browser)
    await Promise.all([change(a), ...others.map((b) => signIn(b))])
    expect(await Promise.all(others.map(signedIn))).toEqual(Array(5).fill(false))
  })
  it('stops guessing, together with deleting the account', async () => {
    const a = await registered()
    const tries = await Promise.all(Array.from({ length: 11 }, (_, i) => (
      i % 2 ? change(a, { current: 'wrong', password: next }) : a.send('DELETE', '/me', { password: 'wrong' })
    )))
    expect(tries.map((r) => r.status).sort()).toEqual([...Array(10).fill(400), 429])
    expect(result(await change(a))).toEqual([429, 'too_many_requests'])
  })
})

describe('an account without a password', () => {
  const set = (b: Browser) => b.send('POST', '/me/password', { password: next })
  const viaGoogle = async () => {
    const a = browser()
    await a.google()
    return a
  }

  it('gets one after signing in with Google again, and can then unlink Google', async () => {
    const a = await viaGoogle()
    await later()
    expect(result(await set(a))).toEqual([403, 'confirmation_needed'])
    expect(result(await a.send('DELETE', '/me', {}))).toEqual([403, 'confirmation_needed'])
    expect(await a.google(AN, { confirm: 'password' })).toBe('/profile?confirmed=password')
    expect(result(await set(a))).toEqual([204])
    expect((await a.session()).signIn).toEqual({ password: true, google: 'an@example.com' })
    expect(result(await a.unlink())).toEqual([204])
    expect(result(await signIn(browser(), next))).toEqual([200])
    // From now on the password counts, not a sign-in
    expect(result(await set(a))).toEqual([400, 'wrong_password'])
  })
  it('is not confirmed by a sign-in in another browser', async () => {
    const a = await viaGoogle()
    await later()
    await viaGoogle()
    expect(result(await set(a))).toEqual([403, 'confirmation_needed'])
  })
  it('is confirmed only by its own Google account, and that opens no other account', async () => {
    const a = await viaGoogle()
    await browser().google({ ...AN, sub: 'google-2', email: 'binh@example.com' })
    await later()
    for (const sub of ['google-2', 'google-3']) {
      expect(await a.google({ ...AN, sub }, { confirm: 'delete' })).toBe('/profile?error=google_wrong_account')
    }
    expect((await a.session()).user?.email).toBe('an@example.com')
    expect(result(await a.send('DELETE', '/me', {}))).toEqual([403, 'confirmation_needed'])
    expect(await db.user.count()).toBe(2)
  })
  it('confirms only with a session, and the same one at the end', async () => {
    const a = browser()
    expect(await a.start(false, 'delete')).toBe('/profile?error=unauthorized')
    await a.google()
    const query = google.agree(await a.start(false, 'delete'))
    await a.register('binh@example.com')
    expect((await a.back(query)).to).toBe('/profile?error=google_expired')
  })
  it('replaces the session when confirming, so that nothing is left over', async () => {
    const a = await viaGoogle()
    await a.google(AN, { confirm: 'delete' })
    expect(await db.session.count()).toBe(1)
  })
})

it('signs out everywhere, but nobody else', async () => {
  const [a, b, other] = [await registered(), browser(), await registered('binh@example.com')]
  await signIn(b)
  const old = a.cookies.get('schinese_session')!
  expect(result(await a.send('POST', '/me/logout-all'))).toEqual([204])
  expect([...a.cookies.keys()]).toEqual([])
  a.cookies.set('schinese_session', old)
  expect([await signedIn(a), await signedIn(b), await signedIn(other)]).toEqual([false, false, true])
})

describe('deleting the account', () => {
  /** Rows of every table that belong to somebody; new tables are found by themselves. */
  const rowsOf = async (id: string) => {
    const tables = await db.$queryRaw<{ name: string }[]>`SELECT table_name AS name FROM information_schema.columns WHERE table_schema = current_schema() AND column_name = 'user_id'`
    expect(tables.map((t) => t.name)).toEqual(expect.arrayContaining(['identities', 'sessions']))
    const counts = await Promise.all(tables.map((t) => db.$queryRawUnsafe<{ n: number }[]>(`SELECT count(*)::int AS n FROM "${t.name}" WHERE user_id = $1::uuid`, id)))
    return counts.reduce((n, [row]) => n + row.n, await db.user.count({ where: { id } }))
  }

  it('removes every row of that person and nothing of others', async () => {
    const [a, b, other] = [await registered(), browser(), await registered('binh@example.com')]
    await a.google(AN, { link: true })
    await signIn(b)
    await db.registration.create({ data: { email: 'an@example.com', passwordHash: 'x', codeHash: 'x', expiresAt: new Date() } })
    const [id, otherId] = [(await a.session()).user!.id, (await other.session()).user!.id]
    expect([await rowsOf(id), await rowsOf(otherId)]).toEqual([4, 2])
    expect(result(await a.send('DELETE', '/me', { password }))).toEqual([204])
    expect([...a.cookies.keys()]).toEqual([])
    expect([await rowsOf(id), await rowsOf(otherId), await db.registration.count()]).toEqual([0, 2, 0])
    expect([await signedIn(b), await signedIn(other)]).toEqual([false, true])
    // The address is free again
    expect(result(await browser().register('an@example.com'))).toEqual([201])
  })
  it('needs the password', async () => {
    const a = await registered()
    for (const body of [{}, { password: 'wrong' }]) expect(result(await a.send('DELETE', '/me', body))).toEqual([400, 'wrong_password'])
    expect(result(await a.send('DELETE', '/me'))).toEqual([400, 'invalid_input'])
    expect(await signedIn(a)).toBe(true)
  })
  it('works without a password after confirming with Google', async () => {
    const a = browser()
    await a.google()
    await later()
    expect(await a.google(AN, { confirm: 'delete' })).toBe('/profile?confirmed=delete')
    expect(result(await a.send('DELETE', '/me', {}))).toEqual([204])
    expect([await db.user.count(), await db.identity.count(), await db.session.count()]).toEqual([0, 0, 0])
  })
})
