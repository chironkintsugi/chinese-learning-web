import type { CharacterJson } from 'hanzi-writer'
import type { Rating } from './srs'
import { isHanzi } from './speech'

/** The characters of a word that can be written. */
export const hanziOf = (text: string) => [...text].filter(isHanzi)

type Strokes = Pick<CharacterJson, 'strokes' | 'medians'>
/** Files asked for so far. */
const files = new Map<number, Promise<Record<string, Strokes>>>()

/** Shapes and order of the strokes; null: there are none for this character. Rejects when they cannot be reached. */
export async function loadStrokes(char: string): Promise<Strokes | null> {
  const group = char.codePointAt(0)! >> 5 // as in vite.config.ts
  let file = files.get(group)
  if (!file) {
    file = fetch(`/strokes/${group.toString(16)}.json`).then((r) => {
      // Servers of single-page apps answer with the start page instead of 404
      if (r.status === 404 || (r.ok && !r.headers.get('Content-Type')?.includes('json'))) return {}
      if (!r.ok) throw new Error(String(r.status))
      return r.json()
    })
    file.catch(() => files.delete(group)) // a failure can be tried again
    files.set(group, file)
  }
  return (await file)[char] ?? null
}

/** One character that was written. helped: the learner looked at it on the way. */
export type Written = { mistakes: number; strokes: number; helped: boolean }

/** Suggested rating of a word. A slip in every fourth stroke is still good. */
export function writingRating(all: Written[]): Rating {
  const sum = (f: (w: Written) => number) => all.reduce((n, w) => n + f(w), 0)
  return !all.some((w) => w.helped) && sum((w) => w.mistakes) <= Math.max(1, sum((w) => w.strokes) / 4) ? 3 : 2
}
