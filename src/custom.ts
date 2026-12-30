import type { PublishedLesson } from '@schinese/shared'
import { CATEGORIES, LESSONS, NEW_LESSONS, type Lesson } from './lessons'
import { isHanzi } from './speech'
import { TRANSCRIPTS, type Sentence } from './transcripts'

/** Lessons added by the user: merged into the lesson library so every practice screen treats them like built-in ones. */
export type CustomLesson = Lesson & { sentences: Sentence[] }

export function unregisterLesson(id: string) {
  delete TRANSCRIPTS[id]
  const i = LESSONS.findIndex((l) => l.id === id)
  if (i >= 0) LESSONS.splice(i, 1)
}
export function registerLesson({ sentences, ...lesson }: CustomLesson) {
  unregisterLesson(lesson.id)
  LESSONS.push(lesson)
  TRANSCRIPTS[lesson.id] = sentences
}

/** The lessons as the app ships them, by id and in their order, whatever staff have made of them. */
export const SHIPPED = new Map(CATEGORIES.flatMap((c) => c.lessons.map((lesson) => [lesson.id, { lesson, category: c.slug }] as const)))

/** Those that staff have published, the newest first. Their sentences are not in TRANSCRIPTS. */
let published = new Map<string, { lesson: Lesson; category: string; length: number }>()
/** Puts them behind the lessons of the app, or in place of the one with the same id, and takes back what was there before. */
export function registerPublished(items: PublishedLesson[]) {
  const own = LESSONS.filter((l) => !SHIPPED.has(l.id) && !published.has(l.id))
  published = new Map(items.flatMap(({ id, version, title, cover, emoji, category, youtubeId, level, minutes, length, source, sourceUrl }) => {
    const lessons = CATEGORIES.find((c) => c.slug === category)?.lessons
    // A category that only a newer version of the app knows
    if (!lessons) return []
    const color = [...id].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 360, 0)
    const shipped = SHIPPED.get(id)
    const hue = shipped?.category === category ? shipped.lesson.hue : (lessons[0].hue + (color % 5) * 22) % 360
    const lesson: Lesson = { id, version, title, hanzi: cover, emoji: emoji || '🎧', youtubeId: youtubeId || undefined, hsk: level, minutes, hue, source, sourceUrl }
    return [[id, { lesson, category, length }]]
  }))
  const shipped = [...SHIPPED].map(([id, was]) => ({ from: was.category, ...(published.get(id) ?? was) }))
  const added = [...published.values()]
  for (const { slug, lessons } of CATEGORIES) {
    lessons.splice(0, lessons.length, ...[
      ...shipped.filter((l) => l.category === slug && l.from === slug),
      ...added.filter((l) => l.category === slug && SHIPPED.get(l.lesson.id)?.category !== slug),
    ].map((l) => l.lesson))
  }
  LESSONS.splice(0, LESSONS.length, ...shipped.map((l) => l.lesson), ...own, ...added.filter((l) => !SHIPPED.has(l.lesson.id)).map((l) => l.lesson))
}
/** Number of sentences; 0: it cannot be practiced yet. */
export const lengthOf = (id: string) => published.get(id)?.length ?? (Object.hasOwn(TRANSCRIPTS, id) ? TRANSCRIPTS[id].length : 0)
/** For "Bài học mới". A corrected lesson of the app is not a new one, but one that could not be practiced before is. */
export const newLessons = () => [...new Set([
  ...[...published.values()].flatMap(({ lesson }) => (Object.hasOwn(TRANSCRIPTS, lesson.id) ? [] : lesson)),
  ...NEW_LESSONS.map((l) => published.get(l.id)?.lesson ?? l),
])].slice(0, NEW_LESSONS.length)

export const siblingsOf = (lesson: Lesson) =>
  CATEGORIES.find((c) => c.lessons.includes(lesson))?.lessons ?? LESSONS.filter((l) => l.id.startsWith('yt-'))
/** Other lessons that can be practiced, the most similar first. */
export function nearestLessons(lesson: Lesson) {
  const siblings = siblingsOf(lesson)
  const distance = (l: Lesson) => (siblings.includes(l) ? 0 : 1) + Math.abs(l.hsk - lesson.hsk)
  return LESSONS.filter((l) => l.id !== lesson.id && lengthOf(l.id)).sort((a, b) => distance(a) - distance(b))
}

/** The id of a video in any of the usual links to YouTube; null when it is none. */
export function youtubeId(input: string) {
  try {
    const url = new URL(/^https?:\/\//i.test(input) ? input : `https://${input}`)
    const host = url.hostname.replace(/^(www|m)\./, '')
    const id =
      host === 'youtu.be' ? url.pathname.slice(1)
      : host === 'youtube.com' ? url.searchParams.get('v') ?? url.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1]
      : null
    return id && /^[\w-]{11}$/.test(id) ? id : null
  } catch {
    return null
  }
}

export type Cue = { start?: number; end?: number; lines: string[] }
const TIME = String.raw`(?:(\d+):)?(\d{1,2}):(\d{2})(?:[.,](\d{1,3}))?`
const seconds = (m: RegExpMatchArray, i: number) => +(m[i] ?? 0) * 3600 + +m[i + 1] * 60 + +m[i + 2] + +`0.${m[i + 3] ?? 0}`

/** Reads SRT, VTT, a YouTube transcript ("0:05 你好"), or one untimed sentence per line. */
export function parseCues(text: string): Cue[] {
  const range = new RegExp(`^${TIME}\\s*-->\\s*${TIME}`)
  const stamp = new RegExp(`^\\[?${TIME}\\]?\\s*(.*)$`)
  const cues: Cue[] = []
  let timed = false
  let open = false // the current cue still accepts more lines
  for (const raw of text.replace(/^\uFEFF/, '').split(/\r?\n/)) {
    const line = raw.replace(/<[^<>]+>/g, '').trim()
    if (!line) {
      if (cues.at(-1)?.end !== undefined) open = false
      continue
    }
    const r = line.match(range)
    if (r) {
      cues.push({ start: seconds(r, 1), end: seconds(r, 5), lines: [] })
      timed = open = true
      continue
    }
    // Inside a cue with an end, "10:30 我们出发" is what is said, not another cue
    const s = open && cues.at(-1)?.end !== undefined ? null : line.match(stamp)
    if (s) {
      cues.push({ start: seconds(s, 1), lines: s[5] ? [s[5]] : [] })
      timed = open = true
      continue
    }
    if (timed && open) cues.at(-1)!.lines.push(line)
    else if (!timed) {
      // Untimed: a line without Chinese characters is the translation of the sentence right above it
      if (![...line].some(isHanzi) && cues.length) cues.at(-1)!.lines.push(line)
      else cues.push({ lines: [line] })
    }
  }
  return cues
}

/** One syllable for each Chinese character. The library is loaded only when needed. */
export async function pinyinOf(text: string): Promise<string[]> {
  const { pinyin } = await import('pinyin-pro')
  return pinyin([...text].filter(isHanzi).join(''), { type: 'array' })
}

/** Turns subtitles into practice sentences and adds pinyin. Drops cues without Chinese characters. */
export async function toSentences(text: string): Promise<Sentence[]> {
  const cues = parseCues(text)
  const sentences = await Promise.all(cues.map(async (c, i) => {
    const zh = c.lines.filter((l) => [...l].some(isHanzi)).join('')
    if (!zh) return []
    const start = c.start
    const end = start === undefined ? undefined : c.end ?? cues[i + 1]?.start ?? start + 5
    return [{
      hanzi: zh, pinyin: await pinyinOf(zh), vi: c.lines.filter((l) => ![...l].some(isHanzi)).join(' '),
      ...(start !== undefined && { start, end: Math.max(end!, start + 0.5) }),
    }]
  }))
  return sentences.flat()
}
