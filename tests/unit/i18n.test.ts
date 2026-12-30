import { expect, it } from 'vitest'
import { PATTERNS, ZH } from '../../src/i18n/zh'
import { LEVELS } from '../../src/vocab'
import { uiStrings } from './ui-strings'

/** Strings that need no entry in zh.ts. Add here only what really stays the same or is translated another way. */
const SAME = new Set([
  // Keys, brands, units and Chinese text
  'Enter', 'Ctrl', 'Space', 'Alt+R', 'Alt+L', 'Alt+K', 'Alt+J', '-A', '+A', 'HSK', 'HSK 3.0', 'XP', 'v', 'CN', 'Beta', 'CVDICT', 'Make Me a Hanzi', 'Hanzi Writer', 'Google', 'CC BY-SA 4.0', 'VS', '小明', '字',
  'https://www.youtube.com/watch?v=…', 'https://',
  // Sample learners in the leaderboard
  'Thu Hà', 'Nam Trần', 'Khánh Vy', 'Đức Long', 'Hải Yến', 'Quốc Bảo', 'Tuấn Kiệt', 'Ngọc Diệp',
  // Fragments of longer strings that PATTERNS translates as a whole
  'chưa học', ', hết mạng', 'Bắn trúng 7 thiên thạch7',
  // Learning content
  'Được rồi, hôm nay nói chuyện đến đây thôi, tạm biệt!',
])

// Topics stand in vocab-data.ts, which the search for strings leaves out
it('every topic of the vocabulary has a Chinese name', () => {
  expect(LEVELS.flatMap((l) => l.parts.map((p) => p.topic)).filter((t) => !(t in ZH))).toEqual([])
})

const translated = (text: string) => text in ZH || PATTERNS.some(([re]) => re.test(text))

it('every interface string has a Chinese translation in src/i18n/zh.ts', () => {
  const missing = uiStrings().filter((s) => !translated(s.text) && !SAME.has(s.text)).map((s) => `${s.file}: ${s.text}`)
  expect([...new Set(missing)]).toEqual([])
}, 30_000) // reads the whole source, slow while the browser tests run

it('the exception list has no leftovers', () => {
  const used = new Set(uiStrings().map((s) => s.text))
  expect([...SAME].filter((s) => !used.has(s) || translated(s))).toEqual([])
}, 30_000)
