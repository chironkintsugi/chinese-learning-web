import { Headphones, Info, Mic } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Cover from '../components/Cover'
import LessonCard from '../components/LessonCard'
import LessonGone from '../components/LessonGone'
import LessonSource from '../components/LessonSource'
import { lengthOf, siblingsOf } from '../custom'
import { LESSONS } from '../lessons'
import { useLibrary } from '../library'
import { hskText } from '../scenarios'

export default function LessonPage() {
  const { id = '' } = useParams()
  useLibrary()
  const l = LESSONS.find((x) => x.id === id)
  if (!l) return <LessonGone id={id} />
  const ready = lengthOf(l.id) > 0
  const near = siblingsOf(l).filter((x) => lengthOf(x.id))
  return (
    <div className="lesson-page">
      {l.youtubeId ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${l.youtubeId}`} title={l.title}
          allow="encrypted-media; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <Cover {...l} />
      )}
      <h1>{l.title}</h1>
      <p>{hskText(l.hsk)} · {l.minutes} phút{!l.youtubeId && (l.version ? ' · Giọng của máy đọc từng câu' : ' · Bài mẫu, chưa có video')}</p>
      <LessonSource {...l} />
      {ready && <Link to={`/dictation/${l.id}`} className="btn white tall"><Headphones size={16} /> Luyện Dictation</Link>}{' '}
      {ready && <Link to={`/shadowing/${l.id}`} className="btn outline tall"><Mic size={16} /> Luyện Shadowing</Link>}
      {!ready && (
        <section className="block">
          <p className="notice"><Info size={16} /> <span>Bài này sắp có: chưa có lời thoại nên chưa luyện được.</span></p>
          <div className="head"><h2>Luyện ngay bài cùng chủ đề</h2></div>
          <div className="lessons">{near.map((x) => <LessonCard key={x.id} lesson={x} />)}</div>
        </section>
      )}
    </div>
  )
}
