import { ApiError, SyncResponse, type Changes, type Row } from '@schinese/shared'
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { PrismaService } from '../src/prisma/prisma.service.js'
import { startApp, type TestApp } from './app.js'
import { openBrowser, password } from './browser.js'
import { startFakeGoogle, type FakeGoogle } from './fake-google.js'

let server: TestApp
let db: PrismaService
let google: FakeGoogle
beforeAll(async () => {
  google = await startFakeGoogle()
  server = await startApp()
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

let devices = 0
/** A signed-in browser that remembers since and epoch like the web app does. */
async function device(email = 'an@example.com') {
  const browser = openBrowser(server, google)
  if (await db.user.count({ where: { email } })) await browser.send('POST', '/auth/login', { email, password })
  else await browser.register(email)
  const userId = (await browser.session()).user!.id
  const me = {
    browser, userId, since: 0, epoch: undefined as number | undefined,
    deviceId: `00000000-0000-4000-8000-${String(++devices).padStart(12, '0')}`,
    send: (changes: unknown = {}, more: object = {}) => browser.send('POST', '/sync', { userId, deviceId: me.deviceId, epoch: me.epoch, since: me.since, changes, ...more }),
    /** Gives what arrived, without the kinds of which nothing arrived. */
    async sync(changes: Changes = {}): Promise<Changes> {
      const res = await me.send(changes)
      expect([res.status, res.text.slice(0, res.status === 200 ? 0 : 300)]).toEqual([200, ''])
      const answer = SyncResponse.parse(JSON.parse(res.text))
      me.since = answer.rev
      me.epoch = answer.epoch
      return Object.fromEntries(Object.entries(answer.changes).filter(([, rows]) => rows!.length))
    },
  }
  return me
}
const code = ({ status, text }: { status: number; text: string }) => [status, ApiError.parse(JSON.parse(text)).error.code]

const NOW = Date.now()
const at = (updatedAt: number, deleted = false) => ({ updatedAt, deleted })
const day = '2026-01-05'
const list = (name: string, when: number, deleted = false): Row<'lists'> => ({ id: '1', name, ...at(when, deleted) })
const word = (when: number, deleted = false): Row<'words'> => ({ list: '1', word: '爱', pinyin: 'ài', vi: 'yêu', addedAt: 1, ...at(when, deleted) })
const score = (lesson: string, sentence: number, value: number | null): Row<'scores'> => ({ mode: 'dictation', lesson, sentence, score: value })
const lesson = { id: 'yt-abc', hsk: 1, minutes: 1, hanzi: '', emoji: '🎬', title: 'A', youtubeId: 'abc', hue: 210, sentences: [{ hanzi: '你好', pinyin: ['nǐ', 'hǎo'], vi: 'Xin chào', start: 0.5, end: 2 }] }
const video = (when: number, deleted = false): Row<'videos'> => ({ id: 'abc', title: 'A', lesson: deleted ? null : lesson, ...at(when, deleted) })

const EVERYTHING: Required<Changes> = {
  checkins: [{ day }],
  minutes: [{ day, skill: 'vocab', minutes: 2.123456789 }],
  scores: [score('a-1', 0, null), score('a-1', 1, 86)],
  cards: [{ word: '爱', due: NOW + 1, days: 3, ease: 2.3600000000000003, reviewedAt: NOW - 5 }],
  lists: [list('Du lịch', 5)],
  words: [word(5)],
  favorites: [{ lesson: 'a-1', ...at(0) }],
  videos: [video(5)],
  talks: [{ id: 't', scenarioId: 's', title: 'A', partner: '小林', at: NOW, used: 1, total: 2, lines: [{ me: true, text: '好' }] }],
  scenarios: [{ id: 's', ...at(5), data: { id: 's', title: 'A', context: '', hsk: 1, emoji: '✨', hue: 1.5, partner: '小明', role: '', turns: [{ say: '好', vi: '', hints: [['好', '']], sample: '' }], close: ['再见', ''], custom: true } }],
  best: [{ game: 'quiz', score: 70 }],
  profile: [{ first: 'An', last: 'Nguyễn', avatar: 'data:image/jpeg;base64,/9j/4A==', updatedAt: 5 }],
  flags: [{ id: 'skipClozeIntro' }],
}

it('gives everything to another device unchanged, and only once', async () => {
  const [a, b] = [await device(), await device()]
  await a.sync(EVERYTHING)
  expect(await b.sync()).toEqual(EVERYTHING)
  expect(await b.sync()).toEqual({})
  expect((await b.browser.session()).profile).toMatchObject({ first: 'An', saved: true })
})

it('sending the same again, or both ways round, ends with the same', async () => {
  const [a, b] = [await device(), await device()]
  await a.sync(EVERYTHING)
  a.since = 0 // the answer got lost
  expect(await a.sync(EVERYTHING)).toEqual({ ...EVERYTHING, minutes: undefined }) // own minutes never come back
  expect(await b.sync(EVERYTHING)).toEqual({ ...EVERYTHING })
  expect(await a.sync()).toEqual({ minutes: EVERYTHING.minutes })
})

it('needs a session, and refuses broken and foreign requests', async () => {
  const a = await device()
  const other = await device('binh@example.com')
  await a.sync(EVERYTHING)
  expect(code(await openBrowser(server, google).send('POST', '/sync', { userId: a.userId, deviceId: a.deviceId, since: 0, changes: EVERYTHING }))).toEqual([401, 'unauthorized'])
  // An old tab of An after Bình has signed in
  expect(code(await other.send(EVERYTHING, { userId: a.userId }))).toEqual([409, 'other_account'])
  expect(await other.sync()).toEqual({})
  for (const changes of [undefined, null, { cards: [{ word: '爱' }] }, { checkins: [{ day: '2026-02-30' }] }, { best: Array.from({ length: 1001 }, (_, i) => ({ game: `${i}`, score: 1 })) }]) {
    expect(code(await a.send(changes, { changes }))).toEqual([400, 'invalid_input'])
  }
  expect(code(await a.send({}, { since: -1 }))).toEqual([400, 'invalid_input'])
})

it('keeps people apart, also with equal ids and the same device', async () => {
  const [a, other] = [await device(), await device('binh@example.com')]
  other.deviceId = a.deviceId
  await a.sync(EVERYTHING)
  await other.sync({ lists: [list('Bình', 9)], minutes: [{ day, skill: 'vocab', minutes: 1 }], favorites: [{ lesson: 'a-1', ...at(9, true) }] })
  expect(await a.sync()).toEqual({})
  a.since = 0
  expect(await a.sync()).toEqual({ ...EVERYTHING, minutes: undefined })
})

describe('minutes', () => {
  const minutes = (n: number) => ({ minutes: [{ day, skill: 'vocab' as const, minutes: n }] })
  it('are summed over devices, however often they are sent', async () => {
    const [a, b, c] = [await device(), await device(), await device()]
    await a.sync(minutes(5))
    expect(await b.sync(minutes(5))).toEqual(minutes(5))
    for (let i = 0; i < 3; i++) await Promise.all([a.sync(minutes(5)), b.sync(minutes(5))])
    expect(await c.sync()).toEqual(minutes(10))
    await a.sync(minutes(4)) // an outdated tab
    await a.sync(minutes(8))
    expect(await c.sync()).toEqual(minutes(13))
    a.since = b.since = 0
    expect([await a.sync(), await b.sync()]).toEqual([minutes(5), minutes(8)])
  })
})

describe('what loses', () => {
  it('is answered with what won, although the sender has seen that before', async () => {
    const [a, b] = [await device(), await device()]
    await a.sync({ lists: [list('new', 9)], cards: [{ word: '爱', due: 9, days: 9, ease: 2, reviewedAt: 9 }] })
    await b.sync()
    // The clock of b is behind
    expect(await b.sync({ lists: [list('old', 8)], cards: [{ word: '爱', due: 1, days: 1, ease: 2, reviewedAt: 8 }] })).toEqual({ lists: [list('new', 9)], cards: [{ word: '爱', due: 9, days: 9, ease: 2, reviewedAt: 9 }] })
    expect(await b.sync()).toEqual({})
  })
  it('takes no time from the future, and no day from the day after tomorrow', async () => {
    const [a, b] = [await device(), await device()]
    const ahead = NOW + 1e9
    await a.sync({ lists: [list('ahead', ahead)], cards: [{ word: '爱', due: 1, days: 1, ease: 2, reviewedAt: ahead }], profile: [{ first: 'A', last: '', avatar: '', updatedAt: ahead }], checkins: [{ day: '2099-01-01' }], minutes: [{ day: '2099-01-01', skill: 'vocab', minutes: 1 }] })
    const got = await b.sync()
    expect(got.checkins ?? got.minutes).toBeUndefined()
    for (const time of [got.lists![0].updatedAt, got.cards![0].reviewedAt, got.profile![0].updatedAt]) expect(Math.abs(time - Date.now())).toBeLessThan(60_000)
    expect((await b.sync({ lists: [list('later', Date.now() + 1000)] })).lists![0].name).toBe('later')
  })
})

describe('deleting', () => {
  it('stays deleted when an old device still has it', async () => {
    const [a, b] = [await device(), await device()]
    await a.sync({ lists: [list('A', 5)], words: [word(5)], favorites: [{ lesson: 'a-1', ...at(5) }] })
    await a.sync({ words: [word(6, true)], favorites: [{ lesson: 'a-1', ...at(6, true) }] })
    const got = await b.sync({ words: [word(0)], favorites: [{ lesson: 'a-1', ...at(5) }] })
    expect([got.words![0].deleted, got.favorites![0].deleted]).toEqual([true, true])
  })
  it('brings the words back when the list was renamed later somewhere else, whoever syncs first', async () => {
    for (const deleteFirst of [true, false]) {
      await db.user.deleteMany()
      const [a, b] = [await device(), await device()]
      await a.sync({ lists: [list('A', 5)], words: [word(5)] })
      await b.sync()
      const remove = () => a.sync({ lists: [list('', 6, true)] })
      const rename = () => b.sync({ lists: [list('B', 7)] })
      if (deleteFirst) { await remove(); await rename() } else await rename()
      expect(await (deleteFirst ? a.sync() : remove())).toEqual({ lists: [list('B', 7)], words: [word(5)] })
    }
  })
  it('a video takes its scores along, also those another device sends later', async () => {
    const [a, b] = [await device(), await device()]
    await a.sync({ videos: [video(5)], scores: [score('yt-abc', 0, 80), score('a-1', 0, 80)] })
    await b.sync()
    await a.sync({ videos: [video(6, true)] })
    expect(await b.sync({ scores: [score('yt-abc', 1, 90), score('a-1', 1, 90)] })).toEqual({ videos: [{ ...video(6, true), title: 'A' }], scores: [score('a-1', 1, 90)] })
    expect(await db.sentenceScore.count()).toBe(2)
    // Added again it starts from the beginning
    await a.sync({ videos: [video(7)], scores: [score('yt-abc', 0, 70)] })
    expect(await db.sentenceScore.count()).toBe(3)
  })
})

it('two syncs at once lose nothing', async () => {
  const all = [await device(), await device(), await device(), await device()]
  await Promise.all(all.flatMap((d, n) => [0, 1, 2].map((i) => d.send({
    checkins: [{ day: `2026-01-${10 + n * 3 + i}` }], best: [{ game: 'quiz', score: n * 3 + i }], minutes: [{ day, skill: 'vocab', minutes: i + 1 }],
  }))))
  const fresh = await (await device()).sync()
  expect([fresh.checkins!.length, fresh.best, fresh.minutes]).toEqual([12, [{ game: 'quiz', score: 11 }], [{ day, skill: 'vocab', minutes: 12 }]])
})

it('takes the largest request, twice', async () => {
  const [a, b] = [await device(), await device()]
  const words = Array.from({ length: 1000 }, (_, i): Row<'words'> => ({ ...word(5), word: `字${i}` }))
  await a.sync({ words })
  expect((await a.sync({ words: words.map((w) => ({ ...w, vi: 'khác', updatedAt: 6 })) })).words).toHaveLength(1000)
  const got = (await b.sync()).words!
  expect([got.length, got.every((w) => w.vi === 'khác')]).toEqual([1000, true])
})

it('refuses a device from before the data was erased', async () => {
  const a = await device()
  await a.sync(EVERYTHING)
  await db.user.updateMany({ data: { epoch: 2 } })
  expect(code(await a.send({ best: [{ game: 'new', score: 1 }] }))).toEqual([409, 'stale_epoch'])
  expect(await db.gameBest.count()).toBe(1)
})

it('never takes premium from the client, and tells what the account has', async () => {
  const a = await device()
  const until = async (more: object) => SyncResponse.parse(JSON.parse((await a.send({ premiumUntil: [NOW * 2] }, more)).text)).premiumUntil
  expect(await until({ premiumUntil: NOW * 2 })).toBeNull()
  await db.user.updateMany({ data: { premiumUntil: new Date(NOW) } })
  expect(await until({})).toBe(NOW)
})

it('a profile changed the old way reaches the other devices', async () => {
  const [a, b] = [await device(), await device()]
  await b.sync()
  await a.browser.send('PATCH', '/me', { first: 'An' })
  expect((await b.sync()).profile).toEqual([{ first: 'An', last: '', avatar: '', updatedAt: expect.any(Number) }])
})

it('goes away with the account', async () => {
  const a = await device()
  await a.sync(EVERYTHING)
  expect((await a.browser.send('DELETE', '/me', { password })).status).toBe(204)
  const counts = await Promise.all([db.card, db.wordList, db.listWord, db.video, db.practiceMinutes].map((t) => (t as typeof db.card).count()))
  expect(counts).toEqual([0, 0, 0, 0, 0])
})
