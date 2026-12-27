import { hskLabel } from './scenarios'
import { FORMER, HSK1, HSK2, HSK3 } from './vocab-data'
import { INDEX } from './vocab-data-index'

/** id is the Chinese word itself, because progress is stored by id. */
export type Word = { id: string; pinyin: string; pos: string; vi: string; emoji: string; example: string; exampleVi: string }
/** Sets hold ids only: the words of the higher levels load later, see loadLevels(). */
export type Part = { n: number; topic: string; words: { id: string }[] }
export type Level = { level: number; slug: string; name: string; words: { id: string }[]; parts: Part[]; planned: number }

const POS: Record<string, string> = {
  d: 'Danh từ', v: 'Động từ', a: 'Tính từ', r: 'Đại từ', m: 'Số từ', q: 'Lượng từ',
  p: 'Giới từ', c: 'Liên từ', u: 'Trợ từ', f: 'Phó từ', e: 'Cụm từ', x: 'Phụ tố',
}

const parse = (raw: string): Word[] =>
  raw.trim().split('\n').filter((line) => !line.startsWith('# ')).map((line) => {
    const [id, pinyin, pos, vi, emoji, example, exampleVi] = line.split('|')
    return { id, pinyin, pos: POS[pos], vi, emoji, example, exampleVi }
  })

/** The words of a level by topic. A topic of more than 25 words becomes several sets. */
function split(raw: string, ids: (block: string) => string[] = (block) => parse(block).map((w) => w.id)): Part[] {
  const sets = raw.trim().split(/^# /m).slice(1).flatMap((block) => {
    const end = block.indexOf('\n')
    const topic = block.slice(0, end)
    const words = ids(block.slice(end)).map((id) => ({ id }))
    const n = Math.ceil(words.length / 25)
    return Array.from({ length: n }, (_, i) => ({ topic, words: words.slice(Math.floor((i * words.length) / n), Math.floor(((i + 1) * words.length) / n)) }))
  })
  return sets.map((set, i) => ({ n: i + 1, ...set }))
}

const inIndex = (block: string) => block.trim().split(' ')

// planned: entries in the HSK 3.0 syllabus, shown for levels without data yet. Levels 7 to 9 share one list.
export const LEVELS: Level[] = [
  { raw: HSK1, planned: 300 },
  { raw: HSK2, planned: 200 },
  { raw: HSK3, planned: 500 },
  { index: INDEX[4], planned: 1000 },
  { index: INDEX[5], planned: 1600 },
  { index: INDEX[6], planned: 1800 },
  { index: INDEX[7], planned: 5600 },
].map(({ raw, index, planned }, i) => {
  const parts = index ? split(index, inIndex) : split(raw!)
  return { level: i + 1, slug: `hsk-${i + 1}`, name: hskLabel(i + 1), words: parts.flatMap((p) => p.words), parts, planned }
})

/** The level that teaches a word. Known for every word from the start. */
export const LEVEL_OF = new Map(LEVELS.flatMap((l) => l.words.map((w) => [w.id, l.level] as const)))

/** Words with their meaning and example: those of levels 1 to 3 and FORMER, and of each level loaded since. */
export const WORDS = new Map([FORMER, HSK1, HSK2, HSK3].flatMap(parse).map((w) => [w.id, w]))

// Written out, so that Vite finds the files
const FILES: Record<number, URL> = {
  4: new URL('./vocab/hsk-4.txt', import.meta.url),
  5: new URL('./vocab/hsk-5.txt', import.meta.url),
  6: new URL('./vocab/hsk-6.txt', import.meta.url),
  7: new URL('./vocab/hsk-7.txt', import.meta.url),
}
const loaded = new Set([1, 2, 3])
const loading = new Map<number, Promise<void>>()

/** Adds the words of a level from the text of its file. */
export function addLevel(level: number, raw: string) {
  const words = new Map(parse(raw).map((w) => [w.id, w]))
  // A server may answer with a page instead of the file
  if (!LEVELS[level - 1].words.every((w) => words.get(w.id)?.vi)) throw new Error(`Incomplete words of level ${level}`)
  words.forEach((w, id) => WORDS.set(id, w))
  loaded.add(level)
}

function loadLevel(level: number): Promise<void> {
  if (loaded.has(level)) return Promise.resolve()
  let p = loading.get(level)
  if (!p) {
    p = fetch(FILES[level]).then(async (r) => {
      if (!r.ok) throw new Error(String(r.status))
      addLevel(level, await r.text())
    }).finally(() => loading.delete(level)) // a failure can be tried again
    loading.set(level, p)
  }
  return p
}
export const loadLevels = async (levels = LEVELS.map((l) => l.level)) => void await Promise.all(levels.map(loadLevel))

/** The levels that must be loaded before WORDS has all of these words. */
export const missingLevels = (words: { id: string }[]) => [...new Set(words.map((w) => LEVEL_OF.get(w.id)))].filter((l) => l !== undefined && !loaded.has(l)) as number[]

/** After its level has loaded. */
export const wordsOf = (words: { id: string }[]) => words.map((w) => WORDS.get(w.id)!)

type Lists = { words: { id: string; pinyin: string; vi: string }[] }[]

/** Learned words that can still be reviewed: those of a level, of FORMER or of a list. Needs no loading. */
export function learnedIds(cards: Record<string, unknown>, lists: Lists): string[] {
  const own = new Set(lists.flatMap((l) => l.words.map((w) => w.id)))
  return Object.keys(cards).filter((id) => LEVEL_OF.has(id) || WORDS.has(id) || own.has(id))
}

/** The words loaded so far plus words saved by the user (the latter may lack examples). */
export function allWords(lists: Lists): Map<string, Word> {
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
