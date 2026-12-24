import { useParams } from 'react-router-dom'
import LessonCard from '../components/LessonCard'
import { CATEGORIES } from '../lessons'
import ComingSoon from './ComingSoon'

export default function CategoryPage() {
  const { slug } = useParams()
  const c = CATEGORIES.find((x) => x.slug === slug)
  if (!c) return <ComingSoon title="Không tìm thấy chủ đề" missing />
  return (
    <>
      <header className="hero">
        <div>
          <h1>{c.title}{c.hanzi && <> - <span lang="zh-CN">{c.hanzi}</span></>}</h1>
          <p>{c.lessons.length} bài học</p>
        </div>
      </header>
      <div className="lessons">{c.lessons.map((l) => <LessonCard key={l.id} lesson={l} />)}</div>
    </>
  )
}
