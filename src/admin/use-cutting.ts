import { useLayoutEffect, useRef, useState } from 'react'
import { joinNext, moveTime, setTime, splitAt, STEP } from './cutting'
import type { LessonLine } from './lesson-text'
import type { Preview } from './use-preview'

type Content = { lines: LessonLine[]; text: string | null }
/** The sentences as they were, and the one that was changed then. */
type Moment = Content & { at: number }
const MOST = 200
/** Typing in one field, or holding a key, is one step until there is a pause of this length. */
const PAUSE = 1000

type Props = Content & {
  apply: (next: Content) => void
  preview: Preview
  /** Learners have scores for these sentences: none may be added or removed. */
  fixed: boolean
  /** The sentences are on the screen and may be changed. */
  active: boolean
  shown: number
  onShow: (i: number) => void
}
/** Works on the sentences one by one: which one is chosen, its times, joining and splitting, the way back, and the keys for all of it. */
export function useCutting({ lines, text, apply, preview, fixed, active, shown, onShow }: Props) {
  const [chosen, choose] = useState(0)
  const at = Math.max(0, Math.min(chosen, lines.length - 1))
  const [past, setPast] = useState<Moment[]>([])
  const [future, setFuture] = useState<Moment[]>([])
  const [problem, setProblem] = useState('')
  const last = useRef({ key: '', time: 0 })
  const list = useRef<HTMLOListElement>(null)

  /** Where the cursor goes when the new list is on the screen. */
  const target = useRef<{ i: number; field: string | null; caret?: number } | null>(null)
  useLayoutEffect(() => {
    const to = target.current
    const row = to && list.current?.children[to.i]
    if (!row) return
    target.current = null
    const field = to.field && (row.querySelector<HTMLTextAreaElement | HTMLInputElement>(`[data-field="${to.field}"]`) ?? row.querySelector<HTMLTextAreaElement>('[data-field="hanzi"]'))
    if (field) field.focus({ preventScroll: true })
    if (field && to.caret !== undefined) field.setSelectionRange(to.caret, to.caret)
    row.scrollIntoView({ block: 'nearest' })
  })
  /** To the same field as before; whoever pressed a button stays on it. */
  const go = (i: number, field = (document.activeElement as HTMLElement | null)?.dataset.field ?? null, caret?: number) => {
    target.current = { i, field, caret }
    choose(i)
    if (i >= shown) onShow(i)
  }

  /** Notes what is about to change. The same key again within a moment belongs to the same step. */
  const remember = (key = '', i = at) => {
    const time = Date.now()
    const same = key && key === last.current.key && time - last.current.time < PAUSE
    last.current = { key, time }
    setProblem('')
    if (same) return
    setPast((all) => [...all, { lines, text, at: i }].slice(-MOST))
    setFuture([])
  }
  const change = (next: LessonLine[] | null, key?: string) => {
    if (!next) return false
    remember(key)
    apply({ lines: next, text: null })
    return true
  }
  const edit = (i: number, line: LessonLine, field: string) => {
    remember(`${field} ${i}`, i)
    apply({ lines: lines.map((l, k) => (k === i ? line : l)), text: null })
  }

  const back = (from: Moment[], setFrom: typeof setPast, setTo: typeof setPast) => {
    const to = from.at(-1)
    if (!to) return
    last.current = { key: '', time: 0 }
    setProblem('')
    setFrom(from.slice(0, -1))
    setTo((all) => [...all, { lines, text, at: to.at }])
    apply({ lines: to.lines, text: to.text })
    go(Math.max(0, Math.min(to.at, to.lines.length - 1)))
  }
  const undo = () => back(past, setPast, setFuture)
  const redo = () => back(future, setFuture, setPast)
  const forget = () => {
    setPast([])
    setFuture([])
    setProblem('')
  }

  const here = (which: 'start' | 'end') => {
    const now = preview.now()
    if (now !== null && lines[at]) change(setTime(lines, at, which, now))
  }
  const move = (which: 'start' | 'end', by: 1 | -1) => { if (lines[at]) change(moveTime(lines, at, which, by * STEP), `${which} ${at}`) }
  const join = () => {
    const joined = fixed ? null : joinNext(lines, at)
    if (joined && change(joined.lines)) go(at, 'hanzi', joined.at)
  }
  /** At the cursor in the characters, which stays there while a button is pressed. */
  const split = () => {
    if (fixed || !lines[at]) return
    const field = list.current?.children[at]?.querySelector<HTMLTextAreaElement>('[data-field="hanzi"]')
    if (change(splitAt(lines, at, field?.selectionStart ?? 0))) go(at + 1, 'hanzi', 0)
    else setProblem('Hãy đặt con trỏ giữa hai chữ Hán của câu rồi tách.')
  }
  const remove = (i: number) => {
    if (fixed) return
    remember('', i)
    apply({ lines: lines.filter((_, k) => k !== i), text: null })
    if (lines.length > 1) go(Math.max(0, i - 1), 'hanzi', i ? lines[i - 1].hanzi.length : 0)
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!active || e.nativeEvent.isComposing) return
    const { field } = (e.target as HTMLElement).dataset
    const once = (run: () => void) => { if (!e.repeat) run() }
    if ((e.ctrlKey || e.metaKey) && !e.altKey) {
      // Elsewhere, such as in the title, the browser takes back what was typed
      if (!(e.target as HTMLElement).closest('.staff-sentences, .staff-tools')) return
      const key = e.key.toLowerCase()
      if (key === 'z') (e.shiftKey ? redo : undo)()
      else if (key === 'y') redo()
      else return
    } else if (e.altKey && !e.ctrlKey && !e.metaKey) {
      if (e.code === 'KeyL') once(() => preview.play(at))
      else if (e.code === 'KeyK') once(() => preview.toggle(at))
      else if (e.code === 'KeyJ') once(join)
      else if (e.code === 'BracketLeft') once(() => here('start'))
      else if (e.code === 'BracketRight') once(() => here('end'))
      else if (e.code === 'Comma') move(e.shiftKey ? 'end' : 'start', -1)
      else if (e.code === 'Period') move(e.shiftKey ? 'end' : 'start', 1)
      else if (e.code === 'ArrowUp') { if (at > 0) go(at - 1) }
      else if (e.code === 'ArrowDown') { if (at < lines.length - 1) go(at + 1) }
      else return
    } else if (field === 'hanzi' && e.key === 'Enter') once(split)
    else if (field === 'hanzi' && e.key === 'Backspace' && !lines[at]?.hanzi) once(() => remove(at))
    else return
    e.preventDefault()
  }

  return { at, choose, list, edit, remember, forget, undo, redo, canUndo: past.length > 0, canRedo: future.length > 0, here, move, join, split, remove, onKeyDown, problem }
}
export type Cutting = ReturnType<typeof useCutting>
