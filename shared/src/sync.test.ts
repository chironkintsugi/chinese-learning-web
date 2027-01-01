import { describe, expect, it } from 'vitest'
import { better } from './score.ts'
import { fingerprint, keyOf, KINDS, MAX_CHANGES, merge, ROWS, SyncRequest, SyncResponse, type Kind, type Row } from './sync.ts'

const ARTICLE = '00000000-0000-4000-8000-00000000000a'
const dated = { updatedAt: 5, deleted: false }
const lesson = { id: 'yt-a', hsk: 1, minutes: 1, hanzi: '', emoji: '🎬', title: 'A', hue: 1, sentences: [{ hanzi: '你好', pinyin: ['nǐ', 'hǎo'], vi: 'Xin chào' }] }
const scenario = { id: 's', title: 'A', context: '', hsk: 1, emoji: '', hue: 1.5, partner: '', role: '', turns: [{ say: '好', vi: '', hints: [['好', '']] as [string, string][], sample: '' }], close: ['', ''] as [string, string] }

/** Versions of one thing, the one that has to win last. */
const VERSIONS: { [K in Kind]: Row<K>[] } = {
  checkins: [{ day: '2026-01-05' }, { day: '2026-01-05' }],
  minutes: [0, 2.5, 7].map((minutes) => ({ day: '2026-01-05', skill: 'vocab' as const, minutes })),
  scores: [0, 59, null, 60, 100].map((score) => ({ mode: 'dictation' as const, lesson: 'a-1', sentence: 0, score })),
  cards: [[0, 1, 1], [0, 9, 1], [0, 9, 2], [3, 1, 1], [4, 0, 0]].map(([reviewedAt, due, days]) => ({ word: '爱', due, days, ease: 2.5, reviewedAt })),
  lists: [{ id: '1', name: 'a', ...dated, updatedAt: 0 }, { id: '1', name: 'a', ...dated }, { id: '1', name: 'b', ...dated }, { id: '1', name: '', updatedAt: 6, deleted: true }, { id: '1', name: 'a', ...dated, updatedAt: 7 }],
  words: [{ list: '1', word: '爱', pinyin: 'ài', vi: 'yêu', addedAt: 1, ...dated }, { list: '1', word: '爱', pinyin: '', vi: '', addedAt: 0, updatedAt: 6, deleted: true }],
  favorites: [{ lesson: 'a-1', ...dated }, { lesson: 'a-1', updatedAt: 6, deleted: true }, { lesson: 'a-1', ...dated, updatedAt: 7 }],
  reads: [{ article: ARTICLE, ...dated }, { article: ARTICLE, updatedAt: 6, deleted: true }, { article: ARTICLE, ...dated, updatedAt: 7 }],
  videos: [{ id: 'a', title: 'A', lesson: null, ...dated }, { id: 'a', title: 'A', lesson, ...dated, updatedAt: 6 }, { id: 'a', title: '', lesson: null, updatedAt: 7, deleted: true }],
  talks: [1, 2].map((at) => ({ id: '1', scenarioId: 's', title: '', partner: '', at, used: 0, total: 0, lines: [{ me: true, text: '好' }] })),
  scenarios: [{ id: 's', data: scenario, ...dated }, { id: 's', data: null, updatedAt: 6, deleted: true }],
  best: [10, 30].map((score) => ({ game: 'quiz', score })),
  profile: [{ first: 'An', last: '', avatar: '', updatedAt: 0 }, { first: '', last: 'B', avatar: '', updatedAt: 1 }],
  flags: [{ id: 'skipClozeIntro' }, { id: 'skipClozeIntro' }],
}

describe.each(KINDS)('merging %s', (kind) => {
  const all = VERSIONS[kind] as Row[]
  const join = (a: Row, b: Row) => merge(kind, a as never, b as never) as Row

  it('has valid examples of one and the same thing', () => {
    for (const row of all) expect(ROWS[kind].parse(row)).toEqual(row)
    expect(new Set(all.map((row) => keyOf(kind, row as never))).size).toBe(1)
  })
  it('keeps the right one, in both orders', () => {
    all.forEach((a, i) => all.forEach((b, j) => expect(join(a, b)).toEqual(all[Math.max(i, j)])))
  })
  it('changes nothing the second time, and grouping does not matter', () => {
    for (const a of all) for (const b of all) {
      expect(join(join(a, b), b)).toEqual(join(a, b))
      for (const c of all) expect(join(join(a, b), c)).toEqual(join(a, join(b, c)))
    }
  })
})

it('better() prefers a passing number, then self-assessed, then a failing number', () => {
  expect([better(undefined, 0), better(undefined, null), better(60, null), better(null, 59), better(null, 60), better(59, null), better(70, 90)]).toEqual([0, null, 60, null, 60, null, 90])
})
it('a fingerprint ignores the order of fields, and nothing else', () => {
  expect(fingerprint({ a: 1, b: { c: [1, 2], d: undefined } })).toBe(fingerprint({ b: { c: [1, 2] }, a: 1 }))
  expect(fingerprint({ a: [1, 2] })).not.toBe(fingerprint({ a: [2, 1] }))
})

describe('a request', () => {
  const id = '00000000-0000-4000-8000-000000000001'
  const ok = (changes: object) => SyncRequest.safeParse({ userId: id, deviceId: id, since: 0, changes }).success
  it('refuses what the database cannot keep, and days that do not exist', () => {
    const card = { word: '爱', due: 0, days: 0, ease: 2.5, reviewedAt: 0 }
    expect([ok({}), ok({ cards: [card] })]).toEqual([true, true])
    for (const word of ['', 'a\0', 'a\tb', '\ud83c', 'x'.repeat(101)]) expect(ok({ cards: [{ ...card, word }] })).toBe(false)
    for (const day of ['2026-02-30', '0000-01-01', '2026-1-5', '']) expect(ok({ checkins: [{ day }] })).toBe(false)
    expect(ok({ reads: [{ article: 'a-1', updatedAt: 1, deleted: false }] })).toBe(false)
    expect(ok({ scenarios: [{ id: 's', data: null, updatedAt: 1, deleted: false }] })).toBe(false)
  })
  it('counts the changes of all kinds together', () => {
    const favorites = Array.from({ length: MAX_CHANGES }, (_, i) => ({ lesson: `a-${i}`, updatedAt: 1, deleted: false }))
    expect([ok({ favorites }), ok({ favorites, flags: [{ id: 'skipClozeIntro' }] })]).toEqual([true, false])
  })
  it('names only the kinds of practice that exist', () => {
    const minutes = (skill: string) => ok({ minutes: [{ day: '2026-01-05', skill, minutes: 1 }] })
    expect([minutes('vocab'), minutes('reading'), minutes('juggling')]).toEqual([true, true, false])
  })
})

describe('an answer', () => {
  const row = { day: '2026-01-05', skill: 'vocab', minutes: 3 }
  const read = (changes: object) => SyncResponse.safeParse({ epoch: 1, rev: 1, premiumUntil: null, changes })
  it('from a newer server is read without the kinds that this version does not know', () => {
    expect(read({ minutes: [{ ...row, skill: 'juggling' }, row], tricks: [{ id: 'x' }], checkins: [{ day: '2026-01-05' }] }).data?.changes)
      .toEqual({ minutes: [row], checkins: [{ day: '2026-01-05' }] })
  })
  it('is refused if something known is wrong', () => {
    for (const wrong of [{ ...row, minutes: -1 }, { ...row, skill: 1 }, { day: row.day, minutes: 1 }, null]) expect(read({ minutes: [wrong] }).success).toBe(false)
  })
})
