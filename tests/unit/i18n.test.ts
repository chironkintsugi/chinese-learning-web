import { expect, it } from 'vitest'
import { PATTERNS, ZH } from '../../src/i18n/zh'
import { uiStrings } from './ui-strings'

/** Strings that need no entry in zh.ts. Add here only what really stays the same or is translated another way. */
const SAME = new Set([
  // Keys, brands, units and Chinese text
  'Enter', 'Ctrl', 'Space', 'Alt+R', '-A', '+A', 'HSK', 'XP', 'Lv.', 'v', 'CN', 'Beta', 'CVDICT', 'CC BY-SA 4.0', '小明', '字',
  'https://www.youtube.com/watch?v=…',
  // Sample learners in the leaderboard
  'Thu Hà', 'Nam Trần', 'Khánh Vy', 'Đức Long', 'Hải Yến', 'Quốc Bảo', 'Tuấn Kiệt', 'Ngọc Diệp',
  // Fragments of longer strings that PATTERNS translates as a whole
  'đã điểm danh', 'chưa điểm danh', ', hết mạng', 'Bắn trúng 7 thiên thạch7',
  // Learning content, a search example and a developer error
  'Được rồi, hôm nay nói chuyện đến đây thôi, tạm biệt!', 'quả táo', 'useStore phải nằm trong StoreProvider',
])

const translated = (text: string) => text in ZH || PATTERNS.some(([re]) => re.test(text))

it('every interface string has a Chinese translation in src/i18n/zh.ts', () => {
  const missing = uiStrings().filter((s) => !translated(s.text) && !SAME.has(s.text)).map((s) => `${s.file}: ${s.text}`)
  expect([...new Set(missing)]).toEqual([])
})

it('the exception list has no leftovers', () => {
  const used = new Set(uiStrings().map((s) => s.text))
  expect([...SAME].filter((s) => !used.has(s) || translated(s))).toEqual([])
})
