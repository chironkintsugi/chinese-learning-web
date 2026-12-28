import type { ReactNode } from 'react'
import { Volume2 } from 'lucide-react'
import { Link } from 'react-router-dom'

type Props = {
  word: { id: string; pinyin: string; vi: string }
  speak: (text: string, rate: number) => void
  /** The word leads to the dictionary. */
  link?: boolean
  /** Keeps a long meaning on one line. */
  clip?: boolean
  /** What stands behind the meaning. */
  children?: ReactNode
}

/** One word in a .word-list. */
export default function WordRow({ word, speak, link, clip, children }: Props) {
  const hanzi = <b lang="zh-CN">{word.id}</b>
  return (
    <li>
      <button className="icon-btn" aria-label={`Nghe ${word.id}`} onClick={() => speak(word.id, 0.8)}><Volume2 size={16} /></button>
      {link ? <Link to={`/dictionary?q=${encodeURIComponent(word.id)}`}>{hanzi}</Link> : hanzi}
      <span className="muted">{word.pinyin}</span><span className={`grow ${clip ? 'clip' : ''}`} translate="no">{word.vi}</span>
      {children}
    </li>
  )
}
