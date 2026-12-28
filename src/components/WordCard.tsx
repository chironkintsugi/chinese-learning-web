import { useEffect, useRef, useState } from 'react'
import { Eye, Volume2 } from 'lucide-react'
import { useMaleVoice, useSpeaker, type Gender } from '../speech'
import { intervalLabel, isEarly, RATINGS, type Card, type Rating } from '../srs'
import type { Word } from '../vocab'
import { isAnswer } from '../words'
import SaveWord from './SaveWord'
import WriteWord from './WriteWord'

export type CardMode = 'flashcard' | 'type' | 'listen' | 'reverse' | 'cloze' | 'write'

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
  const writing = mode === 'write'
  const asking = typing || writing // the question stays, and the answer opens below it
  const [shown, setShown] = useState(false) // the answer has been seen, so the word can be rated
  const [flipped, setFlipped] = useState(false) // which side is up
  const [input, setInput] = useState('')
  const [right, setRight] = useState<boolean | null>(null) // null: the user revealed the answer
  const { speak, speaking, loading } = useSpeaker(() => {})
  const hasMale = useMaleVoice()
  const say = (g?: Gender) => speak(word.id, 0.8, g)
  const [written, setWritten] = useState<Rating>() // how well the characters were written
  const suggested: Rating = written ?? (right ? 3 : 1)

  useEffect(() => {
    if (mode === 'listen') speak(word.id, 0.8)
  }, [mode, word.id, speak])

  const reveal = (ok: boolean | null = null) => {
    setRight(ok)
    setShown(true)
    setFlipped(true)
    say()
  }
  const flip = () => (shown ? setFlipped(!flipped) : reveal())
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
      if (shown && asking) onRate(suggested)
      else if (!writing) flip()
    }
  }
  useEffect(() => {
    const h = (e: KeyboardEvent) => keys.current(e)
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [])

  const finishWriting = (r: Rating) => {
    setWritten(r)
    reveal(true)
  }

  const voices = (label = '') => hasMale ? (
    <div className="voices" aria-busy={loading}>
      <button onClick={() => say('female')} aria-label="Nghe giọng nữ"><Volume2 size={16} /> {label}♀</button>
      <button onClick={() => say('male')} aria-label="Nghe giọng nam"><Volume2 size={16} /> {label}♂</button>
    </div>
  ) : !label && (
    <div className="voices" aria-busy={loading}>
      <button onClick={() => say()}><Volume2 size={16} /> Nghe phát âm</button>
    </div>
  )

  // The button that turns the card covers it and stays still, so a click also counts while the card turns
  const frontLabel = mode === 'flashcard' ? 'Nhấn để xem nghĩa' : mode === 'listen' ? 'Nhấn để lật thẻ' : 'Nhấn để xem từ'
  const backLabel = 'Nhấn để lật lại'
  const label = (text: string) => <span className="flip" aria-hidden="true">{text} <kbd>Space</kbd></span>

  const wordLine = <div className="card-word"><b lang="zh-CN">{word.id}</b><span>{word.pinyin}</span><SaveWord word={word} />{voices()}</div>
  const back = (
    <div className="card-back">
      {wordLine}
      <h3>Nghĩa</h3>
      <p className="card-meaning" translate="no">{word.vi}</p>
      {word.pos && <span className="pos">{word.pos}</span>}
      {word.example && <div className="card-example">
        <h3>Ví dụ</h3>
        <p><Example word={word} /></p>
        <small translate="no">{word.exampleVi}</small>
      </div>}
      {label(backLabel)}
    </div>
  )
  const front = mode === 'flashcard' ? (
    <div className="card-front">
      <b className="hanzi" lang="zh-CN">{word.id}</b>
      <span className="pinyin">{word.pinyin}</span>
      {voices()}
      {word.pos && <span className="pos">{word.pos}</span>}
      {label(frontLabel)}
    </div>
  ) : mode === 'listen' ? (
    <div className="card-front middle">
      <h3>Nghe và nhớ lại từ</h3>
      <button className={`big-sound ${speaking ? 'on' : ''}`} onClick={() => say()} aria-busy={loading} aria-label="Phát lại"><Volume2 size={40} /></button>
      {voices('Phát lại ')}
      {label(frontLabel)}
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
      {label(frontLabel)}
    </div>
  ) : null

  // Typing: the question stays where it is, and the answer opens below it
  const question = writing ? (
    <div className="card-front write-front">
      <h3 className="sr-only">Viết từ này</h3>
      <p className="ask" translate="no">{word.vi}</p>
      <div className="row"><span className="pinyin">{word.pinyin}</span>{!shown && voices()}</div>
      {!shown && <WriteWord word={word.id} known={!!card} onDone={finishWriting} onGiveUp={() => reveal()} />}
    </div>
  ) : (
    <div className="card-front middle">
      <h3>{mode === 'type' ? 'Gõ pinyin cho:' : 'Điền từ còn thiếu'}</h3>
      {mode === 'type' ? <p className="ask" translate="no">{word.vi}</p> : (
        <><p className="ask sentence"><Example word={word} blank={!shown} /></p><small translate="no">{word.exampleVi}</small></>
      )}
    </div>
  )
  const answer = (
    <div className="card-answer">
      <p className={`verdict ${right ? 'good' : right === false ? 'bad' : ''}`} role="status">{written === 2 ? 'Viết xong rồi! Vẫn còn nét cần luyện thêm.' : right ? 'Chính xác!' : right === false ? <>Chưa đúng. Bạn gõ: <s>{input}</s></> : 'Đáp án'}</p>
      {wordLine}
      {mode === 'cloze' ? <p className="card-meaning" translate="no">{word.vi}</p>
        : word.example && <div><p><Example word={word} /></p><small translate="no">{word.exampleVi}</small></div>}
    </div>
  )

  return (
    <>
      {asking ? <div className="word-card short">{question}{shown && answer}</div> : (
        <div className="word-card turns">
          <button className="turn-over" aria-label={flipped ? backLabel : frontLabel} onClick={flip} />
          <div className={`sides ${flipped ? 'turned' : ''}`}><div>{front}</div><div>{back}</div></div>
        </div>
      )}

      {!shown && typing && (
        <form className="answer-form" onSubmit={check}>
          <input
            autoFocus value={input} onChange={(e) => setInput(e.target.value)} autoComplete="off" autoCapitalize="off" spellCheck={false}
            aria-label="Câu trả lời" placeholder={mode === 'type' ? 'Nhập pinyin (có hoặc không dấu)…' : 'Nhập chữ Hán hoặc pinyin…'}
          />
          <button type="button" className="btn outline tall" onClick={() => reveal()}><Eye size={16} /> Hiện đáp án</button>
          <button className="btn white tall" disabled={!input.trim()}>Kiểm tra</button>
        </form>
      )}
      {!shown && !asking && <p className="flip-note">Lật thẻ để đánh giá</p>}
      {shown && (
        <div className="ratings" role="group" aria-label="Bạn nhớ từ này thế nào?">
          {RATINGS.map((r) => (
            <button key={r.value} className={`r-${r.tone} ${asking && r.value === suggested ? 'suggested' : ''}`} onClick={() => onRate(r.value)}>
              <b>{r.label} <small>({r.value})</small></b><small>{intervalLabel(card, r.value)}</small>
            </button>
          ))}
        </div>
      )}
      {shown && isEarly(card) && <p className="flip-note">Từ này chưa đến hạn ôn. Lịch ôn giữ nguyên, trừ khi bạn chọn Lại.</p>}
    </>
  )
}
