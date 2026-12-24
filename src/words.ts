import { isHanzi } from './speech'
import type { Sentence } from './transcripts'

/** A word (from = index of its first Chinese character in the sentence) or a punctuation mark (from = -1). */
export type Word = { text: string; from: number; pinyin: string[] }

const segmenter = 'Segmenter' in Intl ? new Intl.Segmenter('zh', { granularity: 'word' }) : null

export function toWords(s: Sentence): Word[] {
  let k = 0
  const parts = segmenter ? Array.from(segmenter.segment(s.hanzi), (x) => x.segment) : [...s.hanzi]
  return parts.flatMap((text) => {
    if (![...text].every(isHanzi)) return [{ text, from: -1, pinyin: [] }]
    const from = k
    k += [...text].length
    return [{ text, from, pinyin: s.pinyin.slice(from, k) }]
  })
}

const TONES = ['\u0304', '\u0301', '\u030c', '\u0300']
/** Tone 1–4, or 5 for the neutral tone. */
export const toneOf = (syllable: string) => {
  const marks = syllable.normalize('NFD')
  return TONES.findIndex((t) => marks.includes(t)) + 1 || 5
}

/** Strips diacritics, ü becomes v. Tolerates Vietnamese input methods: "w" turned into "ư", "dd" into "đ". */
export const plain = (s: string) =>
  s.toLowerCase().normalize('NFD')
    .replace(/u\u0308/g, 'v').replace(/u\u031b/g, 'w').replace(/đ/g, 'dd')
    .replace(/[\u0300-\u036f]/g, '')

// Pronounced identically, so they cannot be told apart in dictation.
const HE: Record<string, string> = { 她: '他', 它: '他' }
const same = (a: string, b: string) => (HE[a] ?? a) === (HE[b] ?? b)

/** Typed text that does not match, placed before character number `at`. pending: may be right, still being typed. */
export type Extra = { text: string; at: number; pending: boolean }

/**
 * Compares what was typed with the model sentence. Accepts characters and pinyin with or without tones ("nǐ hǎo", "nihao", "ni3hao3").
 * Characters you could not hear may be skipped. Everything typed is returned: matched (hit) or not (extras).
 */
export function matchInput(input: string, sentence: Sentence) {
  const target = [...sentence.hanzi].filter(isHanzi)
  const syllables = sentence.pinyin.map(plain)
  // Each Chinese character or run of consecutive letters is one part
  const runs = plain(input).replace(/['’0-5]/g, '').match(/\p{Script=Han}|[a-z]+/gu) ?? []

  /** Length matched against character j starting at position p of the run, 0 if none. */
  const take = (run: string, p: number, j: number): number => {
    if (isHanzi(run)) return same(run, target[j]) ? run.length : 0
    const s = syllables[j]
    if (!run.startsWith(s, p)) return 0
    const rest = run.slice(p + s.length)
    const next = syllables[j + 1]
    // "xiang" must not count as "xi" + "ang"; what follows has to be a new syllable (n, g, r can end a syllable)
    const ok = !rest || /^[bpmfdtlkhjqxzcsyw]/.test(rest) || (next && (next.startsWith(rest) || take(run, p + s.length, j + 1) > 0))
    return ok ? s.length : 0
  }

  // Most characters matched from run r, position p, character j onward
  const memo = new Map<string, number>()
  const best = (r: number, p: number, j: number): number => {
    if (r >= runs.length || j >= target.length) return 0
    if (p >= runs[r].length) return best(r + 1, 0, j)
    const key = `${r},${p},${j}`
    const known = memo.get(key)
    if (known !== undefined) return known
    const n = take(runs[r], p, j)
    const value = Math.max(n ? 1 + best(r, p + n, j + 1) : 0, best(r + 1, 0, j), best(r, p, j + 1))
    memo.set(key, value)
    return value
  }

  const hit = target.map(() => false)
  const extras: Extra[] = []
  const open = /[^\s\p{P}]$/u.test(input) // no space typed after the last run yet
  let r = 0
  let p = 0
  let j = 0
  while (r < runs.length) {
    if (p >= runs[r].length) {
      r++
      p = 0
      continue
    }
    const now = best(r, p, j)
    const n = j < target.length ? take(runs[r], p, j) : 0
    if (n && now === 1 + best(r, p + n, j + 1)) {
      hit[j++] = true
      p += n
    } else if (now === best(r + 1, 0, j)) {
      const text = runs[r].slice(p)
      const pending = open && r === runs.length - 1 && syllables.slice(j).some((s) => s.startsWith(text))
      extras.push({ text, at: j, pending })
      r++
      p = 0
    } else j++
  }
  return { hit, extras }
}

const letters = (s: string) => plain(s).replace(/[^a-z\p{Script=Han}]/gu, '')

/** Checks the answer for a single word: characters or pinyin, with or without tones or spaces. */
export function isAnswer(input: string, word: { id: string; pinyin: string }) {
  const typed = letters(input)
  const accepted = [word.id, letters(word.pinyin)]
  if (word.id === '谁') accepted.push('shui') // both pronunciations are standard
  return accepted.includes(typed)
}
