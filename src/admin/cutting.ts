import { countHanzi } from '@schinese/shared'
import { hasHanzi, mendPinyin, splitVietnamese, type Line } from './article-text'
import { clock, seconds, timesFit, type LessonLine } from './lesson-text'

// Joining, splitting and timing of sentences. Everything here answers a new list, so that a change can be undone.

/** The smallest step by hand. */
export const STEP = 0.1
const put = (lines: LessonLine[], i: number, some: Partial<LessonLine>) => lines.map((l, k) => (k === i ? { ...l, ...some } : l))

/** What is wrong with the times of a sentence that can be read: before the one above it, or so many seconds at the same time with it. */
export function clash(lines: LessonLine[], i: number): 'order' | number | null {
  const [now, before] = [lines[i], lines[i - 1]]
  if (!before || !now.start.trim() || !before.start.trim() || !timesFit(now) || !timesFit(before)) return null
  const start = seconds(now.start)!
  if (start < seconds(before.start)!) return 'order'
  const shared = Math.min(seconds(before.end)!, seconds(now.end)!) - start
  return shared > 0.0005 ? shared : null
}

/**
 * Sets when a sentence starts or ends. If it began exactly where the one above ended, as in transcripts of YouTube, which
 * name only the start, that end goes along. An end never moves the next start: silence between two sentences would be lost.
 */
export function setTime(lines: LessonLine[], i: number, which: 'start' | 'end', to: number): LessonLine[] {
  const time = Math.max(0, Math.round(to * 100) / 100)
  const next = put(lines, i, { [which]: clock(time) })
  const before = lines[i - 1]
  if (which === 'end' || !before) return next
  const old = seconds(lines[i].start)
  const [from, end] = [seconds(before.start), seconds(before.end)]
  return old !== null && end === old && from !== null && time > from ? put(next, i - 1, { end: clock(time) }) : next
}
/** Null when there is no time that could be moved. */
export function moveTime(lines: LessonLine[], i: number, which: 'start' | 'end', by: number) {
  const now = seconds(lines[i][which])
  return now === null ? null : setTime(lines, i, which, now + by)
}

const LATIN = /[\p{Script=Latin}\d]/u
/** Puts a sentence and the next one together; at: where the second one begins in the characters. */
export function joinNext(lines: LessonLine[], i: number): { lines: LessonLine[]; at: number } | null {
  const [a, b] = [lines[i], lines[i + 1]]
  if (!a || !b) return null
  const gap = LATIN.test(a.hanzi.at(-1) ?? '') && LATIN.test(b.hanzi[0] ?? '') ? ' ' : ''
  const joined: LessonLine = {
    hanzi: a.hanzi + gap + b.hanzi, pinyin: a.pinyin === null || b.pinyin === null ? null : `${a.pinyin.trim()} ${b.pinyin.trim()}`.trim(),
    vi: [a.vi.trim(), b.vi.trim()].filter(Boolean).join(' '), start: a.start.trim() ? a.start : b.start, end: b.end.trim() ? b.end : a.end,
  }
  return { lines: [...lines.slice(0, i), joined, ...lines.slice(i + 2)], at: (a.hanzi + gap).length }
}

/** Marks that end what is before them, so they never begin a sentence. */
const CLOSING = /^[\s，。！？；：、…,.!?;:”’」』）)》】]+/u
/**
 * Splits a sentence at this place in its characters. The time is shared out by the number of characters. The translation
 * is split if it has two sentences, and otherwise stays with the first. Null when one of both parts would have no Chinese.
 */
export function splitAt(lines: LessonLine[], i: number, place: number): LessonLine[] | null {
  const { hanzi, pinyin, vi, start, end } = lines[i]
  const cut = place + (hanzi.slice(place).match(CLOSING)?.[0].length ?? 0)
  const [left, right] = [hanzi.slice(0, cut).trim(), hanzi.slice(cut).trim()]
  if (!hasHanzi(left) || !hasHanzi(right)) return null
  const [first, all] = [countHanzi(left), countHanzi(hanzi)]
  const sounds = pinyin?.trim().split(/\s+/) ?? []
  const fits = sounds.length === all
  const [from, to] = [seconds(start), seconds(end)]
  const middle = from !== null && to !== null && to > from ? clock(Math.round((from + ((to - from) * first) / all) * 100) / 100) : ''
  const said = splitVietnamese(vi.trim())
  const [viLeft, viRight] = said.length === 2 ? said : [vi, '']
  return [
    ...lines.slice(0, i),
    { hanzi: left, pinyin: fits ? sounds.slice(0, first).join(' ') : null, vi: viLeft, start, end: middle || end },
    { hanzi: right, pinyin: fits ? sounds.slice(first).join(' ') : null, vi: viRight, start: middle, end: middle && end },
    ...lines.slice(i + 1),
  ]
}

/** The sentence with other characters. Those that stay keep their pinyin, also where it was corrected. */
export function withHanzi<L extends Line>({ was, ...line }: L, hanzi: string): L {
  const base = line.pinyin === null ? was : { hanzi: line.hanzi, pinyin: line.pinyin }
  const pinyin = base ? mendPinyin(base, hanzi, null) : null
  return { ...line, hanzi, pinyin, ...(pinyin === null && base && { was: base }) } as L
}
