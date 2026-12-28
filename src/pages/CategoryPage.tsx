import { useParams, useSearchParams } from 'react-router-dom'
import LessonCard from '../components/LessonCard'
import Toggle from '../components/Toggle'
import { CATEGORIES } from '../lessons'
import { useStore } from '../store'
import { TRANSCRIPTS } from '../transcripts'
import ComingSoon from './ComingSoon'

export default function CategoryPage() {
  const { slug } = useParams()
  const [params, setParams] = useSearchParams()
  const { favorites } = useStore()
  const soon = params.has('soon')
  const c = CATEGORIES.find((x) => x.slug === slug)
  if (!c) return <ComingSoon title="Không tìm thấy chủ đề" missing />
  const lessons = c.lessons.filter((l) => soon || l.id in TRANSCRIPTS || favorites.includes(l.id))
  return (
    <>
      <header className="hero">
        <div>
          <h1>{c.title}{c.hanzi && <> - <span lang="zh-CN">{c.hanzi}</span></>}</h1>
          <p>{lessons.length} bài học</p>
        </div>
        <Toggle label="Hiện bài sắp có" checked={soon} onChange={(v) => setParams(v ? { soon: '1' } : {}, { replace: true })} />
      </header>
      <div className="lessons">{lessons.map((l) => <LessonCard key={l.id} lesson={l} />)}</div>
    </>
  )
}
