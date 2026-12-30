import { afterEach, describe, expect, it } from 'vitest'
import { keepsPlaces, type PublishedLesson } from '@schinese/shared'
import { lengthOf, nearestLessons, newLessons, registerLesson, registerPublished, siblingsOf, unregisterLesson } from '../../src/custom'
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
  it('puts a changed lesson of the app in its place, and what the app ships back again', () => {
    const before = { all: [...LESSONS], shopping: [...shopping.lessons], family: [...CATEGORIES.find((c) => c.slug === 'family')!.lessons] }
    registerPublished([NEW, { ...NEW, id: 'shopping-2' }, { ...NEW, id: 'shopping-1', length: 6 }])
    expect(LESSONS.map((l) => l.id)).toEqual([...before.all.map((l) => l.id), 'a1'])
    expect(shopping.lessons.map((l) => l.id)).toEqual([...before.shopping.map((l) => l.id), 'a1'])
    expect(shopping.lessons[1]).toMatchObject({ title: '早饭', version: 3, hue: before.shopping[1].hue })
    expect([lengthOf('shopping-2'), lengthOf('shopping-1')]).toEqual([2, 6])
    expect(practiceStats({ 'shopping-2': { 0: 90, 1: 100 } })).toMatchObject({ completed: 1 })
    // Into another category
    registerPublished([{ ...NEW, id: 'shopping-2', category: 'family' }])
    expect(shopping.lessons.map((l) => l.id)).not.toContain('shopping-2')
    expect(siblingsOf(LESSONS.find((l) => l.id === 'shopping-2')!).map((l) => l.id)).toEqual([...before.family.map((l) => l.id), 'shopping-2'])
    expect(LESSONS).toHaveLength(count)
    registerPublished([{ ...NEW, id: 'shopping-2', category: 'cooking' as never }])
    expect(LESSONS).toEqual(before.all)
    registerPublished([])
    expect([shopping.lessons, lengthOf('shopping-2')]).toEqual([before.shopping, 0])
  })
  it('keeps the videos that somebody added', () => {
    const own = { id: 'yt-dQw4w9WgXcQ', hsk: 1, minutes: 1, hanzi: '', emoji: '', title: 'A', hue: 0, sentences: [] }
    registerLesson(own)
    registerPublished([NEW])
    registerPublished([])
    expect(LESSONS.map((l) => l.id).slice(count)).toEqual([own.id])
    unregisterLesson(own.id)
  })
  it('a lesson that could not be practiced before is new, a corrected one is not', () => {
    const [last, first] = [NEW_LESSONS[0].id, NEW_LESSONS.at(-1)!.id]
    registerPublished([{ ...NEW, id: 'shopping-2' }, { ...NEW, id: first }, { ...NEW, id: last }])
    expect(newLessons().map((l) => l.id)).toEqual(['shopping-2', ...NEW_LESSONS.slice(0, -1).map((l) => l.id)])
    expect(newLessons()[1].version).toBe(3)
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
