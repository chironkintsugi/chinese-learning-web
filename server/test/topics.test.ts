import { CLASSIFIER, LogPage, TOPICS, TopicChanges, type Role } from '@schinese/shared'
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
  await db.topic.deleteMany()
  await db.topicTerm.deleteMany()
  await db.setting.deleteMany()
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

const person = async (role: Role | null, name = 'an') => {
  const b = openBrowser(server, google)
  const { user } = JSON.parse((await b.register(`${name}@example.com`)).text)
  await db.user.update({ where: { id: user.id }, data: { role } })
  /** A request that has to work; gives what is changed now. */
  const ask = async (method: string, path: string, body?: unknown) => {
    const res = await b.send(method, `/admin${path}`, body)
    expect(result(res)).toEqual([200])
    return TopicChanges.parse(JSON.parse(res.text))
  }
  const refused = async (method: string, path: string, body?: unknown) => result(await b.send(method, `/admin${path}`, body))
  const log = async () => LogPage.parse(JSON.parse((await b.send('GET', '/admin/log')).text)).items.map((e) => [e.action, e.detail])
  return { ask, refused, log }
}
const NOTHING = { topics: [], words: [], classifier: {} }
const SLUGS = TOPICS.map((t) => t.slug)
const unchanged = { nameVi: null, nameZh: null, emoji: null, color: null, hint: null, position: null, hidden: false, mergedInto: null }

describe('topics', () => {
  it('start as the app ships them, also for editors, who can change nothing', async () => {
    const editor = await person('editor')
    expect(await editor.ask('GET', '/topics')).toEqual(NOTHING)
    for (const [method, path, body] of [
      ['PATCH', '/topics/food', { hidden: true }], ['PUT', '/topics/order', { order: [...SLUGS].reverse() }], ['DELETE', '/topics/food'],
      ['PUT', '/topics/food/words', { words: [{ word: '火锅', weight: 2 }] }], ['PUT', '/classifier', { ...CLASSIFIER, lead: 3 }],
    ] as const) expect(await editor.refused(method, path, body)).toEqual([404, 'not_found'])
    expect(await editor.ask('GET', '/topics')).toEqual(NOTHING)
  })

  it('keep only what differs from the app, and the log says what was done', async () => {
    const admin = await person('admin')
    expect((await admin.ask('PATCH', '/topics/food', { nameVi: ' Món ăn ', emoji: '🍲', color: 24 })).topics).toEqual([{ ...unchanged, slug: 'food', nameVi: 'Món ăn', emoji: '🍲' }])
    expect((await admin.ask('PATCH', '/topics/food', { hidden: true })).topics).toEqual([{ ...unchanged, slug: 'food', nameVi: 'Món ăn', emoji: '🍲', hidden: true }])
    // Again: nothing to do, nothing to log
    await admin.ask('PATCH', '/topics/food', { hidden: true, nameVi: 'Món ăn' })
    await admin.ask('PATCH', '/topics/food', {})
    expect(await admin.ask('PATCH', '/topics/food', { nameVi: 'Ẩm thực', emoji: '🍜', hidden: false })).toEqual(NOTHING)
    expect(await db.topic.count()).toBe(0)
    expect(await admin.log()).toEqual([
      ['topic.shown', { topic: 'food' }], ['topic.changed', { topic: 'food' }], ['topic.hidden', { topic: 'food' }], ['topic.changed', { topic: 'food' }],
    ])
  })

  it('have a hint for the AI, and an empty one brings back that of the app', async () => {
    const admin = await person('admin')
    expect((await admin.ask('PATCH', '/topics/food', { hint: ' Chỉ món ăn ' })).topics).toEqual([{ ...unchanged, slug: 'food', hint: 'Chỉ món ăn' }])
    expect(await admin.ask('PATCH', '/topics/food', { hint: '' })).toEqual(NOTHING)
    expect(await admin.ask('PATCH', '/topics/food', { hint: TOPICS[0].hint })).toEqual(NOTHING)
    await admin.ask('PATCH', '/topics/food', { hint: 'x' })
    expect(await admin.ask('DELETE', '/topics/food')).toEqual(NOTHING)
    expect(await admin.refused('PATCH', '/topics/food', { hint: 'x'.repeat(301) })).toEqual([400, 'invalid_input'])
    expect((await admin.log()).map(([action]) => action)).toEqual(['topic.restored', 'topic.hint', 'topic.hint', 'topic.hint'])
  })

  it('refuse what makes no sense', async () => {
    const admin = await person('admin')
    const invalid = [400, 'invalid_input']
    for (const body of [{ nameVi: '' }, { nameVi: 'x'.repeat(41) }, { nameZh: null }, { emoji: 'x' }, { color: 360 }, { color: 1.5 }, { hidden: 'yes' }, { mergedInto: 'x' }]) {
      expect(await admin.refused('PATCH', '/topics/food', body), JSON.stringify(body)).toEqual(invalid)
    }
    expect(await admin.refused('PATCH', '/topics/does-not-exist', { hidden: true })).toEqual(invalid)
    for (const order of [[], SLUGS.slice(1), [...SLUGS.slice(1), 'family']]) expect(await admin.refused('PUT', '/topics/order', { order })).toEqual(invalid)
    expect(await admin.ask('GET', '/topics')).toEqual(NOTHING)
    expect(await admin.log()).toEqual([])
  })

  it('are put into another order and back', async () => {
    const admin = await person('admin')
    const order = ['family', 'food', ...SLUGS.slice(2)]
    const { topics } = await admin.ask('PUT', '/topics/order', { order })
    expect(topics).toEqual([{ ...unchanged, slug: 'family', position: 0 }, { ...unchanged, slug: 'food', position: 1 }])
    await admin.ask('PUT', '/topics/order', { order })
    expect(await admin.ask('PUT', '/topics/order', { order: SLUGS })).toEqual(NOTHING)
    expect(await admin.log()).toEqual([['topics.ordered', {}], ['topics.ordered', {}]])
  })

  it('are merged and taken apart, but never in a chain', async () => {
    const admin = await person('admin')
    expect((await admin.ask('PATCH', '/topics/environment', { mergedInto: 'nature' })).topics).toEqual([{ ...unchanged, slug: 'environment', mergedInto: 'nature' }])
    expect(await admin.refused('PATCH', '/topics/food', { mergedInto: 'food' })).toEqual([409, 'topic_merged'])
    expect(await admin.refused('PATCH', '/topics/food', { mergedInto: 'environment' })).toEqual([409, 'topic_merged'])
    expect(await admin.refused('PATCH', '/topics/nature', { mergedInto: 'food' })).toEqual([409, 'topic_has_merged'])
    expect(await admin.ask('PATCH', '/topics/environment', { mergedInto: null })).toEqual(NOTHING)
    expect(await admin.log()).toEqual([['topic.split', { topic: 'environment', into: 'nature' }], ['topic.merged', { topic: 'environment', into: 'nature' }]])
  })

  it('do not end up in each other when two people merge them at the same moment', async () => {
    const [a, b] = [await person('admin'), await person('admin', 'minh')]
    for (let i = 0; i < 5; i++) {
      await empty()
      const both = await Promise.all([a.refused('PATCH', '/topics/city', { mergedInto: 'society' }), b.refused('PATCH', '/topics/society', { mergedInto: 'city' })])
      expect(both.map(([status]) => status).sort()).toEqual([200, 409])
      expect(await db.topic.count()).toBe(1)
    }
  })

  it('get everything back except their place', async () => {
    const admin = await person('admin')
    await admin.ask('PUT', '/topics/order', { order: ['family', 'food', ...SLUGS.slice(2)] })
    await admin.ask('PATCH', '/topics/food', { nameZh: '美食', hidden: true, mergedInto: 'family' })
    await admin.ask('PUT', '/topics/food/words', { words: [{ word: '测试词', weight: 1 }] })
    await admin.ask('PUT', '/topics/family/words', { words: [{ word: '测试词', weight: 1 }] })
    const { topics, words } = await admin.ask('DELETE', '/topics/food')
    expect(topics.find((t) => t.slug === 'food')).toEqual({ ...unchanged, slug: 'food', position: 1 })
    expect(words).toEqual([{ slug: 'family', word: '测试词', weight: 1 }])
    await admin.ask('DELETE', '/topics/food')
    expect((await admin.log()).filter(([action]) => action === 'topic.restored')).toEqual([['topic.restored', { topic: 'food' }]])
  })
})

describe('words', () => {
  const put = (words: [string, number | null][]) => ({ words: words.map(([word, weight]) => ({ word, weight })) })

  it('are added, weighted, taken away and restored', async () => {
    const admin = await person('admin')
    const { words } = await admin.ask('PUT', '/topics/technology/words', put([[' ai测试 ', 2], ['网站', 0], ['不存在的词', 0], ['手机', null]]))
    expect(words).toEqual(expect.arrayContaining([{ slug: 'technology', word: 'AI测试', weight: 2 }, { slug: 'technology', word: '网站', weight: 0 }]))
    // What was never there needs no row to be taken away
    expect(words).toHaveLength(2)
    expect((await admin.ask('PUT', '/topics/technology/words', put([['网站', null], ['AI测试', 0]]))).words).toEqual([])
    await admin.ask('PUT', '/topics/technology/words', put([['网站', null]]))
    expect(await admin.log()).toEqual([['topic.words', { topic: 'technology', words: 2 }], ['topic.words', { topic: 'technology', words: 2 }]])
    // The log never holds content
    expect(JSON.stringify(await db.auditEntry.findMany())).not.toMatch(/测试|网站/)
  })

  it('are refused as a whole when one is wrong', async () => {
    const admin = await person('admin')
    for (const words of [[], [['火锅', 1], ['hot pot!', 1]], [['火锅', 6]], [['火锅', -1]], [['火锅', 1], ['火锅', 2]], Array.from({ length: 501 }, (_, i) => [`W${i}`, 1])] as [string, number][][]) {
      expect(await admin.refused('PUT', '/topics/food/words', put(words))).toEqual([400, 'invalid_input'])
    }
    expect(await admin.ask('GET', '/topics')).toEqual(NOTHING)
  })

  it('of the same topic can be changed by two people at once', async () => {
    const [a, b] = [await person('admin'), await person('admin', 'minh')]
    await Promise.all([a.ask('PUT', '/topics/food/words', put([['测试词', 1], ['甲乙丙', 1]])), b.ask('PUT', '/topics/food/words', put([['测试词', 2], ['丁戊己', 1]]))])
    const { words } = await a.ask('GET', '/topics')
    expect(words.map((w) => w.word).sort()).toEqual(['丁戊己', '测试词', '甲乙丙'].sort())
  })
})

describe('classifier', () => {
  it('keeps the numbers that differ from the usual ones', async () => {
    const admin = await person('admin')
    expect((await admin.ask('PUT', '/classifier', { ...CLASSIFIER, lead: 3, minWords: 5 })).classifier).toEqual({ lead: 3, minWords: 5 })
    await admin.ask('PUT', '/classifier', { ...CLASSIFIER, lead: 3, minWords: 5 })
    expect(await admin.ask('PUT', '/classifier', CLASSIFIER)).toEqual(NOTHING)
    expect(await db.setting.count()).toBe(0)
    expect(await admin.log()).toEqual([['classifier.changed', {}], ['classifier.changed', {}]])
  })

  it('refuses numbers outside their limits and missing ones', async () => {
    const admin = await person('admin')
    for (const wrong of [{ lead: 0.5 }, { minWords: 2.5 }, { repeat: 1 }, { shared: 0 }, { title: '2' }, { balance: undefined }]) {
      expect(await admin.refused('PUT', '/classifier', { ...CLASSIFIER, ...wrong })).toEqual([400, 'invalid_input'])
    }
  })
})

it('leaves out rows that this version does not know', async () => {
  const admin = await person('admin')
  await db.topic.createMany({ data: [{ slug: 'from-the-future', hidden: true }, { slug: 'food', hidden: true }] })
  await db.topicTerm.create({ data: { topic: 'from-the-future', word: '火锅', weight: 1 } })
  await db.setting.create({ data: { key: 'classifier', value: { lead: 'far' } } })
  expect(await admin.ask('GET', '/topics')).toEqual({ ...NOTHING, topics: [{ ...unchanged, slug: 'food', hidden: true }] })
})
