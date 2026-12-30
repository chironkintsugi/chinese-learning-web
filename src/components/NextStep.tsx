import { ArrowRight, BookOpen, Clock, Headphones, Mic, Speech, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLibrary } from '../library'
import { nextStep, type Step } from '../next-step'
import { useStore } from '../store'

type View = { icon: LucideIcon; tone: string; title: string; text: string; to: string; action: string }

function view(s: Step): View {
  if (s.kind === 'review') return { icon: Clock, tone: 'orange', title: `Bạn có ${s.due} từ cần ôn`, text: 'Ôn đúng lúc sắp quên sẽ nhớ lâu hơn', to: '/vocabulary/review/practice', action: 'Ôn ngay' }
  if (s.kind === 'set') return { icon: BookOpen, tone: 'green', title: s.name, text: s.done ? `Đã học ${s.done}/${s.total} từ` : `${s.total} từ mới kèm nghĩa và ví dụ`, to: `/vocabulary/${s.key}/practice`, action: 'Học từ mới' }
  if (s.kind === 'talk') return { icon: Speech, tone: 'green', title: 'Bạn đã học hết từ và bài luyện hiện có', text: 'Luyện nói theo tình huống để nhớ lâu hơn nhé', to: '/speaking', action: 'Luyện nói' }
  const lesson = { tone: 'blue', title: s.lesson.title, to: `/${s.mode}/${s.lesson.id}`, action: s.done ? 'Luyện tiếp' : 'Luyện ngay' }
  return s.mode === 'dictation'
    ? { ...lesson, icon: Headphones, text: s.done ? `Dictation · đã xong ${s.done}/${s.total} câu` : `Dictation · ${s.total} câu` }
    : { ...lesson, icon: Mic, text: s.done ? `Shadowing · đã xong ${s.done}/${s.total} câu` : `Shadowing · ${s.total} câu` }
}

/** The one thing to do now, chosen in src/next-step.ts. */
export default function NextStep({ loading }: { loading: boolean }) {
  useLibrary()
  const step = nextStep(useStore())
  const { icon: Icon, tone, title, text, to, action } = view(step)
  return (
    <section className={`next ${!loading && step.kind === 'review' ? 'has-due' : ''}`} aria-labelledby="next" aria-busy={loading}>
      <h2 id="next">Học tiếp</h2>
      {loading ? <><i className="skeleton" /><i className="skeleton tall" /></> : (
        <>
          <div className="row next-body">
            <span className={`tile big ${tone}`}><Icon size={24} /></span>
            <div className="grow"><strong>{title}{step.kind === 'set' && <> · <span>{step.topic}</span></>}</strong><p>{text}</p></div>
            <Link className="btn white tall" to={to}>{action} <ArrowRight size={16} /></Link>
          </div>
          {'done' in step && step.done > 0 && <progress max={step.total} value={step.done} aria-label="Tiến độ" />}
        </>
      )}
    </section>
  )
}
