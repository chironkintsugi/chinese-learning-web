import type { Article, ArticleTopics, Rights } from '@schinese/shared'
import { clean, toLine, toSentence, type Line } from './article-text'

/** An article while somebody works on it. */
export type Draft = {
  /** The version it started from; 0: the server has never seen it. */
  version: number
  title: string
  lines: Line[]
  /** The big field as it was typed; null: writeArticle() makes it from the lines. */
  text: string | null
  /** null: left to the rules. The same for level. */
  topics: ArticleTopics | null
  level: number | null
  source: string
  sourceUrl: string
  rights: Rights | null
}
export const NEW: Draft = { version: 0, title: '', lines: [], text: null, topics: null, level: null, source: '', sourceUrl: '', rights: null }

export const draftOf = (a: Article): Draft => ({
  version: a.version, title: a.title, lines: a.sentences.map(toLine), text: null, topics: a.topicsBy === 'person' ? a.topics : null,
  level: a.levelBy === 'person' ? a.level : null, source: a.source, sourceUrl: a.sourceUrl, rights: a.rights,
})
const essence = ({ title, lines, topics, level, source, sourceUrl, rights }: Draft) =>
  JSON.stringify([clean(title), lines.map((l) => Object.values(toSentence(l))), topics && [topics.main, topics.more], level, clean(source), clean(sourceUrl), rights])
/** Whether the server would keep the same. */
export const sameDraft = (a: Draft, b: Draft) => essence(a) === essence(b)

/**
 * What was typed and not yet saved stays in the browser, so that a lost connection, a closed tab or an ended session
 * costs nothing. By account, because several people may use one browser.
 */
const prefix = (userId: string) => `clw:article:${userId}:`

/** false: the browser did not keep it. */
export function keepDraft(userId: string, id: string, draft: Draft, at = Date.now()) {
  try {
    localStorage.setItem(prefix(userId) + id, JSON.stringify({ ...draft, at }))
    return true
  } catch {
    return false
  }
}
export function dropDraft(userId: string, id: string) {
  try { localStorage.removeItem(prefix(userId) + id) } catch {}
}

const isLine = (l: Partial<Line> | null) => typeof l?.hanzi === 'string' && typeof l.vi === 'string' && (l.pinyin === null || typeof l.pinyin === 'string')
/** A later version of the app may know more fields, so those that are missing are filled in. */
export function readDraft(userId: string, id: string): (Draft & { at: number }) | null {
  try {
    const saved = JSON.parse(localStorage.getItem(prefix(userId) + id) ?? 'null')
    if (typeof saved?.version !== 'number' || !Array.isArray(saved.lines) || !saved.lines.every(isLine)) return null
    return { ...NEW, at: 0, ...saved }
  } catch {
    return null
  }
}
/** The one typed last comes first. */
export function listDrafts(userId: string): (Draft & { at: number; id: string })[] {
  try {
    return Object.keys(localStorage).filter((k) => k.startsWith(prefix(userId))).flatMap((k) => {
      const id = k.slice(prefix(userId).length)
      const draft = readDraft(userId, id)
      return draft ? [{ ...draft, id }] : []
    }).sort((a, b) => b.at - a.at)
  } catch {
    return []
  }
}
