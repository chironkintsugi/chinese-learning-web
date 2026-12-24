import { useEffect, useRef, useState } from 'react'
import { Eye, Lightbulb, Volume2 } from 'lucide-react'
import { useSpeaker, type Gender } from '../speech'
import { intervalLabel, RATINGS, type Card, type Rating } from '../srs'
import type { Word } from '../vocab'
import { isAnswer } from '../words'
import SaveWord from './SaveWord'

export type CardMode = 'flashcard' | 'type' | 'listen' | 'reverse' | 'cloze'

type Props = { word: Word; mode: CardMode; card?: Card; onRate: (r: Rating) => void }

/** Example sentence, optionally hiding the current word (first occurrence only). */
function Example({ word, blank }: { word: Word; blank?: boolean }) {
  const at = word.example.indexOf(word.id)
  return (
    <span lang="zh-CN">
      {word.example.slice(0, at)}
      {blank ? <span className="blank" aria-label="chỗ trống" /> : <mark>{word.id}</mark>}
      {word.example.slice(at + word.id.length)}
    </span>
  )
}

export default function WordCard({ word, mode, card, onRate }: Props) {
  const typing = mode === 'type' || mode === 'cloze'
  const [shown, setShown] = useState(false)
  const [input, setInput] = useState('')
  const [hint, setHint] = useState(false)
  const [right, setRight] = useState<boolean | null>(null) // null: the user revealed the answer
  const { speak, speaking } = useSpeaker(() => {})
  const say = (g?: Gender) => speak(word.id, 0.8, g)
  const suggested: Rating = right ? (hint ? 2 : 3) : 1

  useEffect(() => {
    if (mode === 'listen') speak(word.id, 0.8)
  }, [mode, word.id, speak])

  const reveal = (ok: boolean | null = null) => {
    setRight(ok)
    setShown(true)
    say()
  }
  const check = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim()) reveal(isAnswer(input, word))
  }

  const keys = useRef((_: KeyboardEvent) => {})
  keys.current = (e) => {
    const el = e.target as HTMLElement
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || el.closest('input, dialog')) return
    if (shown && '1234'.includes(e.key)) return onRate(Number(e.key) as Rating)
    if (el.closest('button, a')) return // let the focused button handle it
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      if (!shown) reveal()
      else if (typing) onRate(suggested)
    }
  }
  useEffect(() => {
    const h = (e: KeyboardEvent) => keys.current(e)
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [])

  const voices = (label = '') => (
    <div className="voices">
      <button onClick={() => say('female')} aria-label="Nghe giọng nữ"><Volume2 size={16} /> {label}♀</button>
      <button onClick={() => say('male')} aria-label="Nghe giọng nam"><Volume2 size={16} /> {label}♂</button>
    </div>
  )

  return (
    <>
      <div className={`word-card ${typing && !shown ? 'short' : ''}`}>
        {shown ? (
          <div className="card-back">
            {typing && <p className={`verdict ${right ? 'good' : 'bad'}`} role="status">
              {right ? 'Chính xác!' : right === false ? <>Chưa đúng. Bạn gõ: <s>{input}</s></> : 'Đáp án'}
            </p>}
            <div className="card-word"><b lang="zh-CN">{word.id}</b><span>{word.pinyin}</span><SaveWord word={word} />{voices()}</div>
            <h3>Nghĩa</h3>
            <p className="card-meaning" translate="no">{word.vi}</p>
            {word.pos && <span className="pos">{word.pos}</span>}
            {word.example && <div className="card-example">
              <h3>Ví dụ</h3>
              <p><Example word={word} /></p>
              <small translate="no">{word.exampleVi}</small>
            </div>}
          </div>
        ) : mode === 'flashcard' ? (
          <div className="card-front">
            {word.emoji && <span className="picture" aria-hidden="true">{word.emoji}</span>}
            <b className="hanzi" lang="zh-CN">{word.id}</b>
            <span className="pinyin">{word.pinyin}</span>
            {voices()}
            {word.pos && <span className="pos">{word.pos}</span>}
            <button className="flip" onClick={() => reveal()}>Nhấn để xem nghĩa <kbd>Space</kbd></button>
          </div>
        ) : mode === 'listen' ? (
          <div className="card-front middle">
            <h3>Nghe và nhớ lại từ</h3>
            <button className={`big-sound ${speaking ? 'on' : ''}`} onClick={() => say()} aria-label="Phát lại"><Volume2 size={40} /></button>
            {voices('Phát lại ')}
            <button className="flip" onClick={() => reveal()}>Nhấn để lật thẻ <kbd>Space</kbd></button>
          </div>
        ) : mode === 'reverse' ? (
          <div className="card-back">
            <h3>Nghĩa</h3>
            <p className="card-meaning" translate="no">{word.vi}</p>
            {word.pos && <span className="pos">{word.pos}</span>}
            {word.example && <div className="card-example">
              <h3>Ví dụ</h3>
              <p><Example word={word} blank /></p>
              <small translate="no">{word.exampleVi}</small>
            </div>}
            <button className="flip" onClick={() => reveal()}>Nhấn để xem từ <kbd>Space</kbd></button>
          </div>
        ) : (
          <div className="card-front middle">
            <h3>{mode === 'type' ? 'Gõ pinyin cho:' : 'Điền từ còn thiếu'}</h3>
            {mode === 'type' ? <p className="ask" translate="no">{word.vi}</p> : (
              <><p className="ask sentence"><Example word={word} blank /></p><small translate="no">{word.exampleVi}</small></>
            )}
            {hint && <p className="hint">{mode === 'type' ? <>Chữ Hán: <span lang="zh-CN">{word.id}</span></> : <>{word.pos} <span translate="no">“{word.vi}”</span></>}</p>}
          </div>
        )}
      </div>

      {!shown && typing && (
        <form className="answer-form" onSubmit={check}>
          <input
            autoFocus value={input} onChange={(e) => setInput(e.target.value)} autoComplete="off" autoCapitalize="off" spellCheck={false}
            aria-label="Câu trả lời" placeholder={mode === 'type' ? 'Nhập pinyin (có hoặc không dấu)…' : 'Nhập chữ Hán hoặc pinyin…'}
          />
          <button type="button" className="btn outline tall" onClick={() => setHint(true)} disabled={hint}><Lightbulb size={16} /> Gợi ý</button>
          <button type="button" className="btn outline tall" onClick={() => reveal()}><Eye size={16} /> Hiện đáp án</button>
          <button className="btn white tall" disabled={!input.trim()}>Kiểm tra</button>
        </form>
      )}
      {!shown && !typing && <p className="flip-note">Lật thẻ để đánh giá</p>}
      {shown && (
        <div className="ratings" role="group" aria-label="Bạn nhớ từ này thế nào?">
          {RATINGS.map((r) => (
            <button key={r.value} className={`r-${r.tone} ${typing && r.value === suggested ? 'suggested' : ''}`} onClick={() => onRate(r.value)}>
              <b>{r.label} <small>({r.value})</small></b><small>{intervalLabel(card, r.value)}</small>
            </button>
          ))}
        </div>
      )}
    </>
  )
}
