import { useState } from 'react'
import { Check, Flame } from 'lucide-react'
import { locale } from '../i18n'
import { addDays, dayKey, useStore } from '../store'

const NAMES = ['Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy', 'Chủ nhật']

export default function WeekCheckin() {
  const { checkins, active, checkIn } = useStore()
  const [just, setJust] = useState(false) // checked in a moment ago, not on an earlier visit
  const today = new Date()
  const todayKey = dayKey(today)
  const monday = addDays(today, -((today.getDay() + 6) % 7))
  const claimed = checkins.includes(todayKey)

  return (
    <section className="panel week">
      <div className="week-days">
        <h2>Tuần này</h2>
        <ol>
          {NAMES.map((name, i) => {
            const date = addDays(monday, i)
            const key = dayKey(date)
            const done = active.has(key)
            return (
              <li key={i} aria-label={`${name}: ${done ? 'đã học' : 'chưa học'}`}
                aria-current={key === todayKey ? 'date' : undefined}>
                <span className={`day ${done ? 'done' : ''} ${just && key === todayKey ? 'just' : ''}`}>{done ? <Check size={16} /> : date.getDate()}</span>
                <small>{date.toLocaleDateString(locale, { weekday: 'narrow' })}</small>
              </li>
            )
          })}
        </ol>
      </div>
      <div className="claim">
        <button onClick={() => { checkIn(); setJust(true) }} disabled={claimed}>
          {claimed ? <Check size={20} /> : <Flame size={20} />}
          {claimed ? 'ĐÃ NHẬN' : 'NHẬN'}
        </button>
        <small>{claimed ? 'Hẹn gặp ngày mai' : 'Điểm danh: +10 XP'}</small>
      </div>
    </section>
  )
}
