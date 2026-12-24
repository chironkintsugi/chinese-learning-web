import { Headphones, Mic } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Cover from '../components/Cover'
import { LESSONS } from '../lessons'
import { TRANSCRIPTS } from '../transcripts'
import ComingSoon from './ComingSoon'

export default function LessonPage() {
  const { id } = useParams()
  const l = LESSONS.find((x) => x.id === id)
  if (!l) return <ComingSoon title="Không tìm thấy bài học" missing />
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
      {l.id in TRANSCRIPTS && <Link to={`/dictation/${l.id}`} className="btn pill white"><Headphones size={16} /> Luyện Dictation</Link>}{' '}
      {l.id in TRANSCRIPTS && <Link to={`/shadowing/${l.id}`} className="btn pill green"><Mic size={16} /> Luyện Shadowing</Link>}
    </div>
  )
}
