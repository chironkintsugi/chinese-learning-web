import { ArrowRight, PartyPopper } from 'lucide-react'
import { Link } from 'react-router-dom'
import { nearestLessons } from '../custom'
import type { Lesson } from '../lessons'
import type { Trial } from '../pages/PracticePage'
import { isPassed, useStore, type Mode } from '../store'
import { TRANSCRIPTS, type Sentence } from '../transcripts'

type Props = { lesson: Lesson; sentences: Sentence[]; mode: Mode; trial?: Trial; onAgain: (rest?: number[]) => void }

/** After the last sentence. `onAgain` gets the sentences still to pass, or nothing to start over. */
export default function LessonFinish({ lesson, sentences, mode, trial, onAgain }: Props) {
  const store = useStore()
  const passedIn = (id: string, all = TRANSCRIPTS[id]) => all.map((_, i) => isPassed(store[mode][id]?.[i]))
  const passed = passedIn(lesson.id, sentences)
  const rest = passed.flatMap((ok, i) => (ok ? [] : i))
  const scores = Object.values(store[mode][lesson.id] ?? {}).filter((s) => typeof s === 'number')
  const others = trial ? [] : nearestLessons(lesson)
  const next = others.find((l) => !passedIn(l.id).every(Boolean)) ?? others[0]

  return (
    <div className="choose finish">
      <span className="round-icon"><PartyPopper size={24} /></span>
      <h1>{rest.length ? 'Bạn đã đi hết bài' : 'Hoàn thành bài học!'}</h1>
      <p className="muted">{lesson.title}</p>
      {trial && <p className="muted">Điểm và thời gian luyện thử không được tính.</p>}
      <ul className="finish-stats">
        {scores.length > 0 && <li><b>{Math.round(scores.reduce((sum, s) => sum + s, 0) / scores.length)}%</b><small>điểm trung bình</small></li>}
        <li><b className={rest.length < passed.length ? 'good' : ''}>{passed.length - rest.length}/{passed.length}</b><small>câu đạt</small></li>
      </ul>
      <div className="row center-row wrap">
        <Link className="btn outline tall" to={trial?.back ?? `/${mode}`}>{trial ? 'Về trang soạn bài' : 'Về danh sách bài'}</Link>
        {rest.length
          ? <button className="btn white tall" onClick={() => onAgain(rest)}>{`Luyện ${rest.length} câu chưa đạt`}</button>
          : <button className="btn outline tall" onClick={() => onAgain()}>Luyện lại</button>}
        {next && <Link className={`btn tall ${rest.length ? 'outline' : 'white'}`} to={`/${mode}/${next.id}`}>Bài tiếp theo <ArrowRight size={14} /></Link>}
      </div>
      {next && <p className="muted"><span>Bài tiếp theo:</span> <span>{next.title}</span></p>}
    </div>
  )
}
