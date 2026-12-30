import { randomUUID } from 'node:crypto'
import { LessonList, LogPage, SaveLesson, StaffLesson, type Role } from '@schinese/shared'
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { PrismaService } from '../src/prisma/prisma.service.js'
import { startApp, type TestApp } from './app.js'
import { openBrowser, password, result } from './browser.js'
import { CLIENT, startFakeGoogle, type FakeGoogle } from './fake-google.js'

let server: TestApp
let db: PrismaService
let google: FakeGoogle
beforeAll(async () => {
  google = await startFakeGoogle()
  server = await startApp({ ...CLIENT, PUBLIC_URL: 'http://localhost:5173' })
  db = server.app.get(PrismaService)
})
afterAll(async () => {
  await db.lesson.deleteMany()
  await server?.close()
  await google?.close()
})
beforeEach(async () => {
  await db.lesson.deleteMany()
  await db.auditEntry.deleteMany()
  await db.user.deleteMany()
})

const HELLO = { hanzi: '你好！', pinyin: ['nǐ', 'hǎo'], vi: 'Xin chào!' }
const TIMED = { ...HELLO, start: 1.25, end: 3 }
const VIDEO = 'dQw4w9WgXcQ'
const EMPTY: SaveLesson = {
  version: 0, title: '', cover: '', emoji: '', category: null, youtubeId: '', sentences: [], level: null, levelBy: 'rules', source: '', sourceUrl: '', rights: null,
}

const person = async (role: Role | null, name = 'an') => {
  const b = openBrowser(server, google)
  const { user } = JSON.parse((await b.register(`${name}@example.com`)).text)
  await db.user.update({ where: { id: user.id }, data: { role, first: name } })
  const put = (id: string, change: Partial<SaveLesson> = {}) => b.send('PUT', `/admin/lessons/${id}`, { ...EMPTY, ...change })
  return {
    ...b, put, id: user.id as string,
    /** A request that has to work. */
    save: async (id: string, change?: Partial<SaveLesson>) => {
      const res = await put(id, change)
      expect(result(res)).toEqual([200])
      return StaffLesson.parse(JSON.parse(res.text))
    },
    get: async (id: string) => StaffLesson.parse(JSON.parse((await b.send('GET', `/admin/lessons/${id}`)).text)),
    list: async (query = '') => LessonList.parse(JSON.parse((await b.send('GET', `/admin/lessons${query}`)).text)),
    refused: async (method: string, path: string, body?: unknown) => result(await b.send(method, `/admin/lessons${path}`, body)),
    log: async () => LogPage.parse(JSON.parse((await b.send('GET', '/admin/log')).text)).items.map((e) => [e.action, e.subject?.first ?? null, e.detail.lesson]),
  }
}

describe('writing', () => {
  it('starts with something unfinished and keeps all of it', async () => {
    const an = await person('editor')
    const id = randomUUID()
    const first = await an.save(id, { title: ' Chào hỏi ' })
    expect(first).toMatchObject({ ...EMPTY, id, version: 1, title: 'Chào hỏi', author: { id: an.id, first: 'an' }, editor: { id: an.id } })
    const content = {
      title: 'Chào hỏi', cover: '你好', emoji: '👋', category: 'daily-life' as const, youtubeId: VIDEO, sentences: [TIMED, HELLO], level: 7, levelBy: 'person' as const,
      source: 'SCHINESE', sourceUrl: 'https://example.com/a?b=1', rights: 'own' as const,
    }
    expect(await an.save(id, { ...content, version: 1 })).toMatchObject({ ...content, version: 2 })
    expect(await an.get(id)).toMatchObject({ ...content, version: 2, createdAt: first.createdAt })
    expect(Object.keys(JSON.parse((await an.send('GET', `/admin/lessons/${id}`)).text).author).sort()).toEqual(['first', 'id', 'last'])
  })

  it('refuses what is broken or too long', async () => {
    const an = await person('editor')
    const id = randomUUID()
    const han = (n: number) => ({ hanzi: '好'.repeat(n), pinyin: Array<string>(n).fill('hǎo'), vi: '' })
    for (const wrong of [
      { title: 'x'.repeat(201) }, { cover: '好'.repeat(13) }, { cover: 'a\nb' }, { emoji: 'x' }, { emoji: '👋👋' }, { category: 'food' },
      { youtubeId: 'short' }, { youtubeId: `${VIDEO}"` }, { youtubeId: 'https://youtu.be/' },
      { sentences: [{ ...HELLO, pinyin: ['nǐ'] }] }, { sentences: [{ hanzi: 'hello', pinyin: [], vi: '' }] },
      { sentences: [{ ...HELLO, start: 1 }] }, { sentences: [{ ...HELLO, end: 1 }] }, { sentences: [{ ...HELLO, start: 2, end: 2 }] }, { sentences: [{ ...HELLO, start: -1, end: 2 }] },
      { sentences: Array(6).fill(han(1700)) }, { sentences: Array(2001).fill(HELLO) }, { level: 8 }, { rights: 'stolen' }, { sourceUrl: 'javascript:alert(1)' }, { version: -1 },
    ]) expect(result(await an.put(id, wrong as object)), JSON.stringify(wrong).slice(0, 90)).toEqual([400, 'invalid_input'])
    expect(await an.refused('PUT', '/animation-1', EMPTY)).toEqual([400, 'invalid_input'])
    expect(await db.lesson.count()).toBe(0)
    // The longest one goes through
    expect((await an.save(id, { sentences: Array(2000).fill({ ...han(5), vi: 'ữ'.repeat(50), start: 1, end: 2 }) })).sentences).toHaveLength(2000)
  })

  it('names unknown lessons as such', async () => {
    const an = await person('admin')
    const path = `/${randomUUID()}`
    for (const [method, body] of [['GET'], ['DELETE'], ['PUT', { ...EMPTY, version: 3 }]] as const) expect(await an.refused(method, path, body)).toEqual([404, 'no_lesson'])
  })
})

describe('rights', () => {
  it('editors read the lessons of others, admins change and delete them', async () => {
    const [an, minh, lan] = [await person('admin', 'an'), await person('editor', 'minh'), await person('editor', 'lan')]
    const id = randomUUID()
    await minh.save(id, { title: 'A' })
    expect((await lan.get(id)).title).toBe('A')
    // Not even with what is there already
    for (const title of ['B', 'A']) expect(result(await lan.put(id, { title, version: 1 }))).toEqual([403, 'not_author'])
    expect(await minh.refused('DELETE', `/${id}`)).toEqual([404, 'not_found'])
    expect(await an.save(id, { title: 'B', version: 1 })).toMatchObject({ version: 2, author: { first: 'minh' }, editor: { first: 'an' } })
    expect(await an.refused('DELETE', `/${id}`)).toEqual([204])
    expect(await an.refused('DELETE', `/${id}`)).toEqual([404, 'no_lesson'])
    expect(await an.log()).toEqual([['lesson.deleted', 'minh', id], ['lesson.changed', 'minh', id], ['lesson.added', null, id]])
    // The log never holds content
    expect(Object.keys((await db.auditEntry.findFirstOrThrow()).detail as object)).toEqual(['lesson'])
  })

  it('lessons stay without a name when the author deletes the account', async () => {
    const [an, minh] = [await person('admin', 'an'), await person('editor', 'minh')]
    const id = randomUUID()
    await minh.save(id, { title: 'A' })
    expect(result(await minh.send('DELETE', '/me', { password }))).toEqual([204])
    expect(await an.get(id)).toMatchObject({ title: 'A', author: null, editor: null })
  })
})

describe('two people at once', () => {
  it('the second one is told and overwrites only on purpose', async () => {
    const [an, minh] = [await person('admin', 'an'), await person('editor', 'minh')]
    const id = randomUUID()
    await minh.save(id, { title: '1' })
    await an.save(id, { title: '2', version: 1 })
    expect(result(await minh.put(id, { title: '3', version: 1 }))).toEqual([409, 'lesson_changed'])
    expect((await minh.get(id)).title).toBe('2')
    expect(await minh.save(id, { title: '3', version: 2 })).toMatchObject({ title: '3', version: 3 })
  })

  it('of two who save at the same moment one succeeds', async () => {
    const [an, minh] = [await person('admin', 'an'), await person('editor', 'minh')]
    for (let i = 0; i < 5; i++) {
      const id = randomUUID()
      await minh.save(id, { title: '1' })
      const both = await Promise.all([an.put(id, { title: '2', version: 1 }), minh.put(id, { title: '3', version: 1 })])
      expect(both.map((r) => r.status).sort()).toEqual([200, 409])
    }
  })

  it('sending the same again makes neither a second lesson nor a new version', async () => {
    const an = await person('editor')
    const id = randomUUID()
    const body = { title: 'A', sentences: [TIMED, HELLO], youtubeId: VIDEO }
    const first = await an.save(id, body)
    expect(await an.save(id, body)).toEqual(first)
    expect(await db.lesson.count()).toBe(1)
    expect(await db.auditEntry.count()).toBe(1)
  })
})

it('the list comes in parts, filtered by author or video, without the sentences', async () => {
  const [an, minh] = [await person('editor', 'an'), await person('editor', 'minh')]
  const ids: string[] = []
  for (let i = 0; i < 5; i++) await (i === 1 ? minh : an).save((ids[i] = randomUUID()), { title: `${i}`, sentences: [HELLO, HELLO], youtubeId: i < 2 ? VIDEO : '' })
  await db.lesson.updateMany({ where: { id: { in: ids.slice(0, 3) } }, data: { updatedAt: new Date('2026-01-01T00:00:00.123Z') } })
  const order = [ids[4], ids[3], ...ids.slice(0, 3).sort().reverse()]
  const seen: string[] = []
  for (let cursor: string | null = ''; cursor !== null;) {
    const page: LessonList = await an.list(`?limit=2${cursor && `&cursor=${cursor}`}`)
    seen.push(...page.items.map((a) => a.id))
    cursor = page.nextCursor
  }
  expect(seen).toEqual(order)
  expect((await an.list('?show=mine')).items.map((a) => a.id)).toEqual(order.filter((id) => id !== ids[1]))
  expect((await an.list(`?video=${VIDEO}`)).items.map((a) => a.id).sort()).toEqual(ids.slice(0, 2).sort())
  const raw = JSON.parse((await an.send('GET', '/admin/lessons?limit=1')).text)
  expect(raw.items[0]).toMatchObject({ title: '4', length: 2, author: { first: 'an' } })
  expect(JSON.stringify(raw)).not.toContain('你好')
  for (const query of ['?cursor=x', '?show=topic', '?limit=0', '?limit=101', '?video=x']) expect((await an.send('GET', `/admin/lessons${query}`)).status, query).toBe(400)
})
