import { HSK1, HSK2 } from './vocab-data'

/** id is the Chinese word itself, because progress is stored by id. */
export type Word = { id: string; pinyin: string; pos: string; vi: string; emoji: string; example: string; exampleVi: string }
export type Part = { n: number; words: Word[] }
export type Level = { level: number; slug: string; words: Word[]; parts: Part[]; planned: { sets: number; words: number } }

const POS: Record<string, string> = {
  d: 'Danh từ', v: 'Động từ', a: 'Tính từ', r: 'Đại từ', m: 'Số từ', q: 'Lượng từ',
  p: 'Giới từ', c: 'Liên từ', u: 'Trợ từ', f: 'Phó từ', e: 'Cụm từ',
}

const parse = (raw: string): Word[] =>
  raw.trim().split('\n').map((line) => {
    const [id, pinyin, pos, vi, emoji, example, exampleVi] = line.split('|')
    return { id, pinyin, pos: POS[pos], vi, emoji, example, exampleVi }
  })

/** Splits evenly into sets of about 21 words. */
function split(words: Word[]): Part[] {
  const n = Math.floor(words.length / 21)
  return Array.from({ length: n }, (_, i) => ({
    n: i + 1,
    words: words.slice(Math.floor((i * words.length) / n), Math.floor(((i + 1) * words.length) / n)),
  }))
}

// planned: word count in the 6-level HSK standard, shown for levels without data yet
export const LEVELS: Level[] = [
  { raw: HSK1, sets: 7, count: 150 },
  { raw: HSK2, sets: 7, count: 150 },
  { raw: '', sets: 14, count: 300 },
  { raw: '', sets: 28, count: 600 },
  { raw: '', sets: 61, count: 1300 },
  { raw: '', sets: 119, count: 2500 },
].map(({ raw, sets, count }, i) => {
  const words = raw ? parse(raw) : []
  return { level: i + 1, slug: `hsk-${i + 1}`, words, parts: split(words), planned: { sets, words: count } }
})

export const WORDS = new Map(LEVELS.flatMap((l) => l.words).map((w) => [w.id, w]))

/** Words in the HSK sets plus words saved by the user (the latter may lack examples). */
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
  if (!m[2]) return { key: level.slug, level, name: `HSK${level.level}`, words: level.words }
  const part = level.parts[+m[2] - 1]
  return part ? { key: key!, level, name: `HSK${level.level} · Phần ${part.n}`, words: part.words } : null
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
