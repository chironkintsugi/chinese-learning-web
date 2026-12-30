import { randomUUID } from 'node:crypto'
import { Article, ArticlePage, LogPage, type Role, type SaveArticle } from '@schinese/shared'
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
const empty = async () => {
  await db.article.deleteMany()
  await db.topicTerm.deleteMany()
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

const HELLO = { hanzi: '你好！', pinyin: ['nǐ', 'hǎo'], vi: 'Xin chào!' }
const FOOTBALL = { hanzi: '足球比赛很精彩，球队赢了，教练高兴。', pinyin: 'zú qiú bǐ sài hěn jīng cǎi qiú duì yíng le jiào liàn gāo xìng'.split(' '), vi: '' }
const EMPTY: SaveArticle = { version: 0, title: '', sentences: [], topics: null, level: null, levelBy: 'rules', source: '', sourceUrl: '', rights: null }

const person = async (role: Role | null, name = 'an') => {
  const b = openBrowser(server, google)
  const { user } = JSON.parse((await b.register(`${name}@example.com`)).text)
  await db.user.update({ where: { id: user.id }, data: { role, first: name } })
  const put = (id: string, change: Partial<SaveArticle> = {}) => b.send('PUT', `/admin/articles/${id}`, { ...EMPTY, ...change })
  return {
    ...b, put, id: user.id as string,
    /** A request that has to work. */
    save: async (id: string, change?: Partial<SaveArticle>) => {
      const res = await put(id, change)
      expect(result(res)).toEqual([200])
      return Article.parse(JSON.parse(res.text))
    },
    get: async (id: string) => Article.parse(JSON.parse((await b.send('GET', `/admin/articles/${id}`)).text)),
    list: async (query = '') => ArticlePage.parse(JSON.parse((await b.send('GET', `/admin/articles${query}`)).text)),
    refused: async (method: string, path: string, body?: unknown) => result(await b.send(method, `/admin/articles${path}`, body)),
    log: async () => LogPage.parse(JSON.parse((await b.send('GET', '/admin/log')).text)).items.map((e) => [e.action, e.subject?.first ?? null, e.detail.article]),
  }
}

describe('writing', () => {
  it('starts with something unfinished and keeps all of it', async () => {
    const an = await person('editor')
    const id = randomUUID()
    const first = await an.save(id, { title: ' 你好 ' })
    expect(first).toMatchObject({ id, version: 1, state: 'draft', title: '你好', topics: null, topicsBy: 'rules', sentences: [], author: { id: an.id, first: 'an' }, editor: { id: an.id } })
    const content = {
      title: '你好', sentences: [{ ...HELLO, para: true as const }, FOOTBALL], level: 2, levelBy: 'person' as const,
      source: 'SCHINESE', sourceUrl: 'https://example.com/a?b=1', rights: 'license' as const, topics: { main: 'food' as const, more: ['health' as const] },
    }
    expect(await an.save(id, { ...content, version: 1 })).toMatchObject({ ...content, version: 2, topicsBy: 'person' })
    expect(await an.get(id)).toMatchObject({ ...content, version: 2, createdAt: first.createdAt })
    // Names, but nothing else about colleagues
    expect(Object.keys(JSON.parse((await an.send('GET', `/admin/articles/${id}`)).text).author).sort()).toEqual(['first', 'id', 'last'])
  })

  it('refuses what is broken or too long', async () => {
    const an = await person('editor')
    const id = randomUUID()
    const han = (n: number) => ({ hanzi: '好'.repeat(n), pinyin: Array<string>(n).fill('hǎo'), vi: '' })
    for (const wrong of [
      { title: 'x'.repeat(201) }, { title: 'a\u0000b' }, { sentences: [{ ...HELLO, pinyin: ['nǐ'] }] }, { sentences: [{ hanzi: 'hello', pinyin: [], vi: '' }] },
      { sentences: [{ ...HELLO, pinyin: ['nǐ', '<b>'] }] }, { sentences: [{ ...HELLO, vi: 'a\nb' }] }, { sentences: Array(6).fill(han(1700)) }, { sentences: [han(2001)] },
      { sentences: Array(21).fill({ ...HELLO, vi: 'x'.repeat(5000) }) },
      { level: 8 }, { level: 1.5 }, { rights: 'stolen' }, { sourceUrl: 'javascript:alert(1)' }, { sourceUrl: 'example.com' }, { version: -1 },
      { topics: { main: 'x', more: [] } }, { topics: { main: 'food', more: ['food'] } }, { topics: { main: 'food', more: ['health', 'city', 'work'] } },
    ]) expect(result(await an.put(id, wrong as object)), JSON.stringify(wrong).slice(0, 90)).toEqual([400, 'invalid_input'])
    expect(await an.refused('PUT', '/not-an-id', EMPTY)).toEqual([400, 'invalid_input'])
    expect(await db.article.count()).toBe(0)
    // The longest one goes through
    expect((await an.save(id, { sentences: Array(5).fill({ ...han(2000), vi: 'ữ'.repeat(5000) }) })).sentences).toHaveLength(5)
  })

  it('names unknown articles as such', async () => {
    const an = await person('admin')
    const path = `/${randomUUID()}`
    for (const [method, body] of [['GET'], ['DELETE'], ['PUT', { ...EMPTY, version: 3 }]] as const) expect(await an.refused(method, path, body)).toEqual([404, 'no_article'])
  })
})

describe('rights', () => {
  it('editors read the articles of others, admins change and delete them', async () => {
    const [an, minh, lan] = [await person('admin', 'an'), await person('editor', 'minh'), await person('editor', 'lan')]
    const id = randomUUID()
    await minh.save(id, { title: '你好' })
    expect((await lan.get(id)).title).toBe('你好')
    // Not even with what is there already
    for (const title of ['再见', '你好']) expect(result(await lan.put(id, { title, version: 1 }))).toEqual([403, 'not_author'])
    expect(await minh.refused('DELETE', `/${id}`)).toEqual([404, 'not_found'])
    expect(await an.save(id, { title: '再见', version: 1 })).toMatchObject({ version: 2, author: { first: 'minh' }, editor: { first: 'an' } })
    expect(await an.refused('DELETE', `/${id}`)).toEqual([204])
    expect(await an.refused('DELETE', `/${id}`)).toEqual([404, 'no_article'])
    expect(await an.log()).toEqual([['article.deleted', 'minh', id], ['article.changed', 'minh', id], ['article.added', null, id]])
  })

  it('articles and log stay without a name when the author deletes the account', async () => {
    const [an, minh] = [await person('admin', 'an'), await person('editor', 'minh')]
    const id = randomUUID()
    await minh.save(id, { title: '你好' })
    expect(result(await minh.send('DELETE', '/me', { password }))).toEqual([204])
    expect(await an.get(id)).toMatchObject({ title: '你好', author: null, editor: null })
    expect(await an.save(id, { title: '再见', version: 1 })).toMatchObject({ author: null, editor: { first: 'an' } })
  })
})

describe('two people at once', () => {
  it('the second one is told and overwrites only on purpose', async () => {
    const [an, minh] = [await person('admin', 'an'), await person('editor', 'minh')]
    const id = randomUUID()
    await minh.save(id, { title: '一' })
    await an.save(id, { title: '二', version: 1 })
    expect(result(await minh.put(id, { title: '三', version: 1 }))).toEqual([409, 'article_changed'])
    expect((await minh.get(id)).title).toBe('二')
    expect(await minh.save(id, { title: '三', version: 2 })).toMatchObject({ title: '三', version: 3 })
  })

  it('of two who save at the same moment one succeeds', async () => {
    const [an, minh] = [await person('admin', 'an'), await person('editor', 'minh')]
    for (let i = 0; i < 5; i++) {
      const id = randomUUID()
      await minh.save(id, { title: '一' })
      const both = await Promise.all([an.put(id, { title: '二', version: 1 }), minh.put(id, { title: '三', version: 1 })])
      expect(both.map((r) => r.status).sort()).toEqual([200, 409])
      expect((await an.get(id)).version).toBe(2)
    }
  })

  it('sending the same again, later or at once, makes neither a second article nor a new version', async () => {
    const an = await person('editor')
    const id = randomUUID()
    const body = { title: '你好', sentences: [HELLO], topics: { main: 'food' as const, more: [] } }
    const first = await an.save(id, body)
    expect(await an.save(id, body)).toEqual(first)
    await an.save(id, { ...body, title: '再见', version: 1 })
    expect((await an.save(id, { ...body, title: '再见', version: 1 })).version).toBe(2)
    // Two new ones at once: the second either finds the first one or is told to look again
    const other = randomUUID()
    const both = (await Promise.all([an.put(other, body), an.put(other, body)])).map((r) => r.status)
    expect(both).toContain(200)
    expect(both.filter((status) => ![200, 409].includes(status))).toEqual([])
    expect(await db.article.count()).toBe(2)
    expect(await db.auditEntry.count({ where: { action: 'article.added' } })).toBe(2)
  })
})

describe('topics', () => {
  it('are chosen by the rules only when they are certain, with the words that decided', async () => {
    const an = await person('editor')
    const [sure, unsure] = [randomUUID(), randomUUID()]
    const article = await an.save(sure, { title: '足球', sentences: [FOOTBALL] })
    expect(article).toMatchObject({ topics: { main: 'sports', more: [] }, topicsBy: 'rules', evidence: { certain: true } })
    expect(article.evidence.suggestions[0].words.map((w) => w.word)).toContain('足球')
    expect(await an.save(unsure, { sentences: [HELLO] })).toMatchObject({ topics: null, topicsBy: 'rules' })
    expect((await an.list('?show=topic')).items.map((a) => a.id)).toEqual([unsure])
  })

  it('stay as a person chose them, until they are left to the rules again', async () => {
    const an = await person('editor')
    const id = randomUUID()
    const food = { main: 'food' as const, more: [] }
    const sentences = [HELLO, FOOTBALL]
    await an.save(id, { sentences: [HELLO], topics: food })
    expect(await an.save(id, { sentences, version: 1, topics: food })).toMatchObject({ topics: food, topicsBy: 'person', evidence: { certain: true } })
    expect(await an.save(id, { sentences, version: 2 })).toMatchObject({ topics: { main: 'sports' }, topicsBy: 'rules' })
  })

  it('follow the words of admins only when the text changes', async () => {
    const an = await person('editor')
    const id = randomUUID()
    await an.save(id, { sentences: [FOOTBALL] })
    await db.topic.create({ data: { slug: 'sports', mergedInto: 'health' } })
    expect(await an.save(id, { sentences: [{ ...FOOTBALL, vi: 'Trận bóng' }], version: 1 })).toMatchObject({ topics: { main: 'sports' } })
    expect(await an.save(id, { sentences: [FOOTBALL, HELLO], version: 2 })).toMatchObject({ topics: { main: 'health' } })
  })
})

it('the list comes in parts, the one saved last first, also when several were saved at the same moment', async () => {
  const [an, minh] = [await person('editor', 'an'), await person('editor', 'minh')]
  const ids: string[] = []
  for (let i = 0; i < 5; i++) await (i === 1 ? minh : an).save((ids[i] = randomUUID()), { title: `第${i}`, sentences: [HELLO] })
  await db.article.updateMany({ where: { id: { in: ids.slice(0, 3) } }, data: { updatedAt: new Date('2026-01-01T00:00:00.123Z') } })
  const order = [ids[4], ids[3], ...ids.slice(0, 3).sort().reverse()]
  const [minhs] = (await minh.list('?show=mine')).items
  const seen: string[] = []
  for (let cursor: string | null = ''; cursor !== null;) {
    const page: ArticlePage = await an.list(`?limit=2${cursor && `&cursor=${cursor}`}`)
    seen.push(...page.items.map((a) => a.id))
    cursor = page.nextCursor
  }
  expect(seen).toEqual(order)
  expect((await an.list('?show=mine')).items.map((a) => a.id)).toEqual(order.filter((id) => id !== minhs.id))
  expect(minhs).toMatchObject({ title: '第1', hanzi: 2, state: 'draft', author: { first: 'minh' } })
  for (const query of ['?cursor=x', '?cursor=1_', '?show=x', '?limit=0', '?limit=101', `?cursor=1_${'-'.repeat(36)}`, `?cursor=99999999999999_${ids[0]}`]) {
    expect((await an.send('GET', `/admin/articles${query}`)).status, query).toBe(400)
  }
})

it('one sitting is one line in the log', async () => {
  const an = await person('admin')
  const id = randomUUID()
  for (let version = 0; version < 4; version++) await an.save(id, { title: `第${version}`, version })
  expect(await an.log()).toEqual([['article.added', null, id]])
  await db.article.update({ where: { id }, data: { updatedAt: new Date(Date.now() - 61 * 60_000) } })
  await an.save(id, { title: '后来', version: 4 })
  expect(await an.log()).toEqual([['article.changed', null, id], ['article.added', null, id]])
  // The log never holds content
  expect(JSON.stringify(await db.auditEntry.findMany())).not.toMatch(/第|后来/)
})
