import { useEffect, useRef, useState } from 'react'
import { Settings2 } from 'lucide-react'
import { addDays, dayKey, useStore, type Skill } from '../store'
import DayChart from './DayChart'
import Segmented from './Segmented'

export const SKILLS: { value: Skill; label: string }[] = [
  { value: 'dictation', label: 'Dictation' },
  { value: 'shadowing', label: 'Shadowing' },
  { value: 'vocab', label: 'Từ vựng' },
  { value: 'speaking', label: 'Luyện nói' },
  { value: 'reading', label: 'Đọc' },
]
const RANGES = [7, 14, 30]
export default function PracticeChart() {
  const { minutes } = useStore()
  const [chosen, setChosen] = useState<Skill | null>(null)
  const [range, setRange] = useState(7)
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLDivElement>(null)

  // Until something is chosen: what was practiced most in these days
  const days = Array.from({ length: range }, (_, i) => minutes[dayKey(addDays(new Date(), -i))])
  const total = (s: Skill) => days.reduce((sum, day) => sum + (day?.[s] ?? 0), 0)
  const skill = chosen ?? SKILLS.map((s) => s.value).reduce((most, s) => (total(s) > total(most) ? s : most))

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
        <Segmented small label="Loại luyện tập" value={skill} options={SKILLS} onChange={setChosen} />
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
