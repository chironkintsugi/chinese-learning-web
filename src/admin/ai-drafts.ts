import type { TranslateSentences } from '@schinese/shared'
import { clean, isPinyin, isTranslation, type Line } from './article-text'

/** One request asks for so many sentences, or characters, so that the first drafts come soon. */
const MOST_SENTENCES = 20
const MOST_CHARACTERS = 1500
/** So many sentences before them show what the text is about. */
const BEFORE = 2

export const isDraft = (l: Line) => !!l.draft
const isMissing = (l: Line) => !l.vi.trim()

/** The next sentences without a translation, from a place on; next is where the part after them begins. null: none is left. */
export function translationPart(lines: Line[], from: number): { sentences: TranslateSentences['sentences']; next: number } | null {
  const first = lines.findIndex((l, i) => i >= from && isMissing(l))
  if (first < 0) return null
  let next = first
  let asked = 0
  let characters = 0
  while (next < lines.length && asked < MOST_SENTENCES) {
    const { hanzi, vi } = lines[next]
    characters += hanzi.length + vi.length
    if (asked && characters > MOST_CHARACTERS) break
    if (isMissing(lines[next])) asked++
    next++
  }
  const start = Math.max(0, first - BEFORE)
  return { sentences: lines.slice(start, next).map((l, i) => ({ hanzi: l.hanzi, vi: clean(l.vi).slice(0, 5000), asked: start + i >= first && isMissing(l) })), next }
}

/** Puts the answers where a translation is still missing. Sentences may have moved, so their characters tell which is which. */
export function addDrafts(lines: Line[], asked: { hanzi: string }[], items: (string | null)[]): Line[] {
  const found = new Map<string, string[]>()
  items.forEach((vi, i) => {
    if (vi?.trim() && isTranslation(vi) && !isPinyin(vi)) found.set(asked[i].hanzi, [...found.get(asked[i].hanzi) ?? [], vi.trim()])
  })
  return lines.map((l) => {
    const vi = isMissing(l) && found.get(l.hanzi)?.shift()
    return vi ? { ...l, vi, draft: true } : l
  })
}

/** Takes these drafts out again, except those that somebody has looked at. */
export const withoutDrafts = (lines: Line[], added: Line[]): Line[] => {
  const all = new Set(added.map((l) => `${l.hanzi}\n${l.vi}`))
  return lines.map((l) => (l.draft && all.has(`${l.hanzi}\n${l.vi}`) ? { ...l, vi: '', draft: undefined } : l))
}

/**
 * Marks drafts again after the whole text was read anew, which knows nothing of them. A translation that was typed into
 * is that of a person; one whose sentence was joined, split or corrected is still a draft.
 */
export function keepDrafts(lines: Line[], before: Line[]): Line[] {
  if (!before.some(isDraft)) return lines
  const now = new Set(lines.map((l) => l.hanzi))
  const old = new Map<string, Line[]>()
  for (const l of before) old.set(l.hanzi, [...old.get(l.hanzi) ?? [], l])
  const gone = before.filter((l) => l.draft && !now.has(l.hanzi))
  return lines.map((l) => {
    const same = old.get(l.hanzi)
    const draft = !!l.vi && (same ? same.some((o) => o.draft && o.vi === l.vi) : gone.some((o) => l.vi.includes(o.vi) || o.vi.includes(l.vi)))
    return draft ? { ...l, draft } : l
  })
}
