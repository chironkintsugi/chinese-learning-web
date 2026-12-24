import { describe, expect, it } from 'vitest'
import { GAMES } from '../../src/games'
import { CATEGORIES } from '../../src/lessons'
import { OLD_CATEGORIES, OLD_GAMES, OLD_SCENARIOS, renameIds } from '../../src/renamed-ids'
import { SCENARIOS } from '../../src/scenarios'

const EMPTY = { favorites: [], dictation: {}, shadowing: {}, best: {}, talks: [] }

describe('renameIds', () => {
  it('moves old saves to the current ids', () => {
    expect(renameIds({
      favorites: ['tay-du-ky-12', 'podcast-1', 'yt-dQw4w9WgXcQ'],
      dictation: { 'phong-van-1': { 0: 80 } },
      shadowing: { 'hoat-hinh-1': { 0: null } },
      best: { 'ban-tu': 120 },
      talks: [{ scenarioId: 'phong-van' }, { scenarioId: 'my-own' }],
    })).toEqual({
      favorites: ['journey-to-the-west-12', 'podcast-1', 'yt-dQw4w9WgXcQ'],
      dictation: { 'interviews-1': { 0: 80 } },
      shadowing: { 'animation-1': { 0: null } },
      best: { 'word-shooter': 120 },
      talks: [{ scenarioId: 'job-interview' }, { scenarioId: 'my-own' }],
    })
  })
  it('prefers what is stored under the new id', () => {
    const s = renameIds({ ...EMPTY, favorites: ['animation-1', 'hoat-hinh-1'], best: { quiz: 90, 'trac-nghiem': 40 } })
    expect(s).toMatchObject({ favorites: ['animation-1'], best: { quiz: 90 } })
  })
  it('survives broken entries', () => {
    const talks = [null] as unknown as { scenarioId: string }[]
    expect(renameIds({ ...EMPTY, talks }).talks).toEqual([null])
  })
})

it('every old id leads to something that exists', () => {
  const missing = (old: Map<string, string>, ids: string[]) => [...old.values()].filter((id) => !ids.includes(id))
  expect(missing(OLD_CATEGORIES, CATEGORIES.map((c) => c.slug))).toEqual([])
  expect(missing(OLD_SCENARIOS, SCENARIOS.map((s) => s.id))).toEqual([])
  expect(missing(OLD_GAMES, GAMES.map((g) => g.id))).toEqual([])
})
