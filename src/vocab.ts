import { hskLabel } from './scenarios'
import { FORMER, HSK1, HSK2, HSK3, HSK4, HSK5, HSK6, HSK7 } from './vocab-data'

/** id is the Chinese word itself, because progress is stored by id. */
export type Word = { id: string; pinyin: string; pos: string; vi: string; emoji: string; example: string; exampleVi: string }
export type Part = { n: number; topic: string; words: Word[] }
export type Level = { level: number; slug: string; name: string; words: Word[]; parts: Part[]; planned: number }

const POS: Record<string, string> = {
  d: 'Danh từ', v: 'Động từ', a: 'Tính từ', r: 'Đại từ', m: 'Số từ', q: 'Lượng từ',
  p: 'Giới từ', c: 'Liên từ', u: 'Trợ từ', f: 'Phó từ', e: 'Cụm từ', x: 'Phụ tố',
}

const parse = (raw: string): Word[] =>
  raw.trim().split('\n').map((line) => {
    const [id, pinyin, pos, vi, emoji, example, exampleVi] = line.split('|')
    return { id, pinyin, pos: POS[pos], vi, emoji, example, exampleVi }
  })

/** The words of a level by topic. A topic of more than 25 words becomes several sets. */
function split(raw: string): Part[] {
  const sets = raw.trim().split(/^# /m).slice(1).flatMap((block) => {
    const end = block.indexOf('\n')
    const topic = block.slice(0, end)
    const words = parse(block.slice(end))
    const n = Math.ceil(words.length / 25)
    return Array.from({ length: n }, (_, i) => ({ topic, words: words.slice(Math.floor((i * words.length) / n), Math.floor(((i + 1) * words.length) / n)) }))
  })
  return sets.map((set, i) => ({ n: i + 1, ...set }))
}

// planned: entries in the HSK 3.0 syllabus, shown for levels without data yet. Levels 7 to 9 share one list.
export const LEVELS: Level[] = [
  { raw: HSK1, planned: 300 },
  { raw: HSK2, planned: 200 },
  { raw: HSK3, planned: 500 },
  { raw: HSK4, planned: 1000 },
  { raw: HSK5, planned: 1600 },
  { raw: HSK6, planned: 1800 },
  { raw: HSK7, planned: 5600 },
].map(({ raw, planned }, i) => {
  const parts = split(raw)
  return { level: i + 1, slug: `hsk-${i + 1}`, name: hskLabel(i + 1), words: parts.flatMap((p) => p.words), parts, planned }
})

/** Every word that can be learned or reviewed. */
export const WORDS = new Map([...parse(FORMER), ...LEVELS.flatMap((l) => l.words)].map((w) => [w.id, w]))

/** The words above plus words saved by the user (the latter may lack examples). */
export function allWords(lists: { words: { id: string; pinyin: string; vi: string }[] }[]): Map<string, Word> {
  const all = new Map(WORDS)
  for (const w of lists.flatMap((l) => l.words)) if (!all.has(w.id)) all.set(w.id, { ...w, pos: '', emoji: '', example: '', exampleVi: '' })
  return all
}

/** "hsk-1" is the whole level, "hsk-1-3" is set number 3. */
export function findSet(key: string | null | undefined) {
  const m = key?.match(/^(hsk-\d)(?:-(\d+))?$/)
  const level = m && LEVELS.find((l) => l.slug === m[1] && l.words.length)
  if (!level) return null
  if (!m[2]) return { key: level.slug, level, name: level.name, topic: '', words: level.words }
  const part = level.parts[+m[2] - 1]
  return part ? { key: key!, level, name: `${level.name} · Phần ${part.n}`, topic: part.topic, words: part.words } : null
}

export function shuffle<T>(list: T[]): T[] {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Wrong options: different word and meaning; taken from the same set first, then the whole level. */
export function distractors(word: Word, pool: Word[], n: number): Word[] {
  const other = (w: Word) => w.id !== word.id && w.vi !== word.vi
  const near = shuffle(pool.filter(other))
  const far = near.length < n ? shuffle([...WORDS.values()].filter((w) => other(w) && !near.includes(w))) : []
  return [...near, ...far].slice(0, n)
}
