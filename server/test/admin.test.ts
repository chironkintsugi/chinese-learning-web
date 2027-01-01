import { execFile } from 'node:child_process'
import { LogPage, Member, Team, type Role } from '@schinese/shared'
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { GoogleClient } from '../src/auth/google-client.js'
import { PrismaService } from '../src/prisma/prisma.service.js'
import { startApp, type TestApp } from './app.js'
import { openBrowser, password, result } from './browser.js'
import { testEnv } from './database.js'
import { CLIENT, startFakeGoogle, type FakeGoogle } from './fake-google.js'

const MINUTE = 60_000
const DAY = 24 * 60 * MINUTE

/** Every route of the admin area and who may use it. A new one fails the first test until it stands here. */
const ROUTES: Record<string, Role> = {
  'POST /admin/confirm': 'admin',
  'GET /admin/log': 'admin',
  'GET /admin/team': 'admin',
  'POST /admin/team': 'admin',
  'PATCH /admin/team/:id': 'admin',
  'DELETE /admin/team/:id': 'admin',
  'GET /admin/topics': 'editor',
  'PUT /admin/topics/order': 'admin',
  'PATCH /admin/topics/:slug': 'admin',
  'PUT /admin/topics/:slug/words': 'admin',
  'DELETE /admin/topics/:slug': 'admin',
  'PUT /admin/classifier': 'admin',
  'GET /admin/ai': 'editor',
  'PUT /admin/ai': 'admin',
  'POST /admin/ai/translate': 'editor',
  'GET /admin/articles': 'editor',
  'GET /admin/articles/:id': 'editor',
  'PUT /admin/articles/:id': 'editor',
  'DELETE /admin/articles/:id': 'admin',
  'GET /admin/articles/:id/versions': 'editor',
  'GET /admin/articles/:id/versions/:version': 'editor',
  'POST /admin/articles/:id/topic': 'editor',
  'POST /admin/articles/:id/submit': 'editor',
  'DELETE /admin/articles/:id/submit': 'editor',
  'POST /admin/articles/:id/return': 'admin',
  'POST /admin/articles/:id/publish': 'admin',
  'DELETE /admin/articles/:id/publish': 'admin',
  'POST /admin/articles/:id/archive': 'admin',
  'GET /admin/imports': 'editor',
  'POST /admin/imports/compare': 'editor',
  'POST /admin/imports/page': 'editor',
  'DELETE /admin/imports/:id': 'editor',
  'GET /admin/lessons': 'editor',
  'GET /admin/lessons/:id': 'editor',
  'PUT /admin/lessons/:id': 'editor',
  'DELETE /admin/lessons/:id': 'admin',
  'POST /admin/lessons/:id/submit': 'editor',
  'DELETE /admin/lessons/:id/submit': 'editor',
  'POST /admin/lessons/:id/publish': 'admin',
  'POST /admin/lessons/:id/hide': 'admin',
}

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
  await db.auditEntry.deleteMany()
  await db.user.deleteMany()
})

const browser = () => openBrowser(server, google)
type Browser = ReturnType<typeof browser>
const confirm = (b: Browser, word = password) => b.send('POST', '/admin/confirm', { password: word })
/** Somebody who is signed in; the role comes straight from the database. */
const person = async (name: string, role: Role | null = null) => {
  const b = browser()
  const { user } = JSON.parse((await b.register(`${name}@example.com`)).text)
  if (role) await db.user.update({ where: { id: user.id }, data: { role } })
  return Object.assign(b, { id: user.id as string })
}
/** An admin who has just typed the password again. */
const admin = async (name = 'an') => {
  const b = await person(name, 'admin')
  expect(result(await confirm(b))).toEqual([204])
  return b
}
const add = (b: Browser, email: string, role: Role = 'editor') => b.send('POST', '/admin/team', { email, role })
const change = (b: Browser, id: string, role: Role) => b.send('PATCH', `/admin/team/${id}`, { role })
const remove = (b: Browser, id: string) => b.send('DELETE', `/admin/team/${id}`)
const team = async (b: Browser) => Team.parse(JSON.parse((await b.send('GET', '/admin/team')).text)).items.map((m) => [m.email, m.role])
const log = async (b: Browser, query = '') => LogPage.parse(JSON.parse((await b.send('GET', `/admin/log${query}`)).text))
const admins = () => db.user.count({ where: { role: 'admin' } })

describe('who gets in', () => {
  it('every route is known', () => {
    type Layer = { route?: { path: string; methods: Record<string, boolean> } }
    const { router } = server.app.getHttpAdapter().getInstance() as { router: { stack: Layer[] } }
    const all = router.stack.flatMap(({ route }) => (route ? Object.keys(route.methods).map((m) => `${m.toUpperCase()} ${route.path.replace(/^\/api/, '')}`) : []))
    expect(all).toContain('GET /session')
    expect(all.filter((r) => / \/admin\b/.test(r)).sort()).toEqual(Object.keys(ROUTES).sort())
  })

  it('every route tells visitors to sign in and does not exist for people without the role', async () => {
    const people = { visitor: browser(), learner: await person('lan'), editor: await person('minh', 'editor'), admin: await person('an', 'admin') }
    for (const [route, needed] of Object.entries(ROUTES)) {
      const [method, path] = route.split(' ')
      for (const [who, b] of Object.entries(people)) {
        const answer = result(await b.send(method, path.replace(':id', people.admin.id).replace(':slug', 'food')))
        if (who === 'visitor') expect(answer, `${route} as ${who}`).toEqual([401, 'unauthorized'])
        else if (who === 'admin' || who === needed) {
          // An unknown article has a code of its own
          expect(answer, `${route} as ${who}`).not.toEqual([404, 'not_found'])
          expect(answer, `${route} as ${who}`).not.toEqual([401, 'unauthorized'])
        } else expect(answer, `${route} as ${who}`).toEqual([404, 'not_found'])
      }
    }
    // Asking changed nothing
    expect([await admins(), await db.user.count({ where: { role: 'editor' } }), await db.auditEntry.count()]).toEqual([1, 1, 0])
  })

  it('the session tells the role, and an unknown one gives no rights', async () => {
    const [a, b, c] = [await person('an', 'admin'), await person('minh', 'editor'), await person('lan')]
    expect([(await a.session()).role, (await b.session()).role, (await c.session()).role]).toEqual(['admin', 'editor', null])
    await db.user.update({ where: { id: c.id }, data: { role: 'owner' } })
    expect((await c.session()).role).toBeNull()
    expect(result(await c.send('GET', '/admin/team'))).toEqual([404, 'not_found'])
  })

  it('nobody can give a role to oneself', async () => {
    const a = await person('lan')
    await a.send('PATCH', '/me', { first: 'Lan', role: 'admin' })
    expect((await a.session()).role).toBeNull()
  })
})

describe('typing the password again', () => {
  it('is needed for every change, lasts ten minutes and counts for one browser', async () => {
    const [a, b] = [await person('an', 'admin'), await person('minh', 'editor')]
    await person('lan')
    const other = browser()
    await other.send('POST', '/auth/login', { email: 'an@example.com', password })
    const refused = async (who: Browser) => {
      for (const res of [await add(who, 'lan@example.com'), await change(who, b.id, 'admin'), await remove(who, b.id)]) expect(result(res)).toEqual([403, 'password_needed'])
    }
    await refused(a)
    for (const word of ['wrong', ` ${password}`]) expect(result(await confirm(a, word))).toEqual([400, 'wrong_password'])
    expect(result(await confirm(a, ''))).toEqual([400, 'invalid_input'])
    await refused(a)
    expect(result(await confirm(a))).toEqual([204])
    await refused(other)
    expect(result(await add(a, 'lan@example.com'))).toEqual([201])
    await db.session.updateMany({ where: { userId: a.id }, data: { confirmedAt: new Date(Date.now() - 11 * MINUTE) } })
    await refused(a)
    // Reading needs no password
    expect(result(await a.send('GET', '/admin/team'))).toEqual([200])
  })

  it('asks for a password first when the account has none', async () => {
    const a = browser()
    await a.google()
    await db.user.updateMany({ data: { role: 'admin' } })
    for (const res of [await add(a, 'lan@example.com'), await confirm(a)]) expect(result(res)).toEqual([403, 'password_missing'])
    expect(result(await a.send('POST', '/me/password', { password: 'a completely new one' }))).toEqual([204])
    expect(result(await confirm(a, 'a completely new one'))).toEqual([204])
  })

  it('allows no more guesses than the account page, together with it', async () => {
    const a = await person('an', 'admin')
    const tries = await Promise.all(Array.from({ length: 11 }, (_, i) => (
      i % 2 ? confirm(a, 'wrong') : a.send('POST', '/me/password', { current: 'wrong', password: 'a completely new one' })
    )))
    expect(tries.map((r) => r.status).sort()).toEqual([...Array(10).fill(400), 429])
    expect(result(await confirm(a))).toEqual([429, 'too_many_requests'])
  })
})

describe('team', () => {
  it('gives, changes and takes away a role, which counts at once', async () => {
    const [a, b] = [await admin(), await person('minh')]
    const res = await add(a, ' Minh@Example.com ')
    expect([res.status, Member.parse(JSON.parse(res.text))]).toEqual([201, { id: b.id, email: 'minh@example.com', first: '', last: '', role: 'editor' }])
    expect(result(await b.send('GET', '/admin/topics'))).toEqual([200])
    expect(result(await b.send('GET', '/admin/team'))).toEqual([404, 'not_found'])
    expect(result(await change(a, b.id, 'admin'))).toEqual([204])
    expect(await team(b)).toEqual([['an@example.com', 'admin'], ['minh@example.com', 'admin']])
    expect(result(await change(a, b.id, 'editor'))).toEqual([204])
    expect(await team(a)).toEqual([['an@example.com', 'admin'], ['minh@example.com', 'editor']])
    expect(result(await remove(a, b.id))).toEqual([204])
    expect(result(await b.send('GET', '/admin/topics'))).toEqual([404, 'not_found'])
    // Still signed in and a learner like before
    expect(await b.session()).toMatchObject({ user: { id: b.id }, role: null })
    expect(await team(a)).toEqual([['an@example.com', 'admin']])
  })

  it('refuses what makes no sense and changes nothing', async () => {
    const [a, learner] = [await admin(), await person('lan')]
    await person('minh', 'editor')
    expect(result(await add(a, 'nobody@example.com'))).toEqual([404, 'unknown_email'])
    expect(result(await add(a, 'minh@example.com', 'admin'))).toEqual([409, 'already_member'])
    expect(result(await change(a, learner.id, 'admin'))).toEqual([404, 'no_member'])
    expect(result(await remove(a, learner.id))).toEqual([404, 'no_member'])
    for (const res of [
      await a.send('POST', '/admin/team', { email: 'lan@example.com', role: 'owner' }), await a.send('POST', '/admin/team', { email: 'lan' }),
      await a.send('PATCH', `/admin/team/${learner.id}`, {}), await a.send('PATCH', `/admin/team/${learner.id}`, { role: null }), await remove(a, 'x'),
    ]) expect(result(res)).toEqual([400, 'invalid_input'])
    expect(await team(a)).toEqual([['an@example.com', 'admin'], ['minh@example.com', 'editor']])
    expect((await log(a)).items).toEqual([])
  })

  it('does and logs a repeated request only once', async () => {
    const [a, b] = [await admin(), await person('minh', 'editor')]
    expect((await Promise.all([change(a, b.id, 'admin'), change(a, b.id, 'admin')])).map((r) => r.status)).toEqual([204, 204])
    expect((await Promise.all([remove(a, b.id), remove(a, b.id)])).map((r) => r.status).sort()).toEqual([204, 404])
    await person('lan')
    expect((await Promise.all([add(a, 'lan@example.com'), add(a, 'lan@example.com')])).map((r) => r.status).sort()).toEqual([201, 409])
    expect((await log(a)).items.map((e) => e.action)).toEqual(['member.added', 'member.removed', 'member.changed'])
  })

  it('keeps the last admin', async () => {
    const a = await admin()
    const b = await person('minh', 'editor')
    expect(result(await remove(a, a.id))).toEqual([409, 'last_admin'])
    expect(result(await change(a, a.id, 'editor'))).toEqual([409, 'last_admin'])
    await change(a, b.id, 'admin')
    expect(result(await remove(a, a.id))).toEqual([204])
    expect(result(await a.send('GET', '/admin/team'))).toEqual([404, 'not_found'])
    expect(await team(b)).toEqual([['minh@example.com', 'admin']])
  })

  it('lets only one of two admins remove the other at the same moment', async () => {
    const [a, b] = [await admin('an'), await admin('minh')]
    for (let i = 0; i < 5; i++) {
      await db.user.updateMany({ data: { role: 'admin' } })
      const both = await Promise.all([remove(a, b.id), remove(b, a.id)])
      expect(both.map((r) => r.status).sort()).toEqual([204, 404])
      expect(await admins()).toBe(1)
    }
  })

  it('refuses a change whose author lost the role while it waited', async () => {
    const [a, b] = [await admin('an'), await admin('minh')]
    let answer: ReturnType<typeof remove> | undefined
    await db.$transaction(async (tx) => {
      await tx.user.update({ where: { id: a.id }, data: { role: null } })
      answer = remove(a, b.id)
      // The guard still sees the old role; the change itself waits for this transaction
      await vi.waitFor(async () => {
        const [{ n }] = await db.$queryRaw<{ n: number }[]>`SELECT count(*)::int AS n FROM pg_stat_activity WHERE datname = current_database() AND wait_event_type = 'Lock'`
        expect(n).toBe(1)
      }, 4000)
    })
    expect(result(await answer!)).toEqual([404, 'not_found'])
    expect(await team(b)).toEqual([['minh@example.com', 'admin']])
  })
})

describe('log', () => {
  it('tells who did what to whom, newest first and in parts', async () => {
    const [a, b] = [await admin(), await person('minh')]
    await a.send('PATCH', '/me', { first: 'An', last: 'Nguyễn' })
    await add(a, 'minh@example.com')
    await change(a, b.id, 'admin')
    await remove(a, b.id)
    const [actor, subject] = [{ id: a.id, email: 'an@example.com', first: 'An', last: 'Nguyễn' }, { id: b.id, email: 'minh@example.com', first: '', last: '' }]
    const entry = (action: string, detail: object) => ({ id: expect.any(Number), at: expect.any(String), action, actor, subject, detail })
    const all = await log(a)
    expect(all).toEqual({ nextCursor: null, items: [
      entry('member.removed', { from: 'admin' }), entry('member.changed', { from: 'editor', role: 'admin' }), entry('member.added', { role: 'editor' }),
    ] })
    const first = await log(a, '?limit=2')
    expect(first.items).toEqual(all.items.slice(0, 2))
    expect(await log(a, `?limit=2&cursor=${first.nextCursor}`)).toEqual({ items: all.items.slice(2), nextCursor: null })
    for (const query of ['?limit=0', '?limit=101', '?cursor=x', '?cursor=99999999999']) expect(result(await a.send('GET', `/admin/log${query}`))).toEqual([400, 'invalid_input'])
  })

  it('stays without the names when accounts are deleted', async () => {
    const [a, b, c] = [await admin('an'), await person('minh'), await admin('binh')]
    await add(a, 'minh@example.com')
    expect(result(await b.send('DELETE', '/me', { password }))).toEqual([204])
    expect((await log(c)).items).toMatchObject([{ action: 'member.added', actor: { id: a.id }, subject: null }])
    expect(result(await a.send('DELETE', '/me', { password }))).toEqual([204])
    expect((await log(c)).items).toMatchObject([{ action: 'member.added', actor: null, subject: null, detail: { role: 'editor' } }])
    expect(JSON.stringify(await db.auditEntry.findMany())).not.toMatch(/example\.com/)
  })

  it('forgets what is older than a year', async () => {
    const a = await admin()
    await person('minh')
    await db.auditEntry.createMany({ data: [366, 364].map((days) => ({ action: 'member.added', at: new Date(Date.now() - days * DAY), detail: { role: 'editor' } })) })
    const ages = async () => (await log(a)).items.map((e) => Math.round((Date.now() - Date.parse(e.at)) / DAY))
    expect(await ages()).toEqual([364])
    await add(a, 'minh@example.com')
    expect(await ages()).toEqual([0, 364])
    expect(await db.auditEntry.count()).toBe(2)
  })
})

describe('make-admin', () => {
  const make = (...args: string[]) => new Promise<[boolean, string]>((done) => {
    const env = { ...process.env, DATABASE_URL: testEnv().DATABASE_URL }
    execFile(process.execPath, ['scripts/make-admin.mjs', ...args], { env }, (e, out, err) => done([!e, (out + err).trim()]))
  })

  it('makes an existing account an admin, and only that one', async () => {
    const [a, b] = [await person('an'), await person('minh', 'editor')]
    expect(await make(' An@Example.com ')).toEqual([true, 'an@example.com is an admin now.'])
    expect(await team(a)).toEqual([['an@example.com', 'admin'], ['minh@example.com', 'editor']])
    expect(await make('an@example.com')).toEqual([true, 'an@example.com was an admin already.'])
    expect(await make('minh@example.com')).toEqual([true, 'minh@example.com is an admin now.'])
    const { items } = await log(b)
    expect(items).toMatchObject([{ action: 'admin.made', actor: null, subject: { id: b.id } }, { action: 'admin.made', actor: null, subject: { id: a.id } }])
    // Also where the time zone of the database is not UTC
    for (const { at } of items) expect(Math.abs(Date.now() - Date.parse(at))).toBeLessThan(MINUTE)
  })

  it('explains what is wrong', async () => {
    expect(await make('nobody@example.com')).toEqual([false, 'Nothing was changed: No account has this email. Create it in the web app first.'])
    expect(await make()).toEqual([false, 'Usage: npm run make-admin -- <email>'])
  })
})
