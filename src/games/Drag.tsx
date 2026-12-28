import { useEffect, useRef, useState } from 'react'
import { shuffle, type Word } from '../vocab'
import type { GameProps } from './index'

const PER_ROUND = 5

/** Round 2 prefers multi-character words: two of them rarely fit the same blank. */
function deal(words: Word[]) {
  const first = shuffle(words).slice(0, PER_ROUND)
  const rest = shuffle(words.filter((w) => !first.includes(w))).sort((a, b) => Number(b.id.length > 1) - Number(a.id.length > 1))
  return [first, rest.slice(0, PER_ROUND)].map((slots) => ({ slots, chips: shuffle(slots) }))
}

export default function Drag({ words, onEnd }: GameProps) {
  const [rounds] = useState(() => deal(words))
  const [at, setAt] = useState(0)
  const [placed, setPlaced] = useState<string[]>([])
  const [picked, setPicked] = useState<string | null>(null)
  const [drag, setDrag] = useState<{ id: string; dx: number; dy: number; over: string | null } | null>(null)
  const [wrong, setWrong] = useState<string | null>(null)
  const [mistakes, setMistakes] = useState(0)
  const [missed, setMissed] = useState<Word[]>([])
  const from = useRef<{ x: number; y: number } | null>(null)
  const moved = useRef(false)
  const { slots, chips } = rounds[at]
  const score = Math.max(0, (at * PER_ROUND + placed.length) * 10 - mistakes * 3)

  useEffect(() => {
    if (!wrong) return
    const t = setTimeout(() => setWrong(null), 500)
    return () => clearTimeout(t)
  }, [wrong])
  useEffect(() => {
    if (placed.length < PER_ROUND) return
    const t = setTimeout(() => {
      if (at === 0) {
        setAt(1)
        setPlaced([])
      } else onEnd({ score, missed, summary: `${mistakes} lần đặt sai` })
    }, 800)
    return () => clearTimeout(t)
  }, [placed]) // eslint-disable-line react-hooks/exhaustive-deps

  const place = (chip: string, slot: string) => {
    setPicked(null)
    if (placed.includes(slot)) return
    if (chip === slot) return setPlaced([...placed, slot])
    setWrong(slot)
    setMistakes(mistakes + 1)
    const word = slots.find((w) => w.id === slot)!
    if (!missed.includes(word)) setMissed([...missed, word])
  }
  const slotAt = (x: number, y: number) =>
    document.elementsFromPoint(x, y).map((e) => e.closest<HTMLElement>('[data-slot]')?.dataset.slot).find(Boolean) ?? null

  const down = (e: React.PointerEvent) => {
    if (e.button) return
    from.current = { x: e.clientX, y: e.clientY }
    moved.current = false
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const move = (id: string, e: React.PointerEvent) => {
    if (!from.current) return
    const dx = e.clientX - from.current.x
    const dy = e.clientY - from.current.y
    if (!moved.current && Math.hypot(dx, dy) < 6) return
    moved.current = true
    setDrag({ id, dx, dy, over: slotAt(e.clientX, e.clientY) })
  }
  const up = (id: string, e: React.PointerEvent) => {
    from.current = null
    setDrag(null)
    if (!moved.current) return
    const slot = slotAt(e.clientX, e.clientY)
    if (slot) place(id, slot)
  }

  return (
    <div>
      <div className="game-bar"><span>Vòng {at + 1}/2: {at ? 'điền vào câu' : 'ghép với nghĩa'}</span><span>{mistakes} lần sai</span><b>{score} điểm</b></div>
      <div className="chips-row">
        {chips.map((w) => (
          <button key={`${at}-${w.id}`} lang="zh-CN" className={`drag-chip ${drag?.id === w.id ? 'dragging' : ''}`} disabled={placed.includes(w.id)} aria-pressed={picked === w.id}
            style={drag?.id === w.id ? { transform: `translate(${drag.dx}px, ${drag.dy}px)` } : undefined}
            onPointerDown={down} onPointerMove={(e) => move(w.id, e)} onPointerUp={(e) => up(w.id, e)}
            onPointerCancel={() => { from.current = null; setDrag(null) }}
            onClick={() => { if (!moved.current) setPicked(picked === w.id ? null : w.id); moved.current = false }}>
            {w.id}
          </button>
        ))}
      </div>
      <ul className="slots">
        {slots.map((w) => {
          const full = placed.includes(w.id)
          const cut = w.example.indexOf(w.id)
          const hole = <span className="hole" lang="zh-CN">{full ? w.id : ''}</span>
          return (
            <li key={`${at}-${w.id}`}>
              <button data-slot={w.id} disabled={full} aria-label={at ? `Chỗ trống trong câu: ${w.exampleVi}` : `Ô cho nghĩa: ${w.vi}`}
                className={`${full ? 'is-right' : wrong === w.id ? 'is-wrong' : ''} ${drag?.over === w.id ? 'over' : ''}`}
                onClick={() => picked && place(picked, w.id)}>
                {at === 0 ? <>{hole}<span translate="no">{w.vi}</span></> : (
                  <span><span lang="zh-CN" className="sentence">{w.example.slice(0, cut)}{hole}{w.example.slice(cut + w.id.length)}</span><small translate="no">{w.exampleVi}</small></span>
                )}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
