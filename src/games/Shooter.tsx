import { useEffect, useRef, useState } from 'react'
import { Heart, Rocket } from 'lucide-react'
import { distractors, shuffle, type Word } from '../vocab'
import type { GameProps } from './index'

const SECONDS = 60
const LIVES = 3

type Wave = { word: Word; rocks: Word[] }

export default function Shooter({ words, onEnd }: GameProps) {
  const [order] = useState(() => shuffle(words))
  const deal = (n: number): Wave => {
    const word = order[n % order.length]
    return { word, rocks: shuffle([word, ...distractors(word, words, 3)]) }
  }
  const [n, setN] = useState(0)
  const [wave, setWave] = useState(() => deal(0))
  const [shot, setShot] = useState<number | null>(null) // lane just shot; -1: the meteor hit the ground
  const [lives, setLives] = useState(LIVES)
  const [score, setScore] = useState(0)
  const [combo, setCombo] = useState(0)
  const [hits, setHits] = useState(0)
  const [missed, setMissed] = useState<Word[]>([])
  const [left, setLeft] = useState(SECONDS)
  const over = useRef(false)

  const fire = (lane: number) => {
    if (shot !== null || left <= 0) return
    setShot(lane)
    if (wave.rocks[lane]?.id === wave.word.id) {
      setScore(score + 10 + Math.min(combo, 5) * 2)
      setCombo(combo + 1)
      setHits(hits + 1)
    } else {
      setLives(lives - 1)
      setCombo(0)
      if (!missed.includes(wave.word)) setMissed([...missed, wave.word])
    }
  }
  const fireRef = useRef(fire)
  fireRef.current = fire
  const end = () => {
    if (over.current) return
    over.current = true
    onEnd({ score, missed, summary: `Bắn trúng ${hits} thiên thạch${lives ? '' : ', hết mạng'}` })
  }

  useEffect(() => {
    const until = performance.now() + SECONDS * 1000
    const t = setInterval(() => setLeft(Math.max(0, Math.ceil((until - performance.now()) / 1000))), 250)
    return () => clearInterval(t)
  }, [])
  useEffect(() => { if (left === 0) end() }) // runs after the final score has been updated
  useEffect(() => {
    if (shot === null) return
    const good = shot >= 0 && wave.rocks[shot].id === wave.word.id
    const t = setTimeout(() => {
      if (lives <= 0) return end()
      setWave(deal(n + 1))
      setN(n + 1)
      setShot(null)
    }, good ? 450 : 1400)
    return () => clearTimeout(t)
  }, [shot]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (!e.repeat && !e.ctrlKey && !e.altKey && !e.metaKey && '1234'.includes(e.key)) fireRef.current(Number(e.key) - 1)
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [])

  const duration = Math.max(4.5, 9 - n * 0.25)
  return (
    <div>
      <div className="game-bar">
        <span className="lives" aria-label={`Còn ${lives} mạng`}>{Array.from({ length: LIVES }, (_, i) => <Heart key={i} size={16} fill={i < lives ? 'currentColor' : 'none'} />)}</span>
        <span>{left} giây</span>
        <b>{score} điểm{combo > 1 && ` · x${combo}`}</b>
      </div>
      <div className={`space ${shot !== null ? 'paused' : ''}`}>
        {wave.rocks.map((w, i) => (
          <button key={`${n}-${w.id}`} style={{ left: `${i * 25}%`, animationDuration: `${duration}s` }} onClick={() => fire(i)}
            className={`rock ${shot === null ? '' : w.id === wave.word.id ? (shot === i ? 'boom' : 'answer') : shot === i ? 'is-wrong' : ''}`}
            onAnimationEnd={(e) => { if (e.animationName === 'fall' && i === 0) fire(-1) }}>
            <span translate="no"><kbd>{i + 1}</kbd>{w.vi}</span>
          </button>
        ))}
        {shot !== null && shot >= 0 && <i className="laser" style={{ left: `${shot * 25 + 12.5}%` }} />}
        <div className="ship" style={{ left: `${shot !== null && shot >= 0 ? shot * 25 + 12.5 : 50}%` }}><Rocket size={34} /></div>
        <div className="target" aria-live="polite"><b lang="zh-CN">{wave.word.id}</b><span>{wave.word.pinyin}</span></div>
      </div>
    </div>
  )
}
