import { useEffect, useRef, useState } from 'react'
import { Eye } from 'lucide-react'
import type { Rating } from '../srs'
import { hanziOf, writingRating, type Written } from '../strokes'
import HanziPad from './HanziPad'
import Toggle from './Toggle'

/** Time to look at a finished character. */
const PAUSE = 700

type Props = {
  word: string
  /** Learned before, so it is written from memory. */
  known: boolean
  /** With the suggested rating. */
  onDone: (r: Rating) => void
  onGiveUp: () => void
}

/** Writes a word, one character after the other. */
export default function WriteWord({ word, known, onDone, onGiveUp }: Props) {
  const chars = hanziOf(word)
  const [at, setAt] = useState(0)
  const [outline, setOutline] = useState(!known)
  const traced = useRef(false) // the outline of a known word was shown
  const written = useRef<Written[]>([])
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  const next = () => {
    if (at + 1 < chars.length) return setAt(at + 1)
    if (written.current.length) onDone(writingRating(written.current))
    else onGiveUp()
  }
  const done = (w: Written) => {
    clearTimeout(timer.current)
    written.current[at] = { ...w, helped: known && (w.helped || traced.current) }
    timer.current = window.setTimeout(next, PAUSE)
  }
  const show = (on: boolean) => {
    if (on) traced.current = true
    setOutline(on)
  }

  return (
    <>
      {chars.length > 1 && (
        <ol className="write-slots" aria-label="Các chữ của từ">
          {chars.map((c, i) => <li key={i} lang="zh-CN" aria-current={i === at || undefined}>{i < at ? c : ''}</li>)}
        </ol>
      )}
      <HanziPad key={at} char={chars[at]} outline={outline} onDone={done} onSkip={next} />
      <div className="row pad-actions">
        <Toggle label="Hiện chữ mờ" checked={outline} onChange={show} />
        <button className="btn outline" onClick={onGiveUp}><Eye size={14} /> Hiện đáp án</button>
      </div>
    </>
  )
}
