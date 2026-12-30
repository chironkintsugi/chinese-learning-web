import type { Line } from './article-text'

/** What articles and lessons have in common while somebody works on them. */
export type AnyDraft = {
  /** The version it started from; 0: the server has never seen it. */
  version: number
  title: string
  lines: Line[]
}
export type Kept<D> = D & { at: number; id: string }

const isLine = (l: Partial<Line> | null) => typeof l?.hanzi === 'string' && typeof l.vi === 'string' && (l.pinyin === null || typeof l.pinyin === 'string')

/**
 * What was typed and not yet saved stays in the browser, so that a lost connection, a closed tab or an ended session
 * costs nothing. By account, because several people may use one browser.
 */
export function draftStore<D extends AnyDraft>(kind: 'article' | 'lesson', blank: D, fits: (l: D['lines'][number]) => boolean = () => true) {
  const prefix = (userId: string) => `clw:${kind}:${userId}:`
  /** A later version of the app may know more fields, so those that are missing are filled in. */
  const read = (userId: string, id: string): Kept<D> | null => {
    try {
      const saved = JSON.parse(localStorage.getItem(prefix(userId) + id) ?? 'null')
      if (typeof saved?.version !== 'number' || !Array.isArray(saved.lines) || !saved.lines.every((l: D['lines'][number]) => isLine(l) && fits(l))) return null
      return { ...blank, at: 0, ...saved, id }
    } catch {
      return null
    }
  }
  return {
    blank, read,
    /** false: the browser did not keep it. */
    keep(userId: string, id: string, draft: D, at = Date.now()) {
      try {
        localStorage.setItem(prefix(userId) + id, JSON.stringify({ ...draft, at }))
        return true
      } catch {
        return false
      }
    },
    drop(userId: string, id: string) {
      try { localStorage.removeItem(prefix(userId) + id) } catch {}
    },
    /** The one typed last comes first. */
    list(userId: string): Kept<D>[] {
      try {
        return Object.keys(localStorage).filter((k) => k.startsWith(prefix(userId)))
          .flatMap((k) => read(userId, k.slice(prefix(userId).length)) ?? []).sort((a, b) => b.at - a.at)
      } catch {
        return []
      }
    },
  }
}
export type DraftStore<D extends AnyDraft> = ReturnType<typeof draftStore<D>>
