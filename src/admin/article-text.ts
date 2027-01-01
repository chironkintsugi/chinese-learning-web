import { ArticleSentence, countHanzi, Syllable, type SaveArticle } from '@schinese/shared'
import { pinyinOf } from '../custom'
import { isHanzi } from '../speech'
import type { Sentence } from '../transcripts'
import { LEVEL_OF } from '../vocab'
import { toWords } from '../words'

/** A sentence while it is edited. pinyin is what stands in the field, with spaces; null: not made yet. */
export type Line = {
  hanzi: string; pinyin: string | null; vi: string; para?: true
  /** The translation is the one of the AI, and nobody has looked at it yet. */
  draft?: true
  /** While pinyin is null: what stood here before characters were typed, for mendPinyin(). */
  was?: { hanzi: string; pinyin: string }
}

export const hasHanzi = (s: string) => [...s].some(isHanzi)
/** A line of pinyin: Vietnamese has neither ā nor ǎ. */
export const isPinyin = (line: string) => !hasHanzi(line) && /\u0304|\u030c/.test(line.normalize('NFD'))

/** Without control characters and halves of characters, which the server refuses. */
export const clean = (s: string) => s.replace(/[\p{Cc}\p{Cs}\uFEFF]+/gu, ' ').trim()

/** Chinese characters and what stands between them. */
const WIDE = '[\\p{Script=Han}\\u3000-\\u303f\\uff00-\\uffef“”‘’…—]'
export const wideEnd = new RegExp(`${WIDE}$`, 'u')
export const wideStart = new RegExp(`^${WIDE}`, 'u')
const GAP = new RegExp(`(?<=${WIDE}) (?=${WIDE})`, 'gu')
/** One space between Chinese characters comes from the layout of a PDF or a web page; more of them are meant, as one. */
export const withoutGaps = (s: string) => s.replace(/[\u00ad\u200b-\u200f\u2060]/g, '').replace(/[\s\u3000]/g, ' ').replace(GAP, '').replace(/ {2,}/g, ' ').trim()

/** A line without Chinese characters, or a Vietnamese one that quotes some, such as "Chữ 好 nghĩa là tốt". */
export function isTranslation(line: string) {
  if (!hasHanzi(line)) return true
  const latin = line.match(/[\p{Script=Latin}\p{M}]+/gu) ?? []
  return /^\P{L}*\p{Script=Latin}/u.test(line) && /đ|\p{M}/iu.test(line.normalize('NFD')) && latin.length > countHanzi(line)
}

/** Where a sentence ends, with the quotation marks after it. */
const END = /[。！？!?]+([”’"'」』）)》】]*)/gu
export function splitChinese(line: string): string[] {
  const parts: string[] = []
  let from = 0
  for (const m of line.matchAll(END)) {
    const end = m.index + m[0].length
    // What follows a quotation belongs to it: “你好！”他说。
    if (m[1] && /^[^\s“‘「『（(《【]/u.test(line.slice(end, end + 2))) continue
    parts.push(line.slice(from, end))
    from = end
  }
  parts.push(line.slice(from))
  const out: string[] = []
  for (const part of parts.map((p) => p.trim()).filter(Boolean)) {
    // "OK！" alone is no sentence that could be practiced
    if (out.length && (!hasHanzi(part) || !hasHanzi(out.at(-1)!))) out[out.length - 1] += part
    else out.push(part)
  }
  return out
}

const SHORT = /(?:^|\s)(?:TP|TS|ThS|PGS|GS|BS|KS|LS|Mr|Mrs|Ms|Dr|St|v\.v)\.$/u
export function splitVietnamese(line: string): string[] {
  const out: string[] = []
  // Before a small letter it was only a pause: "Tôi... không biết."
  for (const part of line.split(/(?<=[.!?…。！？][”’"')»]{0,3})\s+(?=[^\p{Ll}])/u)) {
    if (out.length && SHORT.test(out.at(-1)!)) out[out.length - 1] += ` ${part}`
    else if (part) out.push(part)
  }
  return out
}

export type Parsed = {
  lines: Line[]
  /** Text that has no Chinese sentence above it, so that it cannot be a translation. */
  lost: string[]
  /** Paragraphs that stay whole, because their translation has another number of sentences. */
  whole: number
  /** Lines of pinyin, which are left out: it is made anew. */
  pinyin: number
}

/**
 * Splits a text into sentences. A Vietnamese line belongs to the Chinese line above it; as many Vietnamese lines as
 * Chinese ones before them belong to these one by one. Where a line and its translation have equally many sentences, both are split.
 * Pinyin that was corrected before is kept for sentences that stay the same.
 */
export function parseArticle(text: string, known: Map<string, string> = new Map()): Parsed {
  type Block = { zh: string; vi: string[]; gap: boolean }
  const blocks: Block[] = []
  const lost: string[] = []
  let run: Block[] = [] // Chinese lines since the last translation
  let under: string[] = [] // translations since the last Chinese line
  const settle = () => {
    if (under.length > 1 && under.length === run.length) run.forEach((b, i) => { b.vi = [under[i]] })
    else if (under.length) run.at(-1)!.vi = under
    if (under.length) run = []
    under = []
  }
  let pinyin = 0
  let gap = false
  let gaps = false
  for (const raw of text.split(/\r\n?|\n/)) {
    const line = clean(raw)
    if (!line) {
      gap = true
      continue
    }
    if (isPinyin(line)) {
      pinyin++
      continue
    }
    if (!isTranslation(line)) {
      settle()
      const block = { zh: line, vi: [], gap: gap && blocks.length > 0 }
      gaps ||= block.gap
      blocks.push(block)
      run.push(block)
    } else if (blocks.length) under.push(line)
    else lost.push(line)
    gap = false
  }
  settle()

  const parts = blocks.map((b) => ({ zh: splitChinese(b.zh), vi: b.vi.join(' '), gap: b.gap }))
  // Without empty lines each line is a paragraph, unless the text is written one sentence per line for its translations
  const perLine = !gaps && (parts.every((p) => !p.vi) || parts.some((p) => p.zh.length > 1))
  let whole = 0
  const lines = parts.flatMap(({ zh, vi, gap }, i): Line[] => {
    const para = (i > 0 && (gap || perLine)) || undefined
    const line = (hanzi: string, vi: string, first: boolean): Line => ({ hanzi, pinyin: known.get(hanzi) ?? null, vi, ...(first && para && { para }) })
    if (!vi) return zh.map((s, k) => line(s, '', !k))
    const split = splitVietnamese(vi)
    if (split.length === zh.length) return zh.map((s, k) => line(s, split[k], !k))
    if (zh.length > 1) whole++
    return [line(zh.join(''), vi, true)]
  })
  return { lines, lost, whole, pinyin }
}

/** The text of an article for the big field, so that parseArticle() finds the same sentences in it. */
export function writeArticle(lines: Line[]): string {
  const paragraphs: Line[][] = []
  for (const l of lines) {
    if (l.para || !paragraphs.length) paragraphs.push([l])
    else paragraphs.at(-1)!.push(l)
  }
  const translated = lines.some((l) => l.vi)
  return paragraphs.map((all) => {
    const joined = all.map((l) => l.hanzi).join('')
    const oneLine = !translated && splitChinese(joined).length === all.length && splitChinese(joined).every((s, i) => s === all[i].hanzi)
    return oneLine ? joined : all.map((l) => (l.vi ? `${l.hanzi}\n${l.vi}` : l.hanzi)).join('\n')
  }).join('\n\n')
}

const syllables = (pinyin: string | null) => pinyin?.trim().split(/\s+/).filter(Boolean) ?? []
/**
 * Pinyin after characters were changed: those before and behind the change keep theirs, the new ones take it from made.
 * Without made: null as soon as something new needs it.
 */
export function mendPinyin(was: { hanzi: string; pinyin: string }, hanzi: string, made: string[] | null): string | null {
  const [a, b] = [[...was.hanzi].filter(isHanzi), [...hanzi].filter(isHanzi)]
  const old = syllables(was.pinyin)
  if (old.length !== a.length) return made?.join(' ') ?? null
  const most = Math.min(a.length, b.length)
  let head = 0
  while (head < most && a[head] === b[head]) head++
  let tail = 0
  while (tail < most - head && a[a.length - 1 - tail] === b[b.length - 1 - tail]) tail++
  if (!made && head + tail < b.length) return null
  return [...old.slice(0, head), ...(made ?? []).slice(head, b.length - tail), ...old.slice(a.length - tail)].join(' ')
}

/** Fills in the pinyin that is missing; what people typed stays. */
export async function addPinyin(lines: Line[]): Promise<Line[]> {
  const made = await Promise.all(lines.map((l) => (l.pinyin === null ? pinyinOf(l.hanzi) : null)))
  return lines.map((l, i) => {
    if (!made[i]) return l
    const { was, ...line } = l
    return { ...line, pinyin: was ? mendPinyin(was, l.hanzi, made[i]) : made[i].join(' ') }
  })
}

/** One syllable for each Chinese character, and nothing but letters. */
export const pinyinFits = (l: Line) => {
  const all = syllables(l.pinyin)
  return all.length === countHanzi(l.hanzi) && all.every((s) => Syllable.safeParse(s).success)
}
export const toLine = ({ hanzi, pinyin, vi, para, draft }: ArticleSentence): Line => ({ hanzi, pinyin: pinyin.join(' '), vi, ...(para && { para }), ...(draft && { draft }) })
export const toSentence = ({ hanzi, pinyin, vi, para, draft }: Line): SaveArticle['sentences'][number] =>
  ({ hanzi, pinyin: syllables(pinyin), vi: clean(vi), ...(para && { para }), ...(draft && clean(vi) && { draft }) })

/** This part of all words has to be known. */
const ENOUGH = 0.8
/** The lowest level whose words, with those below it, cover enough of the text; share is what they cover. */
export function suggestLevel(sentences: Pick<Sentence, 'hanzi'>[]): { level: number; share: number } | null {
  const found = new Array<number>(8).fill(0)
  let all = 0
  for (const { hanzi } of sentences) {
    for (const { text, from } of toWords({ hanzi, pinyin: [], vi: '' })) {
      if (from < 0) continue
      all++
      // What the vocabulary does not list as a word, such as 牛肉面, is as hard as its hardest character
      const level = LEVEL_OF.get(text) ?? Math.max(...[...text].map((c) => LEVEL_OF.get(c) ?? 8))
      if (level < 8) found[level]++
    }
  }
  if (!all) return null
  let sum = 0
  for (let level = 1; level < 7; level++) {
    sum += found[level]
    if (sum / all >= ENOUGH) return { level, share: sum / all }
  }
  return { level: 7, share: (sum + found[7]) / all }
}

/** Characters that look like a title: no end of a sentence, and short. */
export const isTitle = (line: string) => hasHanzi(line) && !/[。！？!?；;，,]/.test(line.slice(0, -1)) && !/[。；;，,：:]$/.test(line) && countHanzi(line) <= 30

/** Takes the marks of Markdown away; what is written stays. The numbers keep a strange file from blocking the page. */
const plainMarkdown = (text: string) => text
  .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '').replace(/<!--[\s\S]{0,2000}?-->/g, '')
  .replace(/!\[[^\]\n]{0,300}\]\([^)\n]{0,1000}\)/g, '').replace(/\[([^\]\n]{0,300})\]\([^)\n]{0,1000}\)/g, '$1')
  .split(/\r\n?|\n/).map((line) => line
    .replace(/^\s*(?:```.*|~~~.*|(?:[-*_]\s*){3,}|=+)$/, '')
    .replace(/^\s*(?:>\s*)*(?:#{1,6}\s+|[-*+]\s+|\d{1,3}[.)]\s+)?/, '').replace(/\s#+\s*$/, '')
    .replace(/(\*\*|__|~~|`)(.{1,500}?)\1/g, '$2').replace(/(?<![a-z\d\\])([*_])(\S(?:.{0,200}?[^\s\\])?)\1(?![a-z\d])/gi, '$2')
    .replace(/\\([\\`*_{}[\]()#+\-.!>~|])/g, '$1'))
  .join('\n')

/** Title and text of a file. The title is a heading, or a first line that looks like one; it is then no longer part of the text. */
export function readArticle(name: string, content: string, startsWithHeading = false): { title: string; text: string } {
  const markdown = /\.(md|markdown)$/i.test(name)
  const lines = (markdown ? plainMarkdown(content) : content).split(/\r\n?|\n/)
  const first = lines.findIndex((l) => clean(l))
  const line = clean(lines[first] ?? '')
  const heading = startsWithHeading || markdown && /^(?:---\r?\n[\s\S]*?\r?\n---\r?\n)?\s*#\s/.test(content)
  if (first >= 0 && hasHanzi(line) && (heading || isTitle(line)) && lines.slice(first + 1).some(hasHanzi)) {
    return { title: line.slice(0, 200), text: lines.slice(first + 1).join('\n').trim() }
  }
  const stem = clean(name.replace(/\.[^.]*$/, ''))
  return { title: hasHanzi(stem) ? stem.slice(0, 200) : '', text: lines.join('\n').trim() }
}

/** The text of a file in UTF-8, UTF-16 with its mark, or GB18030, which includes GBK; null when it is no text. */
export function decode(bytes: Uint8Array): string | null {
  const [a, b] = bytes
  const tries = a === 0xff && b === 0xfe ? ['utf-16le'] : a === 0xfe && b === 0xff ? ['utf-16be'] : ['utf-8', 'gb18030']
  for (const encoding of tries) {
    try {
      const text = new TextDecoder(encoding, { fatal: true }).decode(bytes)
      return text.includes('\0') ? null : text
    } catch {
      // Not this one
    }
  }
  return null
}
