import { existsSync, readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { hanziOf, writingRating } from '../../src/strokes'
import { LEVELS } from '../../src/vocab'
import { TRANSCRIPTS } from '../../src/transcripts'

const inWords = [...new Set(LEVELS.flatMap((l) => l.words.flatMap((w) => hanziOf(w.id))))]

it('every character of the vocabulary can be written', () => {
  expect(inWords.length).toBeGreaterThan(3000)
  expect(inWords.filter((c) => !existsSync(`node_modules/hanzi-writer-data/${c}.json`))).toEqual([])
})

it('the font has every character of the vocabulary and the lessons, in both weights', () => {
  const used = new Set([...inWords, ...Object.values(TRANSCRIPTS).flatMap((all) => all.flatMap((s) => hanziOf(s.hanzi)))])
  for (const weight of ['regular', 'bold']) {
    const css = readFileSync(`node_modules/cn-fontsource-975-maru-sc-${weight}/font.css`, 'utf8')
    // What the plugin hanzi-font in vite.config.ts looks for
    expect(css).toContain("src: local('975Maru SC'), ")
    const ranges = [...css.matchAll(/unicode-range:\s*([^;}]+)/g)].flatMap(([, all]) => all.split(',').map((r) => r.trim().slice(2).split('-').map((x) => parseInt(x, 16))))
    const has = new Set(ranges.flatMap(([from, to = from]) => Array.from({ length: to - from + 1 }, (_, i) => from + i)))
    expect([...used].filter((c) => !has.has(c.codePointAt(0)!)), weight).toEqual([])
  }
})

it('suggests a rating from mistakes and help', () => {
  const w = (mistakes: number, strokes: number, helped = false) => ({ mistakes, strokes, helped })
  expect(writingRating([w(0, 8)])).toBe(3)
  expect(writingRating([w(1, 1)])).toBe(3) // one slip is fine also in a short character
  expect(writingRating([w(2, 8), w(0, 4)])).toBe(3)
  expect(writingRating([w(4, 8), w(0, 4)])).toBe(2)
  expect(writingRating([w(0, 8), w(0, 4, true)])).toBe(2)
})
