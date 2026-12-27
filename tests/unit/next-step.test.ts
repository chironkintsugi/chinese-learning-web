import { describe, expect, it } from 'vitest'
import { LESSONS } from '../../src/lessons'
import { nextStep } from '../../src/next-step'
import type { Card } from '../../src/srs'
import { TRANSCRIPTS } from '../../src/transcripts'
import { LEVELS } from '../../src/vocab'

const now = new Date(2026, 0, 10, 12).getTime()
const NONE = { cards: {}, lists: [], dictation: {}, shadowing: {} }
const later: Card = { due: now + 5 * 86_400_000, days: 5, ease: 2.5 }
const learned = (words: { id: string }[], card = later) => Object.fromEntries(words.map((w) => [w.id, card]))
const [first, second] = LESSONS.filter((l) => TRANSCRIPTS[l.id])
const passed = (id: string, n = TRANSCRIPTS[id].length) => Object.fromEntries(Array.from({ length: n }, (_, i) => [i, 100]))
const [part1, part2] = LEVELS[0].parts

describe('nextStep', () => {
  it('starts a newcomer with the first set of words', () => {
    expect(nextStep(NONE, now)).toEqual({ kind: 'set', key: 'hsk-1-1', name: 'HSK1 · Phần 1', topic: part1.topic, done: 0, total: part1.words.length })
  })
  it('puts due words first, also those of own lists', () => {
    const lists = [{ id: '1', name: 'x', words: [{ id: '自己的词', pinyin: '', vi: '' }] }]
    const cards = learned([part1.words[0], { id: '自己的词' }], { ...later, due: now })
    expect(nextStep({ ...NONE, cards, lists, dictation: { [first.id]: { 0: 100 } } }, now)).toEqual({ kind: 'review', due: 2 })
  })
  it('does not count words of a list that is gone', () => {
    expect(nextStep({ ...NONE, cards: learned([{ id: '自己的词' }], { ...later, due: now }) }, now).kind).toBe('set')
  })
  it('goes on with the lesson closest to its end', () => {
    const state = { ...NONE, dictation: { [first.id]: passed(first.id, 1) }, shadowing: { [second.id]: passed(second.id, 3) } }
    expect(nextStep(state, now)).toEqual({ kind: 'lesson', mode: 'shadowing', lesson: second, done: 3, total: TRANSCRIPTS[second.id].length })
  })
  it('counts a lesson without a passed sentence as begun', () => {
    expect(nextStep({ ...NONE, dictation: { [first.id]: { 0: 20 } } }, now)).toMatchObject({ kind: 'lesson', lesson: first, done: 0 })
  })
  it('leaves out finished lessons and those that no longer exist', () => {
    const dictation = { [first.id]: passed(first.id), 'yt-gone': { 0: 100 } }
    expect(nextStep({ ...NONE, dictation }, now).kind).toBe('set')
  })
  it('goes on with a set that was begun, then takes the next one', () => {
    expect(nextStep({ ...NONE, cards: learned(part1.words.slice(0, 5)) }, now)).toMatchObject({ key: 'hsk-1-1', done: 5 })
    expect(nextStep({ ...NONE, cards: learned(part1.words) }, now)).toMatchObject({ key: 'hsk-1-2', done: 0, total: part2.words.length })
  })
  it('offers a new lesson when all words are learned, and talking when nothing is left', () => {
    const cards = learned(LEVELS.flatMap((l) => l.words))
    expect(nextStep({ ...NONE, cards }, now)).toMatchObject({ kind: 'lesson', mode: 'dictation', lesson: first, done: 0 })
    const all = Object.fromEntries(Object.keys(TRANSCRIPTS).map((id) => [id, passed(id)]))
    expect(nextStep({ ...NONE, cards, dictation: all, shadowing: all }, now)).toEqual({ kind: 'talk' })
  })
})
