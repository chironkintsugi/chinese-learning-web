import { KINDS, SyncRequest } from '@schinese/shared'
import { describe, expect, it } from 'vitest'
import type { State } from '../../src/store'
import { catchUp, fallBack, prepare, receive, retryPause, startOver, startSync, track, type Local } from '../../src/sync'
import { fakeSync } from '../fake-sync'

const EMPTY: State = {
  checkins: [], minutes: {}, lists: [], videos: [], favorites: [], reads: {}, dictation: {}, shadowing: {}, cards: {}, talks: [], scenarios: [], best: {}, skipClozeIntro: false,
  profile: { first: '', last: '', email: '', avatar: '' }, premiumUntil: 0,
}
const day = '2026-01-05'
const [ARTICLE, OTHER] = ['a', 'b'].map((x) => `00000000-0000-4000-8000-00000000000${x}`)
const word = (id: string, n = 1) => ({ id, pinyin: 'ài', vi: 'yêu', addedAt: n, updatedAt: n })
const lesson = { id: 'yt-abc', hsk: 1, minutes: 1, hanzi: '', emoji: '🎬', title: 'A', hue: 210, sentences: [] }
const talk = { id: 't', scenarioId: 's', title: 'A', partner: '小林', at: 1, used: 1, total: 2, lines: [{ me: true, text: '好' }] }
const scenario = { id: 's', title: 'A', context: '', hsk: 1, emoji: '✨', hue: 1.5, partner: '小明', role: '', turns: [], close: ['', ''] as [string, string], custom: true, updatedAt: 3 }
const FULL: State = {
  checkins: [day], minutes: { [day]: { vocab: 5, speaking: 1 } }, reads: { [ARTICLE]: 3 }, lists: [{ id: '1', name: 'A', updatedAt: 1, words: [word('爱', 2), word('好', 1)] }, { id: '2', name: 'B', updatedAt: 1, words: [] }],
  videos: [{ id: 'abc', title: 'A', lesson, updatedAt: 1 }], favorites: ['a-2', 'a-1'], dictation: { 'a-1': { 0: 80, 1: null }, 'yt-abc': { 0: 70 } }, shadowing: { 'a-1': { 0: 50 } },
  cards: { 爱: { due: 9, days: 1, ease: 2.5, reviewedAt: 8 } }, talks: [talk], scenarios: [scenario], best: { quiz: 70 }, skipClozeIntro: true,
  profile: { first: 'An', last: '', email: '', avatar: '', updatedAt: 1 }, premiumUntil: 0,
}

/** Syncs a device like the store does, until nothing is pending or after so many requests. */
function fakeServer() {
  const server = fakeSync()
  return (local: Local, limit = Infinity): Local => {
    let now = local
    for (let i = 0; i < limit; i++) {
      const { changes, sent } = prepare(now)
      const { deviceId, since } = now.sync
      now = receive(now, sent, server.sync({ userId: '00000000-0000-4000-8000-000000000001', deviceId, since, changes }))
      if (!Object.keys(now.sync.pending).length) break
    }
    return now
  }
}
const device = (state: State = EMPTY): Local => ({ state, sync: startSync(state) })
const edit = (l: Local, f: (s: State) => State, now?: number) => track(l, f(l.state), now)

it('everything reaches another device as it was, in the same order', () => {
  const sync = fakeServer()
  const a = sync(device(FULL))
  expect(a.state).toEqual({ ...FULL, talks: a.state.talks })
  expect(sync(device()).state).toEqual(FULL)
  expect(prepare(a).sent.size).toBe(0)
})

it('a browser without room for the newest data gets it back and counts no minute wrongly', () => {
  const sync = fakeServer()
  const practice = (minutes: number) => (s: State): State => ({ ...s, minutes: { [day]: { vocab: (s.minutes[day]?.vocab ?? 0) + minutes } } })
  const saved = sync(device({ ...EMPTY, minutes: { [day]: { vocab: 5 } }, favorites: ['a-1'] }))
  const full = sync(edit(saved, (s) => ({ ...practice(3)(s), favorites: [] }))) // sent, but not stored here
  const reloaded = sync({ state: saved.state, sync: fallBack(full.sync) })
  expect(reloaded.state).toMatchObject({ minutes: { [day]: { vocab: 8 } }, favorites: [] })
  sync(edit(reloaded, practice(1)))
  expect(sync(device()).state.minutes).toEqual({ [day]: { vocab: 9 } })
})

it('after an update everything that the older version left out arrives, and a mark that it dropped is not taken away', () => {
  const sync = fakeServer()
  const a = sync(device({ ...FULL, minutes: { [day]: { vocab: 5, reading: 4 } } }))
  // An older tab of another device: it has seen the rev, but knows neither marks nor reading time
  const b = sync(edit(device(), (s) => ({ ...s, minutes: { [day]: { vocab: 1 } } })))
  const older: Local = { state: { ...b.state, reads: {}, minutes: { [day]: { vocab: 6, speaking: 1 } } }, sync: { ...b.sync, pending: { [`reads\t${ARTICLE}`]: 99 } } }
  expect(sync({ ...older, sync: { ...older.sync, pending: {} } }).state.reads).toEqual({})
  const updated = sync({ ...older, sync: catchUp(older.sync) })
  expect(updated.state).toMatchObject({ reads: { [ARTICLE]: 3 }, minutes: { [day]: { vocab: 6, reading: 4 } } })
  expect(sync(a).state).toMatchObject({ reads: { [ARTICLE]: 3 }, minutes: { [day]: { vocab: 6, reading: 4 } } })
})

it('waits longer after every failure, but never more than five minutes', () => {
  expect([1, 2, 3, 4].map((n) => retryPause(n, 1))).toEqual([5000, 10_000, 20_000, 40_000])
  expect(retryPause(1, 0)).toBe(3750)
  expect(retryPause(5000, 1)).toBe(300_000)
})

it('two devices with different data end the same, whoever comes first', () => {
  const other: State = { ...EMPTY, checkins: ['2026-01-06'], minutes: { [day]: { vocab: 2 } }, favorites: ['b-1'], dictation: { 'a-1': { 0: 90, 1: 40 } }, best: { quiz: 60, matching: 5 }, lists: [{ id: '3', name: 'C', updatedAt: 1, words: [word('你')] }] }
  const ends = [[FULL, other], [other, FULL]].map(([x, y]) => {
    const sync = fakeServer()
    let [a, b] = [device(x), device(y)]
    a = sync(a); b = sync(b); a = sync(a); b = sync(b)
    for (const s of [a, b]) {
      expect(s.state.minutes).toEqual({ [day]: { vocab: 7, speaking: 1 } })
      expect(s.state.dictation['a-1']).toEqual({ 0: 90, 1: null })
      expect(s.state.best).toEqual({ quiz: 70, matching: 5 })
      expect([...s.state.checkins].sort()).toEqual([day, '2026-01-06'])
      expect(s.state.lists.map((l) => l.id).sort()).toEqual(['1', '2', '3'])
    }
    return a.state.cards
  })
  expect(ends[0]).toEqual(ends[1])
})

describe('minutes', () => {
  const practice = (l: Local, n: number) => edit(l, (s) => ({ ...s, minutes: { ...s.minutes, [day]: { ...s.minutes[day], vocab: (s.minutes[day]?.vocab ?? 0) + n } } }))
  it('are counted once, also when an answer is lost or more is practiced meanwhile', () => {
    const sync = fakeServer()
    let [a, b] = [practice(device(), 5), practice(device(), 5)]
    sync(a) // the answer never arrives
    a = sync(a); b = sync(b); a = sync(a); a = sync(a)
    a = practice(a, 1)
    b = sync(practice(b, 2))
    a = sync(a); b = sync(b)
    expect([a, b].map((l) => l.state.minutes[day].vocab)).toEqual([13, 13])
    expect([a, b].map((l) => l.sync.own[`${day}\tvocab`])).toEqual([6, 7])
  })
  it('practiced while a request is on its way are kept and sent next', () => {
    let a = practice(device(), 5)
    const { sent } = prepare(a)
    a = practice(a, 1)
    a = receive(a, sent, { epoch: 1, rev: 1, premiumUntil: null, changes: { minutes: [{ day, skill: 'vocab', minutes: 10 }] } })
    expect(a.state.minutes[day].vocab).toBe(16)
    expect(prepare(a).changes.minutes).toEqual([{ day, skill: 'vocab', minutes: 6 }])
  })
})

describe('deleting', () => {
  const synced = () => {
    const sync = fakeServer()
    const a = sync(device(FULL))
    return { sync, a, b: sync(device()) }
  }
  it('removes a word, a list, a favorite, a scenario and a video with its scores elsewhere', () => {
    const { sync, a, b } = synced()
    sync(edit(a, (s) => ({ ...s, scenarios: [], videos: [], favorites: ['a-1'], dictation: { 'a-1': s.dictation['a-1'] }, lists: [{ ...s.lists[0], words: [s.lists[0].words[0]] }] })))
    const { state } = sync(b)
    expect(state).toMatchObject({ scenarios: [], videos: [], favorites: ['a-1'], lists: [{ id: '1', words: [{ id: '爱' }] }] })
    expect([state.lists.length, state.dictation]).toEqual([1, { 'a-1': { 0: 80, 1: null } }])
  })
  it('sends no words of a deleted list, but words taken out of one', () => {
    const { a } = synced()
    expect(prepare(edit(a, (s) => ({ ...s, lists: s.lists.slice(1) }), 9)).changes).toEqual({ lists: [{ id: '1', name: '', updatedAt: 9, deleted: true }] })
    expect(prepare(edit(a, (s) => ({ ...s, lists: s.lists.map((l) => ({ ...l, words: l.words.slice(1) })) }), 9)).changes).toEqual({ words: [{ list: '1', word: '爱', pinyin: '', vi: '', addedAt: 0, updatedAt: 9, deleted: true }] })
  })
  it('loses against a later change', () => {
    const { sync, a, b } = synced()
    sync(edit(b, (s) => ({ ...s, favorites: ['a-2'] }), 100))
    const back = edit(edit(a, (s) => ({ ...s, favorites: ['a-2'] }), 100), (s) => ({ ...s, favorites: ['a-1', 'a-2'] }), 200)
    sync(back)
    expect(sync(b).state.favorites.sort()).toEqual(['a-1', 'a-2'])
  })
  it('takes away the mark of an article that was read, which can be set again', () => {
    const { sync, a, b } = synced()
    const now = sync(edit(a, (s) => ({ ...s, reads: { [OTHER]: 50 } }), 50))
    expect(sync(b).state.reads).toEqual({ [OTHER]: 50 })
    sync(edit(now, (s) => ({ ...s, reads: { ...s.reads, [ARTICLE]: 60 } }), 60))
    expect(sync(b).state.reads).toEqual({ [ARTICLE]: 60, [OTHER]: 50 })
  })
  it('an old copy brings nothing back', () => {
    const { sync, a } = synced()
    sync(edit(a, (s) => ({ ...s, favorites: [], lists: [] }), 100))
    const old = sync(device(FULL))
    expect([old.state.favorites, old.state.lists]).toEqual([[], []])
  })
})

describe('sending', () => {
  it('splits large data into several requests', () => {
    const sync = fakeServer()
    const cards = Object.fromEntries(Array.from({ length: 2500 }, (_, i) => [`字${i}`, { due: 1, days: 1, ease: 2.5, reviewedAt: 1 }]))
    const a = device({ ...EMPTY, cards })
    expect(Object.keys(sync(a, 1).sync.pending)).toHaveLength(1500)
    expect(Object.keys(sync(a).sync.pending)).toHaveLength(0)
    expect(sync(device()).state.cards).toEqual(cards)
  })
  it('leaves out what the server cannot keep, without holding up the rest', () => {
    const broken = { ...EMPTY, checkins: [day, 'yesterday', null], cards: { 爱: null, 好: { due: 'x' }, 你: { due: 1, days: 1, ease: 2 } }, lists: [null, { id: '1', name: 'A' }], talks: [{ id: 't' }], minutes: { [day]: null } } as unknown as State
    const a = device(broken)
    const { changes, sent } = prepare(a)
    expect(changes).toEqual({ checkins: [{ day }], cards: [{ word: '你', due: 1, days: 1, ease: 2, reviewedAt: 0 }], lists: [{ id: '1', name: 'A', updatedAt: 0, deleted: false }] })
    expect(receive(a, sent, { epoch: 1, rev: 1, premiumUntil: null, changes: {} }).sync.pending).toEqual({})
  })
  it('makes a valid id for every device', () => {
    const ids = Array.from({ length: 20 }, () => device().sync.deviceId)
    expect(new Set(ids).size).toBe(20)
    for (const deviceId of ids) SyncRequest.parse({ userId: deviceId, deviceId, since: 0, changes: {} })
  })
})

it('a change made while a request is on its way is not overwritten by the answer', () => {
  let a = edit(device(), (s) => ({ ...s, lists: [{ id: '1', name: 'A', updatedAt: 1, words: [] }] }), 1)
  const { sent, changes } = prepare(a)
  a = edit(a, (s) => ({ ...s, lists: [{ ...s.lists[0], name: 'B', updatedAt: 2 }] }), 2)
  a = receive(a, sent, { epoch: 1, rev: 1, premiumUntil: null, changes })
  expect([a.state.lists[0].name, Object.keys(a.sync.pending)]).toEqual(['B', ['lists\t1']])
})

it('premium comes only from the server, and a local trial stays', () => {
  const answer = (premiumUntil: number | null) => receive(device({ ...EMPTY, premiumUntil: 5 }), new Map(), { epoch: 1, rev: 1, premiumUntil, changes: {} }).state.premiumUntil
  expect([answer(null), answer(9)]).toEqual([5, 9])
  expect(prepare(edit(device(), (s) => ({ ...s, premiumUntil: 99 }))).sent.size).toBe(0)
})

it('starting over drops everything unsent except the name, and sends the new content as a new device', () => {
  let a = fakeServer()(device(FULL))
  a = edit(a, (s) => ({ ...s, favorites: [], premiumUntil: 5, profile: { ...s.profile, first: 'Bình', updatedAt: 60 } }), 60)
  const erased = startOver(a, EMPTY)
  expect(erased.state).toEqual({ ...EMPTY, premiumUntil: 5, profile: a.state.profile })
  expect(prepare(erased).changes).toEqual({ profile: [{ first: 'Bình', last: '', avatar: '', updatedAt: 60 }] })
  expect(erased.sync).toMatchObject({ since: 0, own: {}, epoch: undefined })
  expect(erased.sync.deviceId).not.toBe(a.sync.deviceId)

  const restored = startOver(a, FULL, 7)
  expect(restored.sync).toMatchObject({ epoch: 7, since: 0, own: { [`${day}\tvocab`]: 5 } })
  const sync = fakeServer()
  sync(restored)
  expect(sync(device()).state).toEqual({ ...FULL, profile: { ...FULL.profile, first: 'Bình', updatedAt: 60 } })
})

it('a year of daily practice is imported in requests that the server accepts', () => {
  const days = Array.from({ length: 365 }, (_, i) => new Date(Date.UTC(2025, 0, 1 + i)).toISOString().slice(0, 10))
  const many = <T,>(n: number, f: (i: number) => [string, T]) => Object.fromEntries(Array.from({ length: n }, (_, i) => f(i)))
  const year: State = {
    ...FULL,
    checkins: days, minutes: Object.fromEntries(days.map((d) => [d, { dictation: 5.5, shadowing: 3.25, vocab: 10, speaking: 2 }])),
    cards: many(2000, (i) => [`字${i}`, { due: i, days: 1, ease: 2.5, reviewedAt: i }]),
    dictation: many(150, (i) => [`a-${i}`, many(40, (n) => [`${n}`, 80])]),
    videos: Array.from({ length: 30 }, (_, i) => ({ id: `v${i}`, title: 'A', updatedAt: 100 - i, lesson: { ...lesson, id: `yt-v${i}`, sentences: Array.from({ length: 800 }, () => ({ hanzi: '你好你好', pinyin: ['nǐ', 'hǎo', 'nǐ', 'hǎo'], vi: 'Xin chào' })) } })),
  }
  const server = fakeSync()
  let a = device(year)
  let requests = 0
  while (Object.keys(a.sync.pending).length) {
    const { changes, sent } = prepare(a)
    const body = { userId: '00000000-0000-4000-8000-000000000001', deviceId: a.sync.deviceId, since: a.sync.since, changes }
    expect(new TextEncoder().encode(JSON.stringify(body)).length).toBeLessThan(1024 * 1024)
    a = receive(a, sent, server.sync(body))
    expect(++requests).toBeLessThan(120) // the limit per minute
  }
  expect(a.state).toEqual({ ...year, dictation: year.dictation })
  expect(KINDS.reduce((n, kind) => n + server.all(kind).length, 0)).toBeGreaterThan(9800)
}, 30_000)
