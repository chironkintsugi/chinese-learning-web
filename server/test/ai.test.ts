import { randomUUID } from 'node:crypto'
import { AiStatus, Article, DraftTranslations, LogPage, type Role, type SaveArticle } from '@schinese/shared'
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { Claude } from '../src/admin/claude.js'
import { PrismaService } from '../src/prisma/prisma.service.js'
import { startApp, type TestApp } from './app.js'
import { openBrowser, result } from './browser.js'
import { startFakeClaude, type FakeClaude } from './fake-claude.js'
import { CLIENT, startFakeGoogle, type FakeGoogle } from './fake-google.js'

const KEY = 'test-key'
let server: TestApp
let db: PrismaService
let google: FakeGoogle
let fake: FakeClaude
beforeAll(async () => {
  google = await startFakeGoogle()
  fake = await startFakeClaude()
  server = await startApp({ ...CLIENT, PUBLIC_URL: 'http://localhost:5173', ANTHROPIC_API_KEY: KEY })
  db = server.app.get(PrismaService)
  server.app.get(Claude).baseURL = fake.url
})
const empty = async () => {
  await db.article.deleteMany()
  await db.topic.deleteMany()
  await db.setting.deleteMany()
  await db.aiCall.deleteMany()
}
afterAll(async () => {
  await empty()
  await server?.close()
  await google?.close()
  await fake?.close()
})
beforeEach(async () => {
  await empty()
  await db.auditEntry.deleteMany()
  await db.user.deleteMany()
  server.app.get(Claude).timeout = 5000
  fake.asked.length = 0
  fake.reply = () => ({ value: { topic: 'emotions' } })
})

const HELLO = { hanzi: '你好！', pinyin: ['nǐ', 'hǎo'], vi: 'Xin chào!' }
const BYE = { hanzi: '再见。', pinyin: ['zài', 'jiàn'], vi: '' }
const FOOTBALL = { hanzi: '足球比赛很精彩，球队赢了，教练高兴。', pinyin: 'zú qiú bǐ sài hěn jīng cǎi qiú duì yíng le jiào liàn gāo xìng'.split(' '), vi: '' }
const EMPTY: SaveArticle = { version: 0, title: '', sentences: [], topics: null, level: null, levelBy: 'rules', source: '', sourceUrl: '', rights: null }
const WHOLE = { title: '你好', sentences: [HELLO], level: 1, source: 'SCHINESE', rights: 'own' as const }

const person = async (role: Role | null, name = 'an', at = server) => {
  const b = openBrowser(at, google)
  const { user } = JSON.parse((await b.register(`${name}@example.com`)).text)
  await db.user.update({ where: { id: user.id }, data: { role, first: 'Họ-tên-riêng' } })
  /** A request that has to work. */
  const ok = async (method: string, path: string, body?: unknown) => {
    const res = await b.send(method, `/admin${path}`, body)
    expect(result(res), `${method} ${path}`).toEqual([200])
    return JSON.parse(res.text)
  }
  return {
    ok,
    refused: async (method: string, path: string, body?: unknown) => result(await b.send(method, `/admin${path}`, body)),
    save: async (id: string, change: Partial<SaveArticle>) => Article.parse(await ok('PUT', `/articles/${id}`, { ...EMPTY, ...change })),
    get: async (id: string) => Article.parse(await ok('GET', `/articles/${id}`)),
    topic: async (id: string, version = 1) => Article.parse(await ok('POST', `/articles/${id}/topic`, { version })),
    status: async () => AiStatus.parse(await ok('GET', '/ai')),
    change: async (body: { budget: number; auto: boolean }) => AiStatus.parse(await ok('PUT', '/ai', body)),
    translate: async (body: object) => DraftTranslations.parse(await ok('POST', '/ai/translate', body)).items,
    log: async () => LogPage.parse(await ok('GET', '/log')).items.map((e) => e.action),
  }
}
const calls = () => db.aiCall.findMany({ orderBy: { id: 'asc' } })

describe('without a key', () => {
  it('the AI says that it is off, and everything else works', async () => {
    const plain = await startApp({ ...CLIENT, PUBLIC_URL: 'http://localhost:5173' })
    try {
      plain.app.get(Claude).baseURL = fake.url
      const an = await person('admin', 'an', plain)
      expect(await an.status()).toEqual({ enabled: false, budget: 2, auto: true, spent: 0, usedUp: false })
      const id = randomUUID()
      expect((await an.save(id, WHOLE)).topics).toBeNull()
      expect(await an.refused('POST', `/articles/${id}/topic`, { version: 1 })).toEqual([409, 'ai_off'])
      expect(await an.refused('POST', '/ai/translate', { title: '', sentences: [{ hanzi: '你好', vi: '', asked: true }] })).toEqual([409, 'ai_off'])
      await an.save(id, { ...WHOLE, version: 1, topics: { main: 'daily-life', more: [] } })
      await an.ok('POST', `/articles/${id}/publish`, { version: 2 })
      expect(fake.asked).toHaveLength(0)
      expect(await calls()).toEqual([])
    } finally {
      await plain.close()
    }
  })
})

describe('topics', () => {
  it('are asked for only when the rules are not certain', async () => {
    const an = await person('editor')
    const [football, blank, hello] = [randomUUID(), randomUUID(), randomUUID()]
    expect(await an.save(football, { sentences: [FOOTBALL] })).toMatchObject({ topics: { main: 'sports' }, topicsBy: 'rules' })
    expect(await an.topic(football)).toMatchObject({ topics: { main: 'sports' }, topicsBy: 'rules' })
    await an.save(blank, { title: '你好' })
    expect((await an.topic(blank)).topics).toBeNull()
    expect(fake.asked).toHaveLength(0)

    expect((await an.save(hello, { title: '你好', sentences: [HELLO, BYE] })).topics).toBeNull()
    expect(await an.topic(hello)).toMatchObject({ topics: { main: 'emotions', more: [] }, topicsBy: 'ai', version: 1, evidence: { ai: { main: 'emotions' } } })
    expect(await an.get(hello)).toMatchObject({ topics: { main: 'emotions' }, topicsBy: 'ai' })
    // Again: nothing left to ask
    await an.topic(hello)
    expect(fake.asked).toHaveLength(1)
  })

  it('send the text of the article and nothing else', async () => {
    const an = await person('editor')
    const id = randomUUID()
    await an.save(id, { ...WHOLE, sentences: [HELLO, BYE], source: 'Nguồn riêng', sourceUrl: 'https://example.com/a' })
    await an.topic(id)
    const [{ headers, body }] = fake.asked
    expect(headers.authorization).toBe(`Bearer ${KEY}`)
    expect(body).toMatchObject({ model: 'claude-haiku-5-5', output_config: { effort: 'low' } })
    expect(fake.content()).toEqual({ title: '你好', text: '你好！\n再见。' })
    for (const other of ['example.com', 'Nguồn riêng', 'Họ-tên-riêng', 'Xin chào', id]) expect(JSON.stringify(body)).not.toContain(other)
    // What is kept about it names nobody and quotes nothing
    const [{ id: _, at, ...kept }] = await calls()
    expect(Math.abs(at.getTime() - Date.now())).toBeLessThan(60_000)
    expect(kept).toEqual({ kind: 'topic', model: 'claude-haiku-5-5', inputTokens: 1000, outputTokens: 100, cost: expect.closeTo(0.00015, 10), result: 'ok' })
  })

  it('stay as long as the text stays, and never replace what a person chose', async () => {
    const an = await person('editor')
    const id = randomUUID()
    await an.save(id, WHOLE)
    await an.topic(id)
    // A better translation is not another text
    expect(await an.save(id, { ...WHOLE, version: 1, sentences: [{ ...HELLO, vi: 'Chào bạn!' }] })).toMatchObject({ topics: { main: 'emotions' }, topicsBy: 'ai' })
    expect(await an.save(id, { ...WHOLE, version: 2, sentences: [HELLO, BYE] })).toMatchObject({ topics: null, topicsBy: 'rules' })
    expect(await an.save(id, { ...WHOLE, version: 3, topics: { main: 'food', more: [] } })).toMatchObject({ topicsBy: 'person' })
    expect(await an.topic(id, 4)).toMatchObject({ topics: { main: 'food' }, topicsBy: 'person' })
    expect(fake.asked).toHaveLength(1)
    // Left to the machine again, which was not asked about this text
    expect(await an.save(id, { ...WHOLE, version: 4 })).toMatchObject({ topics: null })
  })

  it('leave the article without one when there is no answer that can be used', async () => {
    server.app.get(Claude).timeout = 150
    const an = await person('editor')
    const id = randomUUID()
    await an.save(id, WHOLE)
    for (const [reply, code, kept] of [
      [{ stop: 'refusal' }, [422, 'ai_refused'], { result: 'refused', inputTokens: 1000 }],
      [{ text: 'food, I think' }, [503, 'ai_failed'], { result: 'broken', inputTokens: 1000 }],
      [{ value: { topic: 'cooking' } }, [503, 'ai_failed'], { result: 'broken' }],
      [{ value: { topic: 'food' }, stop: 'max_tokens' }, [503, 'ai_failed'], { result: 'broken' }],
      [{ status: 401 }, [503, 'ai_failed'], { result: 'failed', cost: 0, inputTokens: null }],
      [{ wait: 400 }, [503, 'ai_failed'], { result: 'failed', inputTokens: null }],
    ] as const) {
      fake.reply = () => reply
      expect(await an.refused('POST', `/articles/${id}/topic`, { version: 1 }), JSON.stringify(reply)).toEqual(code)
      expect((await calls()).at(-1)).toMatchObject(kept)
      expect(await an.get(id)).toMatchObject({ topics: null, topicsBy: 'rules', version: 1 })
    }
    // Nobody knows whether the one that timed out was billed, so the most that it can cost stays in the books
    expect((await calls()).at(-1)!.cost).toBeGreaterThan(0.001)
    expect((await an.ok('GET', '/articles?show=topic')).items.map((a: { id: string }) => a.id)).toEqual([id])
    // That none of the topics fits is an answer as well
    fake.reply = () => ({ value: { topic: null } })
    expect(await an.topic(id)).toMatchObject({ topics: null, evidence: { ai: { main: null } } })
  })

  it('are only those in use, with the hints of admins', async () => {
    const an = await person('admin')
    await an.ok('PATCH', '/topics/emotions', { hidden: true })
    await an.ok('PATCH', '/topics/food', { hint: 'Chỉ món ăn' })
    await an.ok('PATCH', '/topics/shopping', { mergedInto: 'business' })
    const id = randomUUID()
    await an.save(id, WHOLE)
    // One that was not offered is a broken answer
    expect(await an.refused('POST', `/articles/${id}/topic`, { version: 1 })).toEqual([503, 'ai_failed'])
    const { system, output_config } = fake.asked[0].body
    expect(system).toContain('Chỉ món ăn')
    expect(system).not.toMatch(/^- (emotions|shopping) /m)
    expect(JSON.stringify(output_config.format.schema)).not.toMatch(/emotions|shopping/)
  })

  it('are dropped when the article or the topic changed meanwhile', async () => {
    const an = await person('admin')
    const id = randomUUID()
    await an.save(id, WHOLE)
    fake.reply = () => ({ value: { topic: 'emotions' }, wait: 300 })
    const asking = an.refused('POST', `/articles/${id}/topic`, { version: 1 })
    await expect.poll(() => fake.asked.length).toBe(1)
    await an.save(id, { ...WHOLE, version: 1, topics: { main: 'food', more: [] } })
    expect(await asking).toEqual([409, 'article_changed'])
    expect(await an.get(id)).toMatchObject({ topics: { main: 'food' }, topicsBy: 'person', version: 2 })

    const other = randomUUID()
    await an.save(other, WHOLE)
    const hiding = an.topic(other)
    await expect.poll(() => fake.asked.length).toBe(2)
    await an.ok('PATCH', '/topics/emotions', { hidden: true })
    expect((await hiding).topics).toBeNull()
  })

  it('are asked for by the author and admins', async () => {
    const [minh, lan] = [await person('editor', 'minh'), await person('editor', 'lan')]
    const id = randomUUID()
    await minh.save(id, WHOLE)
    expect(await lan.refused('POST', `/articles/${id}/topic`, { version: 1 })).toEqual([403, 'not_author'])
    expect(await minh.refused('POST', `/articles/${id}/topic`, { version: 2 })).toEqual([409, 'article_changed'])
    expect(await minh.refused('POST', `/articles/${randomUUID()}/topic`, { version: 1 })).toEqual([404, 'no_article'])
    expect(fake.asked).toHaveLength(0)
  })

  it('do not keep an upload from being taken back', async () => {
    const an = await person('editor')
    const upload = { id: randomUUID(), name: 'a.txt' }
    const id = randomUUID()
    await an.save(id, { ...WHOLE, import: upload })
    await an.topic(id)
    expect(await an.ok('DELETE', `/imports/${upload.id}`)).toEqual({ deleted: 1, kept: 0 })
  })
})

describe('budget', () => {
  it('is changed by admins and written into the log', async () => {
    const [an, minh] = [await person('admin'), await person('editor', 'minh')]
    expect(await minh.status()).toEqual({ enabled: true, budget: 2, auto: true, spent: 0, usedUp: false })
    expect(await minh.refused('PUT', '/ai', { budget: 5, auto: true })).toEqual([404, 'not_found'])
    expect(await an.change({ budget: 0.5, auto: false })).toMatchObject({ budget: 0.5, auto: false })
    await an.change({ budget: 0.5, auto: false })
    for (const body of [{ budget: -1, auto: true }, { budget: 1001, auto: true }, { budget: '1', auto: true }, { budget: 1 }]) expect(await an.refused('PUT', '/ai', body)).toEqual([400, 'invalid_input'])
    expect(await an.log()).toEqual(['ai.changed'])
  })

  it('stops requests before they are sent', async () => {
    const an = await person('admin')
    const id = randomUUID()
    await an.save(id, WHOLE)
    await an.topic(id)
    expect((await an.status()).spent).toBeCloseTo(0.00015, 10)
    await an.save(id, { ...WHOLE, version: 1, sentences: [BYE] })
    expect(await an.change({ budget: 0.0005, auto: true })).toMatchObject({ usedUp: true })
    expect(await an.refused('POST', `/articles/${id}/topic`, { version: 2 })).toEqual([409, 'ai_budget'])
    expect(await an.refused('POST', '/ai/translate', { title: '', sentences: [{ hanzi: '你好', vi: '', asked: true }] })).toEqual([409, 'ai_budget'])
    expect(fake.asked).toHaveLength(1)
    expect((await an.get(id)).topics).toBeNull()
    await an.change({ budget: 1, auto: true })
    expect((await an.topic(id, 2)).topics?.main).toBe('emotions')
  })

  it('begins anew each month', async () => {
    const an = await person('admin')
    const before = new Date(Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth()) - 1)
    await db.aiCall.create({ data: { at: before, kind: 'topic', model: 'x', cost: 2, result: 'ok' } })
    expect(await an.status()).toMatchObject({ spent: 0, usedUp: false })
    await db.aiCall.create({ data: { kind: 'topic', model: 'x', cost: 2, result: 'ok' } })
    expect(await an.status()).toMatchObject({ spent: 2, usedUp: true })
  })

  it('holds when many ask at the same moment', async () => {
    const an = await person('admin')
    const ids = Array.from({ length: 12 }, () => randomUUID())
    for (const id of ids) await an.save(id, WHOLE)
    const budget = 0.006
    await an.change({ budget, auto: true })
    // Each of them costs all that it may
    fake.reply = ({ body }) => ({ value: { topic: 'food' }, wait: 200, output: body.max_tokens })
    const all = await Promise.all(ids.map((id) => an.refused('POST', `/articles/${id}/topic`, { version: 1 })))
    const answered = all.filter(([status]) => status === 200).length
    expect(answered).toBeGreaterThan(0)
    expect(answered).toBeLessThan(ids.length)
    expect(all.filter(([, code]) => code === 'ai_budget')).toHaveLength(ids.length - answered)
    expect(fake.asked).toHaveLength(answered)
    expect((await an.status()).spent).toBeLessThanOrEqual(budget)
  })
})

describe('drafts of translations', () => {
  const sentences = [
    { hanzi: '你好！', vi: 'Xin chào!', asked: false }, { hanzi: '我叫小明。', vi: '', asked: true },
    { hanzi: '再见。', vi: '', asked: true }, { hanzi: '谢谢。', vi: '', asked: false },
  ]

  it('come for the sentences that were asked for', async () => {
    const an = await person('editor')
    // One of several lines, one that was not asked for, one that does not exist, and one is missing
    fake.reply = () => ({ value: { translations: [{ n: 2, vi: ' Mình tên là\nTiểu Minh. ' }, { n: 1, vi: 'Chào!' }, { n: 9, vi: 'x' }] } })
    expect(await an.translate({ title: '你好', sentences })).toEqual([null, 'Mình tên là Tiểu Minh.', null, null])
    expect(fake.content()).toEqual({
      title: '你好', translate: [2, 3],
      sentences: [{ n: 1, zh: '你好！', vi: 'Xin chào!' }, { n: 2, zh: '我叫小明。' }, { n: 3, zh: '再见。' }, { n: 4, zh: '谢谢。' }],
    })
    expect(await calls()).toMatchObject([{ kind: 'translation', result: 'ok' }])
    expect(await db.auditEntry.count()).toBe(0)
  })

  it('are refused when it is too much, or when the AI declines', async () => {
    const an = await person('editor')
    for (const wrong of [
      [], [sentences[0]], Array(101).fill(sentences[1]), [{ ...sentences[1], hanzi: '' }], Array(12).fill({ hanzi: '好'.repeat(1900), vi: '', asked: true }),
    ]) expect(await an.refused('POST', '/ai/translate', { title: '', sentences: wrong })).toEqual([400, 'invalid_input'])
    expect(fake.asked).toHaveLength(0)
    fake.reply = () => ({ stop: 'refusal' })
    expect(await an.refused('POST', '/ai/translate', { title: '', sentences })).toEqual([422, 'ai_refused'])
  })

  it('go no further before somebody has looked at each', async () => {
    const an = await person('admin')
    const id = randomUUID()
    const topics = { main: 'food' as const, more: [] }
    const draft = { ...HELLO, draft: true as const }
    expect((await an.save(id, { ...WHOLE, topics, sentences: [draft, BYE] })).sentences).toEqual([draft, BYE])
    for (const step of ['submit', 'publish']) expect(await an.refused('POST', `/articles/${id}/${step}`, { version: 1 })).toEqual([409, 'article_incomplete'])
    await an.save(id, { ...WHOLE, topics, version: 1, sentences: [HELLO, BYE] })
    await an.ok('POST', `/articles/${id}/publish`, { version: 2 })
  })
})
