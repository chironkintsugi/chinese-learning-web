import type { LessonSentence } from '@schinese/shared'
import { parseCues, type Cue } from '../custom'
import { clean, hasHanzi, isPinyin, isTranslation, parseArticle, toLine, toSentence, type Line } from './article-text'

/** A sentence of a lesson while it is edited. The times are what stands in their fields; '' in both: none yet. */
export type LessonLine = Line & { start: string; end: string }

/** 65.25 becomes 1:05.25. */
export function clock(seconds: number): string {
  const ms = Math.round(seconds * 1000)
  const [h, m, s] = [Math.floor(ms / 3_600_000), Math.floor(ms / 60_000) % 60, Math.floor(ms / 1000) % 60]
  const rest = ms % 1000 ? `.${String(ms % 1000).padStart(3, '0').replace(/0+$/, '')}` : ''
  return `${h ? `${h}:${String(m).padStart(2, '0')}` : m}:${String(s).padStart(2, '0')}${rest}`
}
/** Reads 1:05.25, 0:01:05,25 or 65.25; null when it is no time. */
export function seconds(text: string): number | null {
  const m = text.trim().match(/^(?:(?:(\d{1,2}):)?(\d{1,2}):)?(\d{1,5})(?:[.,](\d{1,3}))?$/)
  if (!m || (m[2] !== undefined && (m[3].length !== 2 || +m[3] > 59))) return null
  return +(m[1] ?? 0) * 3600 + +(m[2] ?? 0) * 60 + +m[3] + +`0.${m[4] ?? 0}`
}
/** Both times or none, and the end after the start. */
export function timesFit({ start, end }: LessonLine) {
  if (!start.trim() && !end.trim()) return true
  const [from, to] = [seconds(start), seconds(end)]
  return from !== null && to !== null && to > from
}

type Timed = { start: number; end: number; lines: string[] }
/** The end that YouTube does not name is where the next one starts, as in toSentences(). */
function withEnd(cues: Cue[]): (Timed | (Cue & { start: undefined }))[] {
  return cues.map(({ start, end, lines }, i) => {
    if (start === undefined) return { start, lines }
    let next = i + 1
    while (next < cues.length && !(cues[next].start! > start)) next++
    return { start, end: Math.max(end ?? cues[next]?.start ?? start + 5, start + 0.5), lines }
  })
}

/** Gives each text to the sentence that shares the most time with it. Returns what fits nowhere. */
function place(lines: LessonLine[], cues: Timed[], free: (i: number) => boolean) {
  const times = lines.map((l) => [seconds(l.start) ?? Infinity, seconds(l.end) ?? 0])
  const found = new Map<number, string[]>()
  const lost: string[] = []
  for (const cue of cues) {
    let best = -1
    let most = 0
    times.forEach(([start, end], i) => {
      const shared = Math.min(end, cue.end) - Math.max(start, cue.start)
      if (shared > most) [best, most] = [i, shared]
    })
    if (best < 0 || !free(best)) lost.push(cue.lines.join(' '))
    else found.set(best, [...(found.get(best) ?? []), ...cue.lines])
  }
  return { lines: lines.map((l, i) => (found.has(i) ? { ...l, vi: found.get(i)!.join(' ') } : l)), lost, placed: found.size }
}

/** Stands for the times of a sentence that has none, between others that have. */
const NO_TIME = '--:-- --> --:--'
/** The same for parseCues(), later than any video goes on. */
const NEVER = 99 * 3600
/** What subtitle files hold besides the subtitles. */
const isExtra = (line: string) => /^(\d+$|WEBVTT|Kind:|Language:|NOTE\b|STYLE\b)/.test(line)

export type ParsedLesson = {
  lines: LessonLine[]
  /** Text that belongs to no sentence. */
  lost: string[]
  /** As in parseArticle(). */
  whole: number
  pinyin: number
}

/**
 * Reads subtitles, where each one is a sentence, or a text without times, which is split like an article. Vietnamese
 * subtitles with times of their own go to the Chinese ones at the same time. Corrected pinyin is kept as in parseArticle().
 */
export function parseLesson(text: string, known: Map<string, string> = new Map()): ParsedLesson {
  const readable = text.replace(/^[^\S\n]*--:--\s*-->\s*--:--[^\S\n]*\r?$/gm, `${NEVER / 3600}:00:00 --> ${NEVER / 3600}:00:00`).replace(/\{\\[^}\n]{0,80}\}/g, '')
  const cues = withEnd(parseCues(readable))
  if (cues.every((c) => c.start === undefined)) {
    const { lines, ...rest } = parseArticle(text, known)
    return { ...rest, lines: lines.map(({ hanzi, pinyin, vi }) => ({ hanzi, pinyin, vi, start: '', end: '' })) }
  }
  const lines: LessonLine[] = []
  const others: Timed[] = []
  const lost: string[] = []
  let pinyin = 0
  for (const cue of cues) {
    const all = cue.lines.map(clean).filter(Boolean)
    const said = all.filter((l) => !isPinyin(l))
    pinyin += all.length - said.length
    const zh = said.filter((l) => !isTranslation(l)).join('')
    const vi = said.filter(isTranslation)
    const timed = cue.start !== undefined && cue.start < NEVER
    if (zh) lines.push({ hanzi: zh, pinyin: known.get(zh) ?? null, vi: vi.join(' '), start: timed ? clock(cue.start!) : '', end: timed ? clock((cue as Timed).end) : '' })
    else if (timed && vi.length) others.push({ ...(cue as Timed), lines: vi })
    else lost.push(...vi.filter((l) => !isExtra(l)))
  }
  const own = lines.map((l) => !!l.vi)
  const placed = place(lines, others, (i) => !own[i])
  return { lines: placed.lines, lost: [...lost, ...placed.lost], whole: 0, pinyin }
}

/** The text for the big field, so that parseLesson() finds the same sentences in it. */
export function writeLesson(lines: LessonLine[]): string {
  const said = (l: LessonLine) => (l.vi ? `${l.hanzi}\n${l.vi}` : l.hanzi)
  if (lines.every((l) => !l.start.trim() && !l.end.trim())) return lines.map(said).join('\n')
  return lines.map((l) => `${l.start.trim() && timesFit(l) ? `${clock(seconds(l.start)!)} --> ${clock(seconds(l.end)!)}` : NO_TIME}\n${said(l)}`).join('\n\n')
}

/**
 * Adds the translation from a file of its own: by time, or line by line when there are as many as sentences. A sentence
 * that gets nothing keeps what it had. placed 0: the file does not belong to these sentences.
 */
export function addTranslation(lines: LessonLine[], text: string): { lines: LessonLine[]; lost: string[]; placed: number } {
  const cues = withEnd(parseCues(text.replace(/\{\\[^}\n]{0,80}\}/g, '')))
  const spoken = (all: string[]) => all.map(clean).filter((l) => l && !hasHanzi(l) && !isPinyin(l))
  if (cues.some((c) => c.start !== undefined) && lines.some((l) => l.start)) {
    return place(lines, cues.flatMap((c) => (c.start === undefined || !spoken(c.lines).length ? [] : [{ ...c, lines: spoken(c.lines) } as Timed])), () => true)
  }
  // Without times on one of both sides only the number can tell
  const all = cues.some((c) => c.start !== undefined) ? cues.map((c) => (c.start === undefined ? '' : spoken(c.lines).join(' '))) : text.split(/\r\n?|\n/).map((l) => spoken([l]).join(''))
  const rows = all.filter(Boolean)
  if (rows.length !== lines.length) return { lines, lost: rows, placed: 0 }
  return { lines: lines.map((l, i) => ({ ...l, vi: rows[i] })), lost: [], placed: rows.length }
}

export const toLessonLine = ({ start, end, ...s }: LessonSentence): LessonLine => ({ ...toLine(s), start: start === undefined ? '' : clock(start), end: end === undefined ? '' : clock(end) })
/** Only for lines whose times fit. */
export function toLessonSentence(l: LessonLine): LessonSentence {
  const { hanzi, pinyin, vi } = toSentence(l)
  const [start, end] = [seconds(l.start), seconds(l.end)]
  return { hanzi, pinyin, vi, ...(start !== null && { start }), ...(end !== null && { end }) }
}
