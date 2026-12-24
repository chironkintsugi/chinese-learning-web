import { Check, Flame } from 'lucide-react'
import { addDays, dayKey, useStore } from '../store'

const LETTERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
const NAMES = ['Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy', 'Chủ nhật']

export default function WeekCheckin() {
  const { checkins, checkIn } = useStore()
  const today = new Date()
  const todayKey = dayKey(today)
  const monday = addDays(today, -((today.getDay() + 6) % 7))
  const claimed = checkins.includes(todayKey)

  return (
    <section className="panel week">
      <div className="week-days">
        <h2>Tuần này</h2>
        <ol>
          {LETTERS.map((letter, i) => {
            const key = dayKey(addDays(monday, i))
            const done = checkins.includes(key)
            return (
              <li key={i} aria-label={`${NAMES[i]}: ${done ? 'đã điểm danh' : 'chưa điểm danh'}`}
                aria-current={key === todayKey ? 'date' : undefined}>
                <span className={`day ${done ? 'done' : ''}`}>{done ? <Check size={16} /> : letter}</span>
                <small>{letter}</small>
              </li>
            )
          })}
        </ol>
      </div>
      <div className="claim">
        <button onClick={checkIn} disabled={claimed}>
          {claimed ? <Check size={20} /> : <Flame size={20} />}
          {claimed ? 'ĐÃ NHẬN' : 'NHẬN'}
        </button>
        <small>{claimed ? 'Hẹn gặp ngày mai' : 'Điểm danh hôm nay'}</small>
      </div>
    </section>
  )
}
