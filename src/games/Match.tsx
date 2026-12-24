import { useEffect, useRef, useState } from 'react'
import { shuffle, type Word } from '../vocab'
import type { GameProps } from './index'

const PAIRS = 6

export default function Match({ words, onEnd }: GameProps) {
  const [left] = useState(() => {
    // Never pick two words with the same meaning in one round
    const seen = new Set<string>()
    return shuffle(words).filter((w) => !seen.has(w.vi) && seen.add(w.vi)).slice(0, PAIRS)
  })
  const [right] = useState(() => shuffle(left))
  const [pick, setPick] = useState<{ side: 'l' | 'r'; id: string } | null>(null)
  const [done, setDone] = useState<string[]>([])
  const [wrong, setWrong] = useState<string[]>([]) // [left id, right id] of the wrong pair just made
  const [missed, setMissed] = useState<Word[]>([])
  const [mistakes, setMistakes] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const started = useRef(0)

  useEffect(() => {
    started.current = performance.now()
    const t = setInterval(() => setSeconds(Math.floor((performance.now() - started.current) / 1000)), 250)
    return () => clearInterval(t)
  }, [])
  useEffect(() => {
    if (!wrong.length) return
    const t = setTimeout(() => setWrong([]), 500)
    return () => clearTimeout(t)
  }, [wrong])

  const choose = (side: 'l' | 'r', id: string) => {
    if (!pick || pick.side === side) return setPick(pick?.id === id ? null : { side, id })
    setPick(null)
    const word = left.find((w) => w.id === (side === 'l' ? id : pick.id))!
    if (pick.id !== id) {
      setMistakes(mistakes + 1)
      setWrong(side === 'l' ? [id, pick.id] : [pick.id, id])
      if (!missed.includes(word)) setMissed([...missed, word])
      return
    }
    setDone([...done, id])
    if (done.length + 1 === left.length) {
      const s = Math.floor((performance.now() - started.current) / 1000)
      onEnd({ score: Math.max(10, 200 - s * 2 - mistakes * 10), missed, summary: `${s} giây, ${mistakes} lần nối sai` })
    }
  }
  const tile = (side: 'l' | 'r', w: Word) => (
    <button key={w.id} disabled={done.includes(w.id)} aria-pressed={pick?.side === side && pick.id === w.id}
      className={done.includes(w.id) ? 'is-right' : wrong[side === 'l' ? 0 : 1] === w.id ? 'is-wrong' : ''} onClick={() => choose(side, w.id)}>
      {side === 'l' ? <><b lang="zh-CN">{w.id}</b><small>{w.pinyin}</small></> : <span translate="no">{w.vi}</span>}
    </button>
  )

  return (
    <div>
      <div className="game-bar"><span>Đã nối {done.length}/{left.length}</span><span>{mistakes} lần sai</span><b>{seconds} giây</b></div>
      <div className="match"><div>{left.map((w) => tile('l', w))}</div><div>{right.map((w) => tile('r', w))}</div></div>
    </div>
  )
}
