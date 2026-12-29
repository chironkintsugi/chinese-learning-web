import { Headphones, Info, Mic } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Cover from '../components/Cover'
import LessonCard from '../components/LessonCard'
import { siblingsOf } from '../custom'
import { LESSONS } from '../lessons'
import { TRANSCRIPTS } from '../transcripts'
import ComingSoon from './ComingSoon'

export default function LessonPage() {
  const { id } = useParams()
  const l = LESSONS.find((x) => x.id === id)
  if (!l) return <ComingSoon title="Không tìm thấy bài học" missing />
  const ready = l.id in TRANSCRIPTS
  const near = siblingsOf(l).filter((x) => x.id in TRANSCRIPTS)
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
      <p>HSK {l.hsk} · {l.minutes} phút{!l.youtubeId && ' · Bài mẫu, chưa có video'}</p>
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
