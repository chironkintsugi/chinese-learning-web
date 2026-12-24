import { useEffect, useRef, useState } from 'react'
import { Settings2 } from 'lucide-react'
import { useStore, type Skill } from '../store'
import DayChart from './DayChart'
import Segmented from './Segmented'

export const SKILLS: { value: Skill; label: string }[] = [
  { value: 'dictation', label: 'Dictation' },
  { value: 'shadowing', label: 'Shadowing' },
  { value: 'vocab', label: 'Từ vựng' },
]
const RANGES = [7, 14, 30]
export default function PracticeChart() {
  const { minutes } = useStore()
  const [skill, setSkill] = useState<Skill>('dictation')
  const [range, setRange] = useState(7)
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => !menu.current?.contains(e.target as Node) && setOpen(false)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <section className="panel chart-panel">
      <div className="row between">
        <Segmented label="Loại luyện tập" value={skill} options={SKILLS} onChange={setSkill} />
        <div className="menu-wrap" ref={menu}>
          <button className="icon-btn" aria-label="Chọn khoảng thời gian" aria-expanded={open} onClick={() => setOpen(!open)}>
            <Settings2 size={16} />
          </button>
          {open && (
            <div className="menu">
              {RANGES.map((r) => (
                <button key={r} aria-pressed={r === range} onClick={() => { setRange(r); setOpen(false) }}>
                  {r} ngày gần đây
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <p className="chart-title">Phút luyện tập ({range} ngày gần đây)</p>

      <DayChart range={range} unit="phút" label="Biểu đồ phút luyện theo ngày" valueOf={(day) => minutes[day]?.[skill] ?? 0} />
    </section>
  )
}
