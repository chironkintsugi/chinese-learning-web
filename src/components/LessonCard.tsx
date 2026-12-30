import { Clock, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { lengthOf } from '../custom'
import type { Lesson } from '../lessons'
import { hskText } from '../scenarios'
import { isPassed, useStore, type Mode } from '../store'
import Cover from './Cover'

type Props = { lesson: Lesson; compact?: boolean; mode?: Mode }

export default function LessonCard({ lesson, compact, mode }: Props) {
  const store = useStore()
  const saved = store.favorites.includes(lesson.id)
  const total = lengthOf(lesson.id)
  const locked = mode && !total // without a mode the card still leads to the page of the lesson
  const passed = (m: Mode) => Object.values(store[m][lesson.id] ?? {}).filter(isPassed).length
  const started = (['dictation', 'shadowing'] as const).filter((m) => (!mode || m === mode) && store[m][lesson.id])

  const status =
    !total ? 'Sắp có'
    : started.length ? started.map((m) => `${m === 'dictation' ? 'Dictation' : 'Shadowing'} ${passed(m)}/${total}`).join(' · ')
    : mode ? `${total} câu · Chưa bắt đầu`
    : 'Chưa bắt đầu'
  const to = mode ? `/${mode}/${lesson.id}` : total ? `/dictation/${lesson.id}` : `/lessons/${lesson.id}`

  const body = (
    <>
      <Cover {...lesson}>
        <span className={`hsk ${compact && !mode ? '' : `hsk-${lesson.hsk}`}`}>{hskText(lesson.hsk)}</span>
        {!mode && <span className="duration"><Clock size={12} /> {lesson.minutes} phút</span>}
      </Cover>
      <div className="lesson-body">
        <h3>{lesson.title}</h3>
        <small>{status}</small>
      </div>
    </>
  )

  return (
    <article className={`lesson ${compact ? 'compact' : ''} ${locked ? 'locked' : ''}`}>
      {locked ? <div>{body}</div> : <Link to={to}>{body}</Link>}
      <button
        className="fav" aria-pressed={saved}
        aria-label={`${saved ? 'Bỏ lưu' : 'Lưu'}: ${lesson.title}`}
        onClick={() => store.toggleFavorite(lesson.id)}
      >
        <Star size={16} fill={saved ? 'currentColor' : 'none'} />
      </button>
    </article>
  )
}
