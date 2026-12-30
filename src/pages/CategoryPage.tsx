import { useParams, useSearchParams } from 'react-router-dom'
import LessonCard from '../components/LessonCard'
import PageHeader from '../components/PageHeader'
import Toggle from '../components/Toggle'
import { lengthOf } from '../custom'
import { CATEGORIES } from '../lessons'
import { useLibrary } from '../library'
import { useStore } from '../store'
import ComingSoon from './ComingSoon'

export default function CategoryPage() {
  const { slug } = useParams()
  const [params, setParams] = useSearchParams()
  const { favorites } = useStore()
  useLibrary()
  const soon = params.has('soon')
  const c = CATEGORIES.find((x) => x.slug === slug)
  if (!c) return <ComingSoon title="Không tìm thấy chủ đề" missing />
  const lessons = c.lessons.filter((l) => soon || lengthOf(l.id) || favorites.includes(l.id))
  return (
    <>
      <PageHeader title={<>{c.title}{c.hanzi && <> - <span lang="zh-CN">{c.hanzi}</span></>}</>} sub={<>{lessons.length} bài học</>}>
        <Toggle label="Hiện bài sắp có" checked={soon} onChange={(v) => setParams(v ? { soon: '1' } : {}, { replace: true })} />
      </PageHeader>
      <div className="lessons">{lessons.map((l) => <LessonCard key={l.id} lesson={l} />)}</div>
    </>
  )
}
