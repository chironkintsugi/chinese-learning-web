import { BookOpen, ChevronRight, Headphones, Mic } from 'lucide-react'
import { Link } from 'react-router-dom'

const WAYS = [
  { to: '/vocabulary', icon: BookOpen, tone: 'green', title: 'Học từ mỗi ngày', text: 'Mỗi bộ khoảng 21 từ. App nhắc bạn ôn đúng lúc sắp quên.' },
  { to: '/dictation', icon: Headphones, tone: 'blue', title: 'Nghe rồi gõ lại', text: 'Dictation giúp bạn nghe ra từng chữ trong câu.' },
  { to: '/shadowing', icon: Mic, tone: 'orange', title: 'Nói theo câu mẫu', text: 'Shadowing so lời bạn nói với câu mẫu.' },
]

/** Stands where the numbers and the chart will be once there is something to count. */
export default function FirstSteps() {
  return (
    <section className="panel first-steps">
      <h2>Bắt đầu từ đâu?</h2>
      <p className="muted">Ba cách học chính. Tiến độ của bạn sẽ hiện ở đây sau buổi học đầu tiên.</p>
      <ul>
        {WAYS.map(({ to, icon: Icon, tone, title, text }) => (
          <li key={to}><Link to={to}><span className={`tile ${tone}`}><Icon size={20} /></span><div className="grow"><strong>{title}</strong><p>{text}</p></div><ChevronRight size={16} /></Link></li>
        ))}
      </ul>
    </section>
  )
}
