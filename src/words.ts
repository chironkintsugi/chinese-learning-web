import { isHanzi } from './speech'
import type { Sentence } from './transcripts'

/** Một từ (from = vị trí chữ Hán đầu tiên trong câu) hoặc một dấu câu (from = -1). */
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
/** Thanh 1–4, hoặc 5 nếu là thanh nhẹ. */
export const toneOf = (syllable: string) => {
  const marks = syllable.normalize('NFD')
  return TONES.findIndex((t) => marks.includes(t)) + 1 || 5
}

/** Bỏ dấu, ü thành v. Chịu được bộ gõ tiếng Việt: "w" bị đổi thành "ư", "dd" thành "đ". */
export const plain = (s: string) =>
  s.toLowerCase().normalize('NFD')
    .replace(/u\u0308/g, 'v').replace(/u\u031b/g, 'w').replace(/đ/g, 'dd')
    .replace(/[\u0300-\u036f]/g, '')

// Đọc giống hệt nhau nên khi nghe chép không thể phân biệt.
const HE: Record<string, string> = { 她: '他', 它: '他' }
const same = (a: string, b: string) => (HE[a] ?? a) === (HE[b] ?? b)

/** Phần gõ không khớp, đặt trước chữ thứ `at`. pending: có thể đúng, đang gõ dở. */
export type Extra = { text: string; at: number; pending: boolean }

/**
 * So phần đã gõ với câu mẫu. Chấp nhận Hán tự, pinyin có hoặc không dấu ("nǐ hǎo", "nihao", "ni3hao3").
 * Có thể bỏ qua chữ chưa nghe ra. Mọi thứ đã gõ đều được trả về: khớp (hit) hoặc không (extras).
 */
export function matchInput(input: string, sentence: Sentence) {
  const target = [...sentence.hanzi].filter(isHanzi)
  const syllables = sentence.pinyin.map(plain)
  // Mỗi chữ Hán hoặc mỗi cụm chữ cái liền nhau là một phần
  const runs = plain(input).replace(/['’0-5]/g, '').match(/\p{Script=Han}|[a-z]+/gu) ?? []

  /** Độ dài khớp với chữ thứ j tính từ vị trí p của cụm, 0 nếu không khớp. */
  const take = (run: string, p: number, j: number): number => {
    if (isHanzi(run)) return same(run, target[j]) ? run.length : 0
    const s = syllables[j]
    if (!run.startsWith(s, p)) return 0
    const rest = run.slice(p + s.length)
    const next = syllables[j + 1]
    // "xiang" không được tính là "xi" + "ang"; phần sau phải là âm tiết mới (n, g, r có thể là đuôi âm tiết)
    const ok = !rest || /^[bpmfdtlkhjqxzcsyw]/.test(rest) || (next && (next.startsWith(rest) || take(run, p + s.length, j + 1) > 0))
    return ok ? s.length : 0
  }

  // Số chữ khớp nhiều nhất từ cụm r, vị trí p, chữ thứ j trở đi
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
  const open = /[^\s\p{P}]$/u.test(input) // chưa gõ dấu cách sau cụm cuối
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

/** Trả lời đúng một từ: gõ Hán tự hoặc pinyin, có hoặc không dấu, có hoặc không cách. */
export function isAnswer(input: string, word: { id: string; pinyin: string }) {
  const typed = letters(input)
  const accepted = [word.id, letters(word.pinyin)]
  if (word.id === '谁') accepted.push('shui') // hai cách đọc đều chuẩn
  return accepted.includes(typed)
}
