import { useEffect, useRef, useState } from 'react'
import { distractors, shuffle, type Word } from '../vocab'
import type { GameProps } from './index'

const COUNT = 10
const LIMIT = 10_000

type Question = { word: Word; options: Word[]; toChinese: boolean }

export default function Quiz({ words, onEnd }: GameProps) {
  const [questions] = useState<Question[]>(() =>
    shuffle(words).slice(0, COUNT).map((word, i) => ({ word, options: shuffle([word, ...distractors(word, words, 3)]), toChinese: i % 2 === 1 })))
  const [at, setAt] = useState(0)
  const [score, setScore] = useState(0)
  const [picked, setPicked] = useState<string | null>(null) // '' = time ran out
  const [missed, setMissed] = useState<Word[]>([])
  const since = useRef(0)
  const q = questions[at]

  const choose = (id: string) => {
    if (picked !== null) return
    setPicked(id)
    if (id === q.word.id) setScore(score + 10 + Math.max(0, Math.ceil((LIMIT - (performance.now() - since.current)) / 1000)))
    else setMissed([...missed, q.word])
  }
  const chooseRef = useRef(choose)
  chooseRef.current = choose

  useEffect(() => {
    since.current = performance.now()
    const t = setTimeout(() => chooseRef.current(''), LIMIT)
    return () => clearTimeout(t)
  }, [at])

  const next = useRef(() => {})
  next.current = () => {
    if (at + 1 === questions.length) return onEnd({ score, missed, summary: `Đúng ${questions.length - missed.length}/${questions.length} câu` })
    setPicked(null)
    setAt(at + 1)
  }
  useEffect(() => {
    if (picked === null) return
    const t = setTimeout(() => next.current(), picked === q.word.id ? 800 : 2000)
    return () => clearTimeout(t)
  }, [picked, q])

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const o = !e.repeat && !e.ctrlKey && !e.altKey && !e.metaKey && questions[at].options[Number(e.key) - 1]
      if (o) chooseRef.current(o.id)
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [at, questions])

  return (
    <div className="quiz">
      <div className="game-bar"><span>Câu {at + 1}/{questions.length}</span><b>{score} điểm</b></div>
      <div className="time-bar"><i key={at} style={{ animationDuration: `${LIMIT}ms`, animationPlayState: picked === null ? 'running' : 'paused' }} /></div>
      <div className="question">
        <small>{q.toChinese ? 'Từ nào có nghĩa là' : 'Từ này nghĩa là gì?'}</small>
        {q.toChinese ? <p translate="no">{q.word.vi}</p> : <p lang="zh-CN" className="hanzi">{q.word.id}</p>}
        <span className="muted">{picked !== null ? q.word.pinyin : '\u00a0'}</span>
      </div>
      <div className="options">
        {q.options.map((o, i) => (
          <button key={o.id} disabled={picked !== null} onClick={() => choose(o.id)}
            className={picked === null ? '' : o.id === q.word.id ? 'is-right' : o.id === picked ? 'is-wrong' : 'is-dim'}>
            <kbd>{i + 1}</kbd> {q.toChinese ? <span lang="zh-CN" className="hanzi">{o.id}</span> : <span translate="no">{o.vi}</span>}
          </button>
        ))}
      </div>
      <p className="game-note" role="status">{picked === null ? '\u00a0' : picked === '' ? 'Hết giờ!' : picked === q.word.id ? 'Chính xác!' : 'Chưa đúng, xem đáp án màu xanh nhé.'}</p>
    </div>
  )
}
