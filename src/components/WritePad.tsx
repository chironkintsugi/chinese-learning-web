import { useState } from 'react'
import { hanziOf } from '../strokes'
import HanziPad from './HanziPad'

/** Order of the strokes and a sheet to try them, for each character of a word. Counts neither as practice nor for the review schedule. */
export default function WritePad({ word }: { word: string }) {
  const chars = [...new Set(hanziOf(word))]
  const [char, setChar] = useState(chars[0])
  const [done, setDone] = useState(false)
  if (!char) return null
  const pick = (c: string) => {
    setDone(false)
    setChar(c)
  }
  return (
    <div className="entry-write">
      {chars.length > 1 && <div className="pills" role="group" aria-label="Chọn chữ để viết">{chars.map((c) => <button key={c} lang="zh-CN" aria-pressed={c === char} onClick={() => pick(c)}>{c}</button>)}</div>}
      <HanziPad key={char} char={char} outline onDone={() => setDone(true)} />
      <p className="good" role="status">{done && 'Viết đúng rồi!'}</p>
    </div>
  )
}
