import { afterEach, describe, expect, it } from 'vitest'
import { keepsPlaces, type PublishedLesson } from '@schinese/shared'
import { lengthOf, nearestLessons, newLessons, registerPublished, siblingsOf } from '../../src/custom'
import { CATEGORIES, LESSONS, NEW_LESSONS } from '../../src/lessons'
import { nextStep } from '../../src/next-step'
import { practiceStats } from '../../src/store'

const NEW: PublishedLesson = { id: 'a1', version: 3, title: '早饭', cover: '早', emoji: '', category: 'shopping', youtubeId: '', level: 7, minutes: 1, length: 2, source: 'SCHINESE', sourceUrl: '' }
const count = LESSONS.length
const shopping = CATEGORIES.find((c) => c.slug === 'shopping')!
afterEach(() => registerPublished([]))

describe('registerPublished', () => {
  it('puts published lessons behind those of the app, and takes them away again', () => {
    registerPublished([{ ...NEW, id: 'a2' }, NEW])
    expect(LESSONS.slice(count).map((l) => l.id)).toEqual(['a2', 'a1'])
    expect(shopping.lessons.slice(-2).map((l) => l.id)).toEqual(['a2', 'a1'])
    expect(LESSONS.at(-1)).toMatchObject({ hsk: 7, hanzi: '早', emoji: '🎧', youtubeId: undefined, version: 3 })
    expect([lengthOf('a1'), lengthOf('animation-1'), lengthOf('animation-2'), lengthOf('constructor')]).toEqual([2, 6, 0, 0])
    registerPublished([{ ...NEW, category: 'family' }])
    expect(LESSONS).toHaveLength(count + 1)
    expect(siblingsOf(LESSONS.at(-1)!)[0].id).toBe('family-1')
    registerPublished([])
    expect(LESSONS).toHaveLength(count)
    expect(lengthOf('a1')).toBe(0)
  })
  it('leaves out a category that this version of the app does not know', () => {
    registerPublished([{ ...NEW, category: 'cooking' as never }])
    expect(LESSONS).toHaveLength(count)
  })
  it('shows the newest first', () => {
    registerPublished([{ ...NEW, id: 'a2' }, NEW])
    expect(newLessons().map((l) => l.id)).toEqual(['a2', 'a1', ...NEW_LESSONS.slice(0, -2).map((l) => l.id)])
  })
  it('counts and suggests them like the others', () => {
    registerPublished([NEW])
    expect(practiceStats({ a1: { 0: 90, 1: null } })).toEqual({ completed: 1, active: 0, average: 90 })
    expect(practiceStats({ a1: { 0: 90 }, gone: { 0: 10 } })).toEqual({ completed: 0, active: 1, average: 90 })
    expect(nextStep({ cards: {}, lists: [], dictation: { a1: { 0: 90 } }, shadowing: {} })).toMatchObject({ kind: 'lesson', lesson: { id: 'a1' }, done: 1, total: 2 })
    expect(nearestLessons(shopping.lessons[0]).map((l) => l.id)).toContain('a1')
  })
})

it('keepsPlaces lets sentences be corrected, but neither added, removed nor moved', () => {
  const now = ['一', '二', '三', '三']
  for (const next of [now, ['一。', '二', '三', '三'], ['1', '2', '3', '4']]) expect(keepsPlaces(now, next), next.join()).toBe(true)
  for (const next of [[], ['一', '二', '三'], [...now, '四'], ['二', '一', '三', '三'], ['二', '三', '三', '四'], ['〇', '一', '二', '三']]) expect(keepsPlaces(now, next), next.join()).toBe(false)
})
