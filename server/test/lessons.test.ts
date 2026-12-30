import { randomUUID } from 'node:crypto'
import { BUILT_IN_LESSONS, LessonList, LessonSentences, Library, LogPage, SaveLesson, StaffLesson, type Role } from '@schinese/shared'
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
    /** One step on the way to learners, which has to work. */
    step: async (method: string, path: string, body?: unknown) => {
      const res = await b.send(method, `/admin/lessons/${path}`, body)
      expect(result(res)).toEqual([200])
      return StaffLesson.parse(JSON.parse(res.text))
    },
    library: async () => Library.parse(JSON.parse((await b.send('GET', '/lessons')).text)).items,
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
    for (const other of ['cooking-1', 'animation-0', 'animation-1x', 'x']) expect(await an.refused('PUT', `/${other}`, EMPTY), other).toEqual([400, 'invalid_input'])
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

describe('publishing', () => {
  const BYE = { hanzi: '再见。', pinyin: ['zài', 'jiàn'], vi: 'Tạm biệt.', start: 3, end: 70 }
  const WHOLE = {
    title: 'Chào hỏi', cover: '你好', emoji: '👋', category: 'daily-life' as const, youtubeId: VIDEO, sentences: [TIMED, BYE], level: 1,
    source: 'SCHINESE', sourceUrl: 'https://example.com', rights: 'own' as const,
  }

  it('an editor submits, an admin publishes, a learner gets exactly the lesson', async () => {
    const [an, minh, hoa] = [await person('admin', 'an'), await person('editor', 'minh'), await person(null, 'hoa')]
    const id = randomUUID()
    await minh.save(id, WHOLE)
    expect(await minh.step('POST', `${id}/submit`, { version: 1 })).toMatchObject({ version: 1, submittedVersion: 1, publishedVersion: null })
    expect((await an.list('?show=waiting')).items).toMatchObject([{ id, submittedVersion: 1 }])
    expect(await hoa.library()).toEqual([])
    expect(await an.step('POST', `${id}/publish`, { version: 1 })).toMatchObject({ submittedVersion: null, publishedVersion: 1, hidden: false, publishedHanzi: ['你好！', '再见。'] })
    expect((await an.list('?show=waiting')).items).toEqual([])

    const { rights: _r, sentences, ...card } = WHOLE
    expect(JSON.parse((await hoa.send('GET', '/lessons')).text)).toEqual({ items: [{ ...card, id, version: 1, minutes: 1, length: 2 }] })
    const res = await hoa.send('GET', `/lessons/${id}?v=1`)
    expect(JSON.parse(res.text)).toEqual({ version: 1, sentences })
    expect(await an.log()).toEqual([['lesson.published', 'minh', id], ['lesson.submitted', null, id], ['lesson.added', null, id]])
  })

  it('learners never get a draft, what waits, what is hidden, or a name of staff', async () => {
    const [an, minh, hoa] = [await person('admin', 'an'), await person('editor', 'minh'), await person(null, 'hoa')]
    const [draft, waiting, hidden, ahead] = Array.from({ length: 4 }, () => randomUUID())
    for (const id of [draft, waiting, hidden, ahead]) await minh.save(id, WHOLE)
    await minh.step('POST', `${waiting}/submit`, { version: 1 })
    for (const id of [hidden, ahead]) await an.step('POST', `${id}/publish`, { version: 1 })
    await an.step('POST', `${hidden}/hide`, { hidden: true })
    await minh.save(ahead, { ...WHOLE, version: 1, title: 'BÍ MẬT', sentences: [{ ...TIMED, vi: 'BÍ MẬT' }, BYE] })
    await minh.step('POST', `${ahead}/submit`, { version: 2 })

    const list = await hoa.send('GET', '/lessons')
    const one = await hoa.send('GET', `/lessons/${ahead}`)
    expect((await hoa.library()).map((l) => l.id)).toEqual([ahead])
    expect(LessonSentences.parse(JSON.parse(one.text))).toEqual({ version: 1, sentences: WHOLE.sentences })
    for (const { text } of [list, one]) for (const secret of ['BÍ MẬT', 'minh', minh.id, an.id, 'author', 'rights', 'ubmitted']) expect(text).not.toContain(secret)
    for (const id of [draft, waiting, hidden, randomUUID()]) expect(result(await hoa.send('GET', `/lessons/${id}`)), id).toEqual([404, 'no_lesson'])
    expect(result(await hoa.send('GET', '/lessons/animation-1'))).toEqual([404, 'no_lesson'])
    expect(result(await hoa.send('GET', '/lessons/nothing'))).toEqual([400, 'invalid_input'])
    // Nor somebody without an account, and the way there is closed to learners
    for (const path of ['/lessons', `/lessons/${ahead}`]) expect((await openBrowser(server, google).send('GET', path)).status).toBe(401)
    for (const step of ['submit', 'publish', 'hide']) expect(await hoa.refused('POST', `/${ahead}/${step}`, { version: 2, hidden: false })).toEqual([404, 'not_found'])
  })

  it('only an answer that can never change may be kept by the browser', async () => {
    const an = await person('admin')
    const id = randomUUID()
    await an.save(id, WHOLE)
    await an.step('POST', `${id}/publish`, { version: 1 })
    const cache = async (path: string) => (await server.call(path, { headers: { cookie: [...an.cookies].map((c) => c.join('=')).join('; ') } })).headers.get('cache-control')
    expect(await cache(`/lessons/${id}?v=1`)).toContain('immutable')
    for (const path of [`/lessons/${id}`, `/lessons/${id}?v=2`, '/lessons']) expect(await cache(path), path).toBe('no-store')
  })

  it('only what was read is published, and only when nothing is missing', async () => {
    const [an, minh] = [await person('admin', 'an'), await person('editor', 'minh')]
    const id = randomUUID()
    await minh.save(id, { ...WHOLE, rights: null })
    for (const step of ['submit', 'publish']) expect(await an.refused('POST', `/${id}/${step}`, { version: 1 })).toEqual([409, 'lesson_incomplete'])
    await minh.save(id, { ...WHOLE, version: 1, sentences: [TIMED, { ...HELLO, hanzi: '好！', pinyin: ['hǎo'] }] })
    expect(await minh.refused('POST', `/${id}/submit`, { version: 2 })).toEqual([409, 'lesson_incomplete']) // a video needs all times
    await minh.save(id, { ...WHOLE, version: 2 })
    for (const step of ['submit', 'publish']) expect(await an.refused('POST', `/${id}/${step}`, { version: 2 })).toEqual([409, 'lesson_changed'])
    expect(await minh.refused('POST', `/${id}/publish`, { version: 3 })).toEqual([404, 'not_found'])
    expect(await an.refused('POST', `/${id}/hide`, { hidden: true })).toEqual([409, 'lesson_unpublished'])
    expect(await an.refused('POST', `/${randomUUID()}/publish`, { version: 1 })).toEqual([404, 'no_lesson'])
    expect(await (await person('editor', 'lan')).refused('POST', `/${id}/submit`, { version: 3 })).toEqual([403, 'not_author'])
  })

  it('what waits stays as it is until it is taken back; an admin may correct it', async () => {
    const [an, minh] = [await person('admin', 'an'), await person('editor', 'minh')]
    const id = randomUUID()
    await minh.save(id, WHOLE)
    await minh.step('POST', `${id}/submit`, { version: 1 })
    expect(result(await minh.put(id, { ...WHOLE, version: 1, title: 'B' }))).toEqual([409, 'lesson_waiting'])
    expect(await an.save(id, { ...WHOLE, version: 1, title: 'C' })).toMatchObject({ version: 2, submittedVersion: 2 })
    expect(await minh.step('DELETE', `${id}/submit`)).toMatchObject({ submittedVersion: null })
    expect(await minh.save(id, { ...WHOLE, version: 2, title: 'B' })).toMatchObject({ version: 3 })
  })

  it('each step can be sent twice', async () => {
    const an = await person('admin')
    const id = randomUUID()
    await an.save(id, WHOLE)
    for (const [method, path, body] of [
      ['POST', 'submit', { version: 1 }], ['DELETE', 'submit', undefined], ['POST', 'publish', { version: 1 }], ['POST', 'hide', { hidden: true }], ['POST', 'hide', { hidden: false }],
    ] as const) expect(await an.step(method, `${id}/${path}`, body)).toEqual(await an.step(method, `${id}/${path}`, body))
    expect((await an.log()).map(([action]) => action)).toEqual(['lesson.shown', 'lesson.hidden', 'lesson.published', 'lesson.withdrawn', 'lesson.submitted', 'lesson.added'])
  })

  it('published sentences are corrected, but keep their places', async () => {
    const [an, hoa] = [await person('admin', 'an'), await person(null, 'hoa')]
    const id = randomUUID()
    await an.save(id, WHOLE)
    const { publishedAt } = await an.step('POST', `${id}/publish`, { version: 1 })
    const other = { hanzi: '谢谢。', pinyin: ['xiè', 'xie'], vi: '', start: 3, end: 4 }
    for (const sentences of [[TIMED], [], [TIMED, BYE, other], [{ ...BYE, start: 1, end: 2 }, { ...TIMED, start: 3, end: 4 }], [other, { ...TIMED, start: 5, end: 6 }]]) {
      expect(result(await an.put(id, { ...WHOLE, version: 1, sentences }))).toEqual([409, 'sentences_fixed'])
    }
    const corrected = [{ ...TIMED, hanzi: '你好吗？', pinyin: ['nǐ', 'hǎo', 'ma'] }, { ...BYE, vi: 'Chào nhé.' }]
    await an.save(id, { ...WHOLE, version: 1, sentences: corrected })
    expect(await hoa.library()).toMatchObject([{ version: 1 }])
    expect(await an.step('POST', `${id}/publish`, { version: 2 })).toMatchObject({ publishedVersion: 2, publishedAt })
    expect(await hoa.library()).toMatchObject([{ version: 2, length: 2 }])
    expect(JSON.parse((await hoa.send('GET', `/lessons/${id}?v=1`)).text)).toEqual({ version: 2, sentences: corrected })
  })

  it('what learners know is hidden instead of deleted, and comes back as it was', async () => {
    const [an, hoa] = [await person('admin', 'an'), await person(null, 'hoa')]
    const [id, newer] = [randomUUID(), randomUUID()]
    for (const x of [id, newer]) {
      await an.save(x, WHOLE)
      await an.step('POST', `${x}/publish`, { version: 1 })
    }
    expect((await hoa.library()).map((l) => l.id)).toEqual([newer, id])
    expect(await an.refused('DELETE', `/${id}`)).toEqual([409, 'lesson_published'])
    await an.step('POST', `${id}/hide`, { hidden: true })
    expect((await hoa.library()).map((l) => l.id)).toEqual([newer])
    await an.step('POST', `${id}/hide`, { hidden: false })
    expect((await hoa.library()).map((l) => l.id)).toEqual([newer, id])
  })
})

describe('lessons that ship with the app', () => {
  const [READY, SOON] = ['animation-1', 'animation-2']
  const shipped = BUILT_IN_LESSONS[READY].map((hanzi) => ({ hanzi, pinyin: [...hanzi].filter((c) => /\p{Script=Han}/u.test(c)).map(() => 'x'), vi: '' }))
  const ABOUT = { title: '小狮子', category: 'animation' as const, level: 5, source: 'SCHINESE', rights: 'own' as const }

  it('one without sentences is filled in under its id, by an editor too', async () => {
    const [an, minh, lan, hoa] = [await person('admin', 'an'), await person('editor', 'minh'), await person('editor', 'lan'), await person(null, 'hoa')]
    expect(await minh.refused('GET', `/${SOON}`)).toEqual([204])
    expect((await minh.list('?show=built-in')).items).toEqual([])
    const { version, author } = await minh.save(SOON, { ...ABOUT, sentences: [HELLO] })
    expect(author?.first).toBe('minh')
    expect(result(await lan.put(SOON, { ...ABOUT, version, title: 'B' }))).toEqual([403, 'not_author'])
    // Nothing is fixed before learners have it
    const next = await minh.save(SOON, { ...ABOUT, version, sentences: [TIMED, HELLO] })
    expect(next.version).toBe(version + 1)
    await minh.step('POST', `${SOON}/submit`, { version: next.version })
    await an.step('POST', `${SOON}/publish`, { version: next.version })
    expect(await hoa.library()).toMatchObject([{ id: SOON, version: next.version, length: 2 }])
    expect(LessonSentences.parse(JSON.parse((await hoa.send('GET', `/lessons/${SOON}`)).text)).sentences).toEqual([TIMED, HELLO])
    // Now there are scores, and the app has no such sentences to go back to
    expect(await an.refused('DELETE', `/${SOON}`)).toEqual([409, 'lesson_published'])
    await an.step('POST', `${SOON}/hide`, { hidden: true })
    expect(await hoa.library()).toEqual([])
    expect((await an.log()).at(-1)).toEqual(['lesson.changed', null, SOON])
  })

  it('one with sentences keeps their places from the start, and can be restored', async () => {
    const [an, minh, hoa] = [await person('admin', 'an'), await person('editor', 'minh'), await person(null, 'hoa')]
    for (const sentences of [[], shipped.slice(1), [...shipped, HELLO], [shipped[1], shipped[0], ...shipped.slice(2)]]) {
      expect(result(await minh.put(READY, { ...ABOUT, sentences }))).toEqual([409, 'sentences_fixed'])
    }
    const corrected = [HELLO, ...shipped.slice(1)]
    const { version } = await minh.save(READY, { ...ABOUT, sentences: corrected })
    await an.step('POST', `${READY}/publish`, { version })
    expect(await hoa.library()).toMatchObject([{ id: READY, version }])
    expect((await an.list('?show=built-in')).items).toMatchObject([{ id: READY, length: shipped.length }])

    expect(await minh.refused('DELETE', `/${READY}`)).toEqual([404, 'not_found'])
    expect(await an.refused('DELETE', `/${READY}`)).toEqual([204])
    expect(await an.refused('GET', `/${READY}`)).toEqual([204])
    expect(await hoa.library()).toEqual([])
    expect((await an.log())[0]).toEqual(['lesson.restored', 'minh', READY])
    // Whoever still has the old version open is told
    expect(result(await minh.put(READY, { ...ABOUT, version, sentences: corrected }))).toEqual([404, 'no_lesson'])
  })

  it('never uses a version again after restoring, because browsers keep the sentences by it', async () => {
    const an = await person('admin')
    const { version } = await an.save(READY, { ...ABOUT, sentences: shipped })
    await db.lesson.update({ where: { id: READY }, data: { createdAt: new Date(Date.now() - 60_000), version: version - 60 } })
    await an.save(READY, { ...ABOUT, version: version - 60, title: 'B', sentences: shipped })
    await an.refused('DELETE', `/${READY}`)
    expect((await an.save(READY, { ...ABOUT, sentences: shipped })).version).toBeGreaterThan(version - 59)
  })

  it('only those that the app has can be written', async () => {
    const an = await person('admin')
    for (const [method, body] of [['GET'], ['DELETE'], ['PUT', EMPTY]] as const) expect(await an.refused(method, '/animation-999', body)).toEqual([404, 'no_lesson'])
    expect(await an.refused('DELETE', `/${SOON}`)).toEqual([404, 'no_lesson'])
  })

  it('stand in the list between the others', async () => {
    const an = await person('admin')
    const ids = [READY, randomUUID(), SOON, 'journey-to-the-west-2', randomUUID()]
    for (const id of ids) await an.save(id, { ...ABOUT, sentences: id === READY ? shipped : [] })
    await db.lesson.updateMany({ data: { updatedAt: new Date('2026-01-01T00:00:00.123Z') } })
    const seen: string[] = []
    for (let cursor: string | null = ''; cursor !== null;) {
      const page: LessonList = await an.list(`?limit=1${cursor && `&cursor=${cursor}`}`)
      seen.push(...page.items.map((l) => l.id))
      cursor = page.nextCursor
    }
    expect(seen.sort()).toEqual([...ids].sort())
    expect((await an.list('?show=built-in&limit=100')).items.map((l) => l.id).sort()).toEqual([READY, SOON, 'journey-to-the-west-2'].sort())
  })
})
