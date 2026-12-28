import { BookOpen, CircleCheck, Headphones, LayoutGrid, List, Mic, SearchX, TrendingUp } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import Carousel from '../components/Carousel'
import Cover from '../components/Cover'
import Later, { LessonsLater } from '../components/Later'
import LessonCard from '../components/LessonCard'
import PickMenu from '../components/PickMenu'
import Toggle from '../components/Toggle'
import { CATEGORIES, NEW_LESSONS } from '../lessons'
import { practiceStats, useStore, type Mode } from '../store'
import { TRANSCRIPTS } from '../transcripts'

const LEVELS = [1, 2, 3, 4, 5, 6]

const TEXT = {
  dictation: { icon: Headphones, title: 'Luyện Dictation', sub: 'Chọn chủ đề để luyện kỹ năng nghe' },
  shadowing: { icon: Mic, title: 'Luyện Shadowing', sub: 'Nghe câu mẫu, nói theo và so sánh phát âm' },
}

export default function PracticeLibrary({ mode }: { mode: Mode }) {
  const store = useStore()
  const { icon: Icon, title, sub } = TEXT[mode]
  const [params, setParams] = useSearchParams()
  const slug = params.get('topic')
  const level = Number(params.get('hsk')) || null
  const topics = params.get('view') === 'topics'
  const soon = params.has('soon')
  const stats = practiceStats(store[mode])

  const go = (next: { slug?: string | null; level?: number | null; topics?: boolean; soon?: boolean }) => {
    // From the address and not from the last drawing, which a quick second click would be ahead of
    const p = new URLSearchParams(window.location.search)
    const set = (key: string, value: string | number | null) => (value ? p.set(key, String(value)) : p.delete(key))
    if (next.slug !== undefined) set('topic', next.slug)
    if (next.level !== undefined) set('hsk', next.level)
    if (next.soon !== undefined) set('soon', next.soon ? 1 : null)
    set('view', next.topics ? 'topics' : null)
    setParams(p)
    window.scrollTo(0, 0)
  }

  // Lessons that already have a transcript come first. The others show only on request, or when the learner waits for them
  const ready = (id: string) => Number(id in TRANSCRIPTS)
  const categories = CATEGORIES.map((c) => ({ ...c, lessons: c.lessons.filter((l) => soon || ready(l.id) || store.favorites.includes(l.id)) }))
    .filter((c) => c.lessons.length || c.slug === slug)
  const sections = categories.filter((c) => !slug || c.slug === slug)
    .map((c) => ({
      ...c,
      lessons: c.lessons.filter((l) => !level || l.hsk === level).sort((a, b) => ready(b.id) - ready(a.id)),
    }))
    .filter((c) => c.lessons.length)
  // Few lessons are ready so far, so one list serves better than a heading for each
  const together = sections.flatMap((c) => c.lessons).sort((a, b) => ready(b.id) - ready(a.id) || a.hsk - b.hsk)
  const own = slug || topics ? [] : store.videos.flatMap((v) => (v.lesson && (!level || v.lesson.hsk === level) ? v.lesson : []))

  return (
    <div className="wide">
      <div className="lib-head">
        <header className="lib-title">
          <span className="lib-icon"><Icon size={16} /></span>
          <div>
            <h1>{title}</h1>
            <p>{sub}</p>
          </div>
          <ul className="lib-stats">
            <li><BookOpen size={14} /> <b>{stats.active}</b> đang học</li>
            <li><CircleCheck size={14} className="ok" /> <b>{stats.completed}</b> đã hoàn thành</li>
            <li><TrendingUp size={14} /> <b>{stats.average}%</b> trung bình</li>
          </ul>
          <button className="btn outline" aria-pressed={topics} onClick={() => go({ slug: null, topics: !topics })}>
            {topics ? <List size={14} /> : <LayoutGrid size={14} />} {topics ? 'Xem bài học' : 'Xem chủ đề'}
          </button>
        </header>
      </div>
      <div className="lib-filters">
        <div className="pills solid small" role="group" aria-label="Lọc theo cấp độ">
          <button aria-pressed={!level} onClick={() => go({ level: null })}>Tất cả cấp độ</button>
          {LEVELS.map((l) => (
            <button key={l} aria-pressed={level === l} onClick={() => go({ level: l })}>HSK {l}</button>
          ))}
        </div>
        <Toggle label="Hiện bài sắp có" checked={soon} onChange={(v) => go({ topics, soon: v })} />
        <PickMenu label="Lọc theo chủ đề" value={slug ?? ''} onChange={(v) => go({ slug: v || null })}
          options={[{ value: '', label: 'Tất cả chủ đề' }, ...categories.map((c) => ({ value: c.slug, label: c.title, count: c.lessons.length }))]} />
      </div>

      <div className="lib-body">
        {topics ? (
          <div className="lessons">
            {sections.map((c) => (
              <button key={c.slug} className="topic" onClick={() => go({ slug: c.slug })}>
                <Cover hue={c.lessons[0].hue} emoji={c.lessons[0].emoji} />
                <span><strong>{c.title}</strong><small>{c.lessons.length} bài học</small></span>
              </button>
            ))}
          </div>
        ) : (
          <Later instead={<section className="block"><LessonsLater /></section>}>
            {own.length > 0 && (
              <section className="block">
                <div className="head"><h2>Video của bạn</h2><span className="count">{own.length}</span></div>
                <div className="lessons">{own.map((l) => <LessonCard key={l.id} lesson={l} mode={mode} />)}</div>
              </section>
            )}
            {!soon && !slug && together.length > 0 && (
              <section className="block">
                <div className="head"><h2>Bài học</h2><span className="count">{together.length}</span></div>
                <div className="lessons">{together.map((l) => <LessonCard key={l.id} lesson={l} mode={mode} />)}</div>
              </section>
            )}
            {soon && !slug && !level && (
              <section className="block">
                <div className="head"><h2>Bài học mới</h2></div>
                <Carousel label="Bài học mới" perView={5}>
                  {NEW_LESSONS.map((l) => <LessonCard key={l.id} lesson={l} compact mode={mode} />)}
                </Carousel>
              </section>
            )}
            {(soon || slug) && sections.map((c) => (
              <section className="block" key={c.slug}>
                <div className="head">
                  <h2>{c.title}{c.hanzi && <> - <span lang="zh-CN">{c.hanzi}</span></>}</h2>
                  <span className="count">{c.lessons.length}</span>
                  {!slug && <button className="more-btn" aria-label={`Xem thêm ${c.title}`} onClick={() => go({ slug: c.slug })}>Xem thêm</button>}
                </div>
                <div className="lessons">{c.lessons.map((l) => <LessonCard key={l.id} lesson={l} mode={mode} />)}</div>
              </section>
            ))}
          </Later>
        )}
        {!sections.length && !own.length && (
          <div className="empty">
            <SearchX size={28} />
            <p>{!level ? 'Chủ đề này chưa có bài nào.' : slug ? `Chưa có bài HSK ${level} trong chủ đề này.` : `Chưa có bài HSK ${level}.`}</p>
            <button className="btn outline" onClick={() => go({ slug: null, level: null })}>Xóa bộ lọc</button>
          </div>
        )}
      </div>
    </div>
  )
}
