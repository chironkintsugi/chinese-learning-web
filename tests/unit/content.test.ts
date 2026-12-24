import { describe, expect, it } from 'vitest'
import { CATEGORIES, LESSONS } from '../../src/lessons'
import { SCENARIOS } from '../../src/scenarios'
import { isHanzi } from '../../src/speech'
import { TRANSCRIPTS } from '../../src/transcripts'
import { LEVELS } from '../../src/vocab'

const words = LEVELS.flatMap((l) => l.words)
const repeated = (ids: string[]) => ids.filter((id, i) => ids.indexOf(id) !== i)
const hasHanzi = (s: string) => [...s].some(isHanzi)

describe('vocabulary', () => {
  it('has no duplicate words', () => expect(repeated(words.map((w) => w.id))).toEqual([]))
  it('fills every field except emoji', () => {
    expect(words.filter((w) => !w.pinyin || !w.pos || !w.vi || !w.example || !w.exampleVi).map((w) => w.id)).toEqual([])
  })
  it('examples contain the exact word', () => expect(words.filter((w) => !w.example.includes(w.id)).map((w) => w.id)).toEqual([]))
})

describe('lessons', () => {
  it('ids are unique', () => {
    expect(repeated(LESSONS.map((l) => l.id))).toEqual([])
    expect(repeated(CATEGORIES.map((c) => c.slug))).toEqual([])
  })
  it('youtubeId has 11 characters', () => expect(LESSONS.filter((l) => l.youtubeId && !/^[\w-]{11}$/.test(l.youtubeId))).toEqual([]))
  it('transcripts belong to a lesson', () => {
    const ids = LESSONS.map((l) => l.id)
    expect(Object.keys(TRANSCRIPTS).filter((id) => !ids.includes(id))).toEqual([])
  })
  it('one pinyin syllable per character', () => {
    const wrong = Object.entries(TRANSCRIPTS).flatMap(([id, list]) =>
      list.filter((s) => s.pinyin.length !== [...s.hanzi].filter(isHanzi).length).map((s) => `${id}: ${s.hanzi}`))
    expect(wrong).toEqual([])
  })
})

describe('scenarios', () => {
  it('ids are unique', () => expect(repeated(SCENARIOS.map((s) => s.id))).toEqual([]))
  it('every turn is complete', () => {
    const wrong = SCENARIOS.flatMap((s) => s.turns
      .filter((t) => !hasHanzi(t.say) || !t.vi || !hasHanzi(t.sample) || !t.hints.length || t.hints.some(([zh, vi]) => !hasHanzi(zh) || !vi))
      .map((t) => `${s.id}: ${t.say}`))
    expect(wrong).toEqual([])
  })
})
