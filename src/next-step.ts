import { LESSONS, type Lesson } from './lessons'
import { isDue, progressOf } from './srs'
import { isPassed, type Mode, type State } from './store'
import { TRANSCRIPTS } from './transcripts'
import { allWords, findSet, LEVELS } from './vocab'

export type Step =
  | { kind: 'review'; due: number }
  | { kind: 'lesson'; mode: Mode; lesson: Lesson; done: number; total: number }
  | { kind: 'set'; key: string; name: string; topic: string; done: number; total: number }
  | { kind: 'talk' }

/** What to learn next: words that are due, else a lesson that was begun, else the first set with new words, else a new lesson. */
export function nextStep({ cards, lists, dictation, shadowing }: Pick<State, 'cards' | 'lists' | 'dictation' | 'shadowing'>, now = Date.now()): Step {
  const due = [...allWords(lists).keys()].filter((id) => isDue(cards[id], now)).length
  if (due) return { kind: 'review', due }

  const scores = { dictation, shadowing }
  const lessons = (['dictation', 'shadowing'] as const).flatMap((mode) => LESSONS.filter((l) => TRANSCRIPTS[l.id]?.length).map((lesson) => {
    const sentences = TRANSCRIPTS[lesson.id]
    const own = scores[mode][lesson.id]
    return { kind: 'lesson' as const, mode, lesson, begun: !!own, done: sentences.filter((_, i) => isPassed(own?.[i])).length, total: sentences.length }
  })).filter((l) => l.done < l.total)
  // When a lesson was practiced is not saved, so the one closest to its end stands for the latest
  const [begun] = lessons.filter((l) => l.begun).sort((a, b) => b.done / b.total - a.done / a.total)
  if (begun) return step(begun)

  for (const level of LEVELS) for (const part of level.parts) {
    const { fresh, learned } = progressOf(part.words, cards)
    const key = `${level.slug}-${part.n}`
    if (fresh) return { kind: 'set', key, name: findSet(key)!.name, topic: part.topic, done: learned, total: part.words.length }
  }
  return lessons[0] ? step(lessons[0]) : { kind: 'talk' }
}

const step = ({ kind, mode, lesson, done, total }: Extract<Step, { kind: 'lesson' }>): Step => ({ kind, mode, lesson, done, total })
