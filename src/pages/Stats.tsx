import { useEffect, useRef, useState } from 'react'
import { BookOpen, ChartNoAxesColumn, Clock, Flame, Target } from 'lucide-react'
import DayChart from '../components/DayChart'
import PageHeader from '../components/PageHeader'
import { SKILLS } from '../components/PracticeChart'
import Segmented from '../components/Segmented'
import { locale, tr } from '../i18n'
import { addDays, dayKey, formatMinutes, useStore, XP_PER_MINUTE, type Skill } from '../store'

const LIMITS = [0, 5, 15, 30] // minutes: level 1 is above 0, level 2 starts at 5 minutes…
const levelOf = (m: number) => LIMITS.filter((l, i) => (i ? m >= l : m > 0)).length

function Heatmap() {
  const { minutes, checkins } = useStore()
  const today = new Date()
  const first = new Date(today.getFullYear(), today.getMonth() - 6, today.getDate() + 1)
  const sunday = addDays(first, -first.getDay())
  const weeks = Math.ceil((Math.round((+new Date(today.getFullYear(), today.getMonth(), today.getDate()) - +sunday) / 864e5) + 1) / 7)
  const [picked, setPicked] = useState<string | null>(null)
  const scroller = useRef<HTMLDivElement>(null)
  useEffect(() => { scroller.current!.scrollLeft = 9999 }, []) // narrow screens: show the most recent part

  const total = (day: string) => Object.values(minutes[day] ?? {}).reduce((a, b) => a + b, 0)
  const text = (d: Date) => {
    const m = Math.round(total(dayKey(d)) * 10) / 10
    return `${d.toLocaleDateString(locale)}: ${m.toLocaleString(locale)} ${tr('phút')}${checkins.includes(dayKey(d)) ? ` · ${tr('Đã điểm danh')}` : ''}`
  }
  const year = String(today.getFullYear())
  const active = new Set([...Object.keys(minutes).filter((d) => total(d) > 0), ...checkins].filter((d) => d.startsWith(year))).size
  const month = new Intl.DateTimeFormat(locale, { month: 'short' })

  return (
    <section>
      <div className="head"><h2>Tổng quan hoạt động (6 tháng gần đây)</h2></div>
      <div className="heat-scroll" ref={scroller}>
        <div className="heat" style={{ gridTemplateColumns: `32px repeat(${weeks}, 13px)` }} onPointerLeave={() => setPicked(null)}>
          {Array.from({ length: weeks }, (_, w) => {
            const d = addDays(sunday, w * 7)
            const firstOfMonth = Array.from({ length: 7 }, (_, i) => addDays(d, i)).find((x) => x.getDate() === 1)
            return firstOfMonth && firstOfMonth <= today && <span key={w} className="heat-month" style={{ gridColumn: w + 2 }}>{month.format(firstOfMonth)}</span>
          })}
          {['T2', 'T4', 'T6'].map((d, i) => <span key={d} className="heat-day" style={{ gridRow: i * 2 + 3 }}>{d}</span>)}
          {Array.from({ length: weeks * 7 }, (_, i) => {
            const d = addDays(sunday, i)
            if (d < first || d > today) return null
            const lv = levelOf(total(dayKey(d))) || (checkins.includes(dayKey(d)) ? 1 : 0)
            return <i key={i} translate="no" className={`heat-${lv}`} title={text(d)} onPointerEnter={() => setPicked(text(d))} style={{ gridColumn: Math.floor(i / 7) + 2, gridRow: (i % 7) + 2 }} />
          })}
        </div>
      </div>
      <div className="heat-foot"><span role="status" translate="no">{picked ?? <>{active} ngày hoạt động trong {year}</>}</span><span className="heat-key">Ít {[0, 1, 2, 3, 4].map((l) => <i key={l} className={`heat-${l}`} />)} Nhiều</span></div>
    </section>
  )
}

export default function Stats() {
  const { longest, savedIds, totalMinutes, xp, minutes } = useStore()
  const [skill, setSkill] = useState<Skill>('dictation')
  const valueOf = (day: string) => minutes[day]?.[skill] ?? 0
  return (
    <div className="stats-page">
      <PageHeader icon={ChartNoAxesColumn} title="Tiến trình học tập" sub="Theo dõi hoạt động hàng ngày, chuỗi ngày học và thói quen luyện tập." />
      <section className="stats" aria-label="Tổng quan của bạn">
        <div className="stat"><span className="tile orange"><Flame size={20} /></span><div><p><b>{longest}</b> ngày</p><small>Chuỗi dài nhất</small></div></div>
        <div className="stat"><span className="tile green"><BookOpen size={20} /></span><div><p><b>{savedIds.size}</b></p><small>Từ đã lưu</small></div></div>
        <div className="stat"><span className="tile blue"><Clock size={20} /></span><div><p><b>{totalMinutes < 60 ? `${Math.floor(totalMinutes)}m` : formatMinutes(totalMinutes)}</b></p><small>Thời gian luyện tập</small></div></div>
        <div className="stat"><span className="tile gray"><Target size={20} /></span><div><p><b>{xp}</b> XP</p><small>Tổng XP</small></div></div>
      </section>
      <Heatmap />
      <section>
        <div className="head">
          <h2>Luyện tập hàng ngày (30 ngày gần đây)</h2>
          <Segmented label="Loại luyện tập" value={skill} onChange={setSkill} options={SKILLS} />
        </div>
        <div className="two-charts">
          <div><p className="chart-title">Phút luyện tập</p><DayChart range={30} unit="phút" label="Phút luyện tập theo ngày" valueOf={valueOf} /></div>
          <div><p className="chart-title">XP kiếm được</p><DayChart range={30} unit="XP" label="XP kiếm được theo ngày" valueOf={(d) => Math.round(valueOf(d) * XP_PER_MINUTE)} /></div>
        </div>
        <p className="credit">Mỗi phút luyện được {XP_PER_MINUTE} XP, mỗi lần điểm danh được 10 XP.</p>
      </section>
    </div>
  )
}
