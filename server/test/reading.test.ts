import { randomUUID } from 'node:crypto'
import { ApprovedArticle, ApprovedList, Article, ArticlePage, LogPage, Reading, ReadingPage, ReadingTopics, type Role, type SaveArticle } from '@schinese/shared'
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { PrismaService } from '../src/prisma/prisma.service.js'
import { startApp, type TestApp } from './app.js'
import { openBrowser, result } from './browser.js'
import { CLIENT, startFakeGoogle, type FakeGoogle } from './fake-google.js'

let server: TestApp
let db: PrismaService
let google: FakeGoogle
beforeAll(async () => {
  google = await startFakeGoogle()
  server = await startApp({ ...CLIENT, PUBLIC_URL: 'http://localhost:5173' })
  db = server.app.get(PrismaService)
})
const empty = async () => {
  await db.article.deleteMany()
  await db.topic.deleteMany()
}
afterAll(async () => {
  await empty()
  await server?.close()
  await google?.close()
})
beforeEach(async () => {
  await empty()
  await db.auditEntry.deleteMany()
  await db.user.deleteMany()
})

const HOUR = 60 * 60_000
const HELLO = { hanzi: '你好！', pinyin: ['nǐ', 'hǎo'], vi: 'Xin chào!' }
const BYE = { hanzi: '再见。', pinyin: ['zài', 'jiàn'], vi: '' }
const WHOLE: SaveArticle = {
  version: 0, title: '第一', sentences: [HELLO], topics: { main: 'food', more: ['health'] }, level: 1, levelBy: 'person', source: 'SCHINESE', sourceUrl: 'https://example.com', rights: 'own',
}
const inTime = (ms: number) => new Date(Date.now() + ms).toISOString()

const person = async (role: Role | null, name: string) => {
  const b = openBrowser(server, google)
  const { user } = JSON.parse((await b.register(`${name}@example.com`)).text)
  await db.user.update({ where: { id: user.id }, data: { role, first: name, last: 'Secretname' } })
  const read = async (path: string) => {
    const res = await b.send('GET', path)
    expect(result(res)).toEqual([200])
    return JSON.parse(res.text)
  }
  return {
    ...b, id: user.id as string,
    save: async (id: string, change: Partial<SaveArticle> = {}) => {
      const res = await b.send('PUT', `/admin/articles/${id}`, { ...WHOLE, ...change })
      expect(result(res)).toEqual([200])
      return Article.parse(JSON.parse(res.text))
    },
    /** One step on the way to learners, which has to work. */
    step: async (method: string, path: string, body?: unknown) => {
      const res = await b.send(method, `/admin/articles/${path}`, body)
      expect(result(res), path).toEqual([200])
      return Article.parse(JSON.parse(res.text))
    },
    refused: async (method: string, path: string, body?: unknown) => result(await b.send(method, `/admin/articles/${path}`, body)),
    get: async (id: string) => Article.parse(await read(`/admin/articles/${id}`)),
    waiting: async () => ArticlePage.parse(await read('/admin/articles?show=waiting')).items.map((a) => a.id),
    log: async () => LogPage.parse(await read('/admin/log')).items.map((e) => [e.action, e.subject?.first ?? null]),
    list: async (query = '') => ReadingPage.parse(await read(`/articles${query}`)),
    titles: async (query = '') => ReadingPage.parse(await read(`/articles${query}`)).items.map((a) => a.title),
    topics: async () => ReadingTopics.parse(await read('/articles/topics')).items,
    read: async (id: string) => Reading.parse(await read(`/articles/${id}`)),
  }
}

describe('approving', () => {
  it('an editor submits, an admin returns it with a note, and the corrected one is published', async () => {
    const [an, minh] = [await person('admin', 'an'), await person('editor', 'minh')]
    const id = randomUUID()
    expect(await minh.save(id)).toMatchObject({ state: 'draft', note: null, liveVersion: null, next: null, archived: false })
    expect(await minh.step('POST', `${id}/submit`, { version: 1 })).toMatchObject({ state: 'waiting' })
    await minh.step('POST', `${id}/submit`, { version: 1 }) // sent twice
    expect(await an.waiting()).toEqual([id])
    // The admin reads it, so the editor has to take it back first; sending the same again is fine
    expect(result(await minh.send('PUT', `/admin/articles/${id}`, { ...WHOLE, title: '第二', version: 1 }))).toEqual([409, 'article_waiting'])
    expect(await minh.save(id, { version: 1 })).toMatchObject({ version: 1 })

    const note = 'Câu 1 sai.\nSửa lại nhé!'
    expect(await an.step('POST', `${id}/return`, { version: 1, note })).toMatchObject({ state: 'returned', note })
    await an.step('POST', `${id}/return`, { version: 1, note })
    expect(await an.refused('POST', `${id}/return`, { version: 1, note: 'x' })).toEqual([409, 'article_not_waiting'])
    // The note stays while it is corrected
    expect(await minh.save(id, { version: 1, title: '第二' })).toMatchObject({ version: 2, state: 'returned', note })
    expect(await minh.step('POST', `${id}/submit`, { version: 2 })).toMatchObject({ state: 'waiting', note: null })
    expect(await minh.step('DELETE', `${id}/submit`)).toMatchObject({ state: 'draft' })
    await minh.step('DELETE', `${id}/submit`)
    await minh.step('POST', `${id}/submit`, { version: 2 })
    // An admin may correct it, and it goes on waiting
    expect(await an.save(id, { version: 2, title: '第三' })).toMatchObject({ version: 3, state: 'waiting' })
    expect(await an.step('POST', `${id}/publish`, { version: 3 })).toMatchObject({ state: 'draft', liveVersion: 3, next: null })
    await an.step('POST', `${id}/publish`, { version: 3 })
    // Nothing new to submit
    expect(await minh.step('POST', `${id}/submit`, { version: 3 })).toMatchObject({ state: 'draft' })
    expect(await an.log()).toEqual([
      ['article.published', 'minh'], ['article.changed', 'minh'], ['article.submitted', null], ['article.withdrawn', null], ['article.submitted', null],
      ['article.returned', 'minh'], ['article.submitted', null], ['article.added', null],
    ])
    expect(JSON.stringify(await db.auditEntry.findMany())).not.toMatch(/第|Câu/)
  })

  it('refuses what is unfinished, unknown, of somebody else, or was not read', async () => {
    const [an, minh, lan] = [await person('admin', 'an'), await person('editor', 'minh'), await person('editor', 'lan')]
    const id = randomUUID()
    for (const [i, missing] of [{ title: '' }, { sentences: [] }, { topics: null }, { level: null }, { source: '' }, { rights: null }].entries()) {
      await minh.save(id, { ...missing, version: i })
      expect(await minh.refused('POST', `${id}/submit`, { version: i + 1 }), JSON.stringify(missing)).toEqual([409, 'article_incomplete'])
      expect(await an.refused('POST', `${id}/publish`, { version: i + 1 })).toEqual([409, 'article_incomplete'])
    }
    await minh.save(id, { version: 6 })
    for (const [who, method, path, body] of [[minh, 'POST', 'submit', {}], [an, 'POST', 'publish', {}], [an, 'POST', 'return', { note: 'x' }]] as const) {
      expect(await who.refused(method, `${id}/${path}`, { version: 6, ...body })).toEqual([409, 'article_changed'])
      expect(await who.refused(method, `${randomUUID()}/${path}`, { version: 6, ...body })).toEqual([404, 'no_article'])
      expect(await who.refused(method, `${id}/${path}`, body)).toEqual([400, 'invalid_input'])
    }
    for (const note of ['', '  ', 'x'.repeat(1001), 'a\u0000']) expect(await an.refused('POST', `${id}/return`, { version: 7, note })).toEqual([400, 'invalid_input'])
    expect(await lan.refused('POST', `${id}/submit`, { version: 7 })).toEqual([403, 'not_author'])
    expect(await lan.refused('DELETE', `${id}/submit`)).toEqual([403, 'not_author'])
    expect(await an.refused('POST', `${id}/archive`, { archived: true })).toEqual([409, 'article_unpublished'])
    for (const at of ['tomorrow', inTime(367 * 24 * HOUR)]) expect(await an.refused('POST', `${id}/publish`, { version: 7, at })).toEqual([400, 'invalid_input'])
    expect(await db.articleVersion.count()).toBe(0)
  })

  it('two admins who publish at the same moment make one version', async () => {
    const [an, binh] = [await person('admin', 'an'), await person('admin', 'binh')]
    const id = randomUUID()
    await an.save(id)
    await Promise.all([an, binh].map((who) => who.step('POST', `${id}/publish`, { version: 1 })))
    expect(await db.articleVersion.count()).toBe(1)
    expect(await db.auditEntry.count({ where: { action: 'article.published' } })).toBe(1)
  })
})

describe('what learners get', () => {
  it('never a draft, a note, or the name of anybody', async () => {
    const [an, minh, lan] = [await person('admin', 'an'), await person('editor', 'minh'), await person(null, 'lan')]
    const [id, other] = [randomUUID(), randomUUID()]
    await minh.save(id)
    await minh.save(other, { title: '草稿' })
    expect(await lan.titles()).toEqual([])
    await minh.step('POST', `${id}/submit`, { version: 1 })
    expect(result(await lan.send('GET', `/articles/${id}`))).toEqual([404, 'no_reading'])
    await an.step('POST', `${id}/publish`, { version: 1 })
    // What comes after it stays with the staff
    await minh.save(id, { version: 1, title: '第二', sentences: [HELLO, BYE] })
    await minh.step('POST', `${id}/submit`, { version: 2 })
    await an.step('POST', `${id}/return`, { version: 2, note: 'Secretnote' })
    const texts = [await lan.send('GET', '/articles'), await lan.send('GET', `/articles/${id}`), await lan.send('GET', '/articles/topics')].map((r) => r.text)
    for (const text of texts) expect(text).not.toMatch(new RegExp(`第二|草稿|Secret|minh|${minh.id}|${an.id}|rights|version|note|author|editor|evidence|state`, 'i'))
    expect(await lan.read(id)).toEqual({
      id, title: '第一', topics: [expect.objectContaining({ slug: 'food', nameVi: 'Ẩm thực' }), expect.objectContaining({ slug: 'health' })], level: 1, hanzi: 2, translated: true,
      sentences: [HELLO], source: 'SCHINESE', sourceUrl: 'https://example.com', next: null,
    })
    expect(result(await lan.send('GET', `/articles/${other}`))).toEqual([404, 'no_reading'])
    // Its approval replaces the old version
    await an.step('POST', `${id}/publish`, { version: 2 })
    expect(await lan.read(id)).toMatchObject({ title: '第二', hanzi: 4, translated: false, sentences: [HELLO, BYE] })
    expect(await lan.titles()).toEqual(['第二'])
  })

  it('nothing without signing in', async () => {
    const visitor = openBrowser(server, google)
    for (const path of ['/articles', '/articles/topics', `/articles/${randomUUID()}`]) expect(result(await visitor.send('GET', path))).toEqual([401, 'unauthorized'])
  })

  it('an article with a time by itself, and the old version until then', async () => {
    const [an, lan] = [await person('admin', 'an'), await person(null, 'lan')]
    const id = randomUUID()
    await an.save(id)
    expect(await an.step('POST', `${id}/publish`, { version: 1, at: inTime(HOUR) })).toMatchObject({ liveVersion: null, next: { version: 1 }, state: 'draft' })
    expect(await lan.titles()).toEqual([])
    // Another time takes the place of the first one; one that has passed is now
    await an.step('POST', `${id}/publish`, { version: 1, at: inTime(2 * HOUR) })
    expect(await db.articleVersion.count()).toBe(1)
    expect(await an.step('POST', `${id}/publish`, { version: 1, at: inTime(-HOUR) })).toMatchObject({ liveVersion: 1, next: null })
    expect(await lan.titles()).toEqual(['第一'])

    await an.save(id, { version: 1, title: '第二' })
    const at = inTime(1500)
    expect(await an.step('POST', `${id}/publish`, { version: 2, at })).toMatchObject({ liveVersion: 1, next: { version: 2, at } })
    expect(await lan.titles()).toEqual(['第一'])
    expect(result(await lan.send('GET', '/articles?q=二'))).toEqual([200])
    expect(await lan.titles('?q=二')).toEqual([])
    await expect.poll(() => lan.titles(), { timeout: 5000 }).toEqual(['第二'])
    expect(await an.get(id)).toMatchObject({ liveVersion: 2, next: null })
    expect((await an.log()).map(([action]) => action)).toEqual(['article.scheduled', 'article.published', 'article.scheduled', 'article.scheduled', 'article.added'])
  })

  it('a time can be called off', async () => {
    const [an, lan] = [await person('admin', 'an'), await person(null, 'lan')]
    const id = randomUUID()
    await an.save(id)
    await an.step('POST', `${id}/publish`, { version: 1, at: inTime(HOUR) })
    expect(await an.step('DELETE', `${id}/publish`)).toMatchObject({ next: null, liveVersion: null })
    await an.step('DELETE', `${id}/publish`)
    expect(await db.articleVersion.count()).toBe(0)

    // With a version before it, that one stays, also after the time that was planned
    await an.step('POST', `${id}/publish`, { version: 1 })
    await an.save(id, { version: 1, title: '第二' })
    await an.step('POST', `${id}/publish`, { version: 2, at: inTime(300) })
    expect(await an.step('DELETE', `${id}/publish`)).toMatchObject({ liveVersion: 1 })
    await new Promise((done) => setTimeout(done, 400))
    expect(await lan.titles()).toEqual(['第一'])
  })

  it('nothing of an archived article, which can come back or be replaced at a time', async () => {
    const [an, lan] = [await person('admin', 'an'), await person(null, 'lan')]
    const id = randomUUID()
    await an.save(id)
    await an.step('POST', `${id}/publish`, { version: 1 })
    expect(await an.refused('DELETE', id)).toEqual([409, 'article_published'])
    expect(await an.step('POST', `${id}/archive`, { archived: true })).toMatchObject({ archived: true, liveVersion: 1 })
    expect(await lan.titles()).toEqual([])
    expect(await lan.topics()).toEqual([])
    expect(result(await lan.send('GET', `/articles/${id}`))).toEqual([404, 'no_reading'])
    expect(await an.refused('POST', `${id}/publish`, { version: 1, at: inTime(HOUR) })).toEqual([409, 'article_visible'])
    await an.step('POST', `${id}/archive`, { archived: false })
    expect(await lan.titles()).toEqual(['第一'])

    // Planned while it is archived, the old version does not show in between
    await an.step('POST', `${id}/archive`, { archived: true })
    await an.save(id, { version: 1, title: '第二' })
    expect(await an.step('POST', `${id}/publish`, { version: 2, at: inTime(HOUR) })).toMatchObject({ archived: false, liveVersion: null, next: { version: 2 } })
    expect(await lan.titles()).toEqual([])
    await an.step('POST', `${id}/publish`, { version: 2, at: inTime(2 * HOUR) })
    expect(await lan.titles()).toEqual([])
    expect(await an.step('DELETE', `${id}/publish`)).toMatchObject({ archived: true, liveVersion: 1, next: null })
    expect(await lan.titles()).toEqual([])
    expect(await an.refused('DELETE', id)).toEqual([204])
    expect(await db.articleVersion.count()).toBe(0)
  })
})

it('approved versions are kept and can be read again', async () => {
  const [an, minh] = [await person('admin', 'an'), await person('editor', 'minh')]
  const id = randomUUID()
  await minh.save(id)
  await an.step('POST', `${id}/publish`, { version: 1 })
  await minh.save(id, { version: 1, title: '第二', topics: { main: 'city', more: [] }, level: 7 })
  await an.step('POST', `${id}/publish`, { version: 2 })
  const list = ApprovedList.parse(JSON.parse((await minh.send('GET', `/admin/articles/${id}/versions`)).text)).items
  expect(list).toMatchObject([{ version: 2, title: '第二' }, { version: 1, title: '第一' }])
  const { version: _, levelBy: __, ...first } = WHOLE
  expect(ApprovedArticle.parse(JSON.parse((await minh.send('GET', `/admin/articles/${id}/versions/1`)).text))).toEqual(first)
  expect(await minh.refused('GET', `${id}/versions/3`)).toEqual([404, 'no_version'])
})

describe('the list of learners', () => {
  const publish = async (an: Awaited<ReturnType<typeof person>>, change: Partial<SaveArticle>) => {
    const id = randomUUID()
    await an.save(id, change)
    await an.step('POST', `${id}/publish`, { version: 1 })
    return id
  }

  it('is filtered by topic, level and title, and comes in parts', async () => {
    const [an, lan] = [await person('admin', 'an'), await person(null, 'lan')]
    const ids: string[] = []
    for (let i = 0; i < 5; i++) ids.push(await publish(an, { title: `第${i}% AI`, level: i < 3 ? 1 : 2, topics: { main: i ? 'food' : 'city', more: i === 4 ? ['city'] : [] } }))
    // Several at the same moment, and a correction that does not move an article to the front
    await db.articleVersion.updateMany({ where: { articleId: { in: ids.slice(0, 3) } }, data: { publishedAt: new Date('2026-01-01T00:00:00.123Z') } })
    await an.save(ids[3], { version: 1, title: '第3% AI', level: 2, topics: { main: 'food', more: [] }, sentences: [HELLO, BYE] })
    await an.step('POST', `${ids[3]}/publish`, { version: 2 })
    const order = [ids[4], ids[3], ...ids.slice(0, 3).sort().reverse()]
    const seen: string[] = []
    for (let cursor: string | null = ''; cursor !== null;) {
      const page: ReadingPage = await lan.list(`?limit=2${cursor && `&cursor=${cursor}`}`)
      seen.push(...page.items.map((a) => a.id))
      cursor = page.nextCursor
    }
    expect(seen).toEqual(order)
    const found = async (query: string) => (await lan.list(query)).items.map((a) => a.id).sort()
    expect(await found('?topic=city')).toEqual([ids[0], ids[4]].sort())
    expect(await found('?topic=food&level=2')).toEqual([ids[3], ids[4]].sort())
    expect(await found('?q=ai')).toHaveLength(5)
    expect(await found(`?q=${encodeURIComponent('1%')}`)).toEqual([ids[1]])
    expect(await found('?q=%25%25')).toEqual([])
    for (const query of ['?topic=x', '?level=8', '?cursor=x', '?limit=101', `?q=${'x'.repeat(101)}`]) expect((await lan.send('GET', `/articles${query}`)).status, query).toBe(400)

    // After the last one of a level comes the first one again
    expect((await lan.read(ids[4])).next?.id).toBe(ids[3])
    expect((await lan.read(ids[3])).next?.id).toBe(ids[4])
    expect((await lan.read(order[4])).next?.id).toBe(order[2])
  })

  it('is filtered by what this learner has marked as read', async () => {
    const [an, lan, binh] = [await person('admin', 'an'), await person(null, 'lan'), await person(null, 'binh')]
    const ids = [await publish(an, { title: '一' }), await publish(an, { title: '二', level: 2 }), await publish(an, { title: '三' })]
    const mark = async (who: typeof lan, article: string, updatedAt: number, deleted = false) => {
      const res = await who.send('POST', '/sync', { userId: who.id, deviceId: randomUUID(), since: 0, changes: { reads: [{ article, updatedAt, deleted }] } })
      expect(result(res)).toEqual([200])
    }
    expect([await lan.titles('?read=yes'), await lan.titles('?read=no')]).toEqual([[], ['三', '二', '一']])
    await mark(lan, ids[0], 1)
    await mark(lan, ids[1].toUpperCase(), 1)
    await mark(lan, ids[1], 1)
    await mark(lan, randomUUID(), 1) // deleted meanwhile
    await mark(binh, ids[2], 1)
    expect([await lan.titles('?read=yes'), await lan.titles('?read=no'), await lan.titles('?read=yes&level=2')]).toEqual([['二', '一'], ['三'], ['二']])
    expect([await binh.titles('?read=yes'), await lan.titles()]).toEqual([['三'], ['三', '二', '一']])
    await mark(lan, ids[0], 2, true)
    expect(await lan.titles('?read=no')).toEqual(['三', '一'])
    expect((await lan.send('GET', '/articles?read=maybe')).status).toBe(400)
  })

  it('names topics as admins do, and puts merged ones together', async () => {
    const [an, lan] = [await person('admin', 'an'), await person(null, 'lan')]
    await publish(an, { title: '一', topics: { main: 'food', more: ['health'] } })
    await publish(an, { title: '二', level: 2, topics: { main: 'health', more: [] } })
    await publish(an, { title: '三', level: 3, topics: { main: 'city', more: [] } })
    await db.topic.createMany({ data: [{ slug: 'food', mergedInto: 'health' }, { slug: 'health', nameVi: 'Khỏe', position: 0 }, { slug: 'city', hidden: true }] })
    expect((await lan.topics()).map((t) => [t.slug, t.nameVi, t.count])).toEqual([['health', 'Khỏe', 2]])
    expect(await lan.titles('?topic=health')).toEqual(['二', '一'])
    const { items } = await lan.list()
    expect(items.map((a) => a.topics.map((t) => t.nameVi))).toEqual([['Đô thị'], ['Khỏe'], ['Khỏe']])
    // Alone in its level, it leads on to any other
    expect((await lan.read(items[0].id)).next?.title).toBe('二')
  })
})
