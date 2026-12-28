import { useEffect, useState } from 'react'
import { ArrowLeft, BookOpen, ChevronDown, Gamepad2, List, Play } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { progressOf } from '../srs'
import { useStore } from '../store'
import { LEVELS, loadLevels } from '../vocab'
import ComingSoon from './ComingSoon'

const FILTERS = [
  { key: 'all', label: 'Tất cả' },
  { key: 'fresh', label: 'Chưa học' },
  { key: 'learning', label: 'Đang học' },
  { key: 'done', label: 'Đã thuộc' },
] as const

/** With more sets than this, each topic folds. */
const MANY = 30

export default function VocabLevel() {
  const { slug } = useParams()
  const { cards } = useStore()
  const [filter, setFilter] = useState<(typeof FILTERS)[number]['key']>('all')
  const [toggled, setToggled] = useState<Record<string, boolean>>({})
  const level = LEVELS.find((l) => l.slug === slug && l.words.length)
  // Ahead of time, for the set about to be chosen; the practice page tries again and tells of problems
  useEffect(() => { if (level) loadLevels([level.level]).catch(() => {}) }, [level])
  if (!level) return <ComingSoon title="Không tìm thấy bộ từ" missing />

  const all = progressOf(level.words, cards)
  const parts = level.parts
    .map((p) => ({ ...p, ...progressOf(p.words, cards) }))
    .filter((p) =>
      filter === 'all' || (filter === 'fresh' ? p.learned === 0
        : filter === 'done' ? p.mastered === p.words.length : p.learned > 0 && p.mastered < p.words.length))

  const topics = level.parts.length > MANY ? [...new Set(parts.map((p) => p.topic))] : ['']
  const next = (parts.find((p) => p.fresh) ?? parts[0])?.topic
  const groups = topics.map((topic) => {
    const own = topic ? parts.filter((p) => p.topic === topic) : parts
    const words = own.flatMap((p) => p.words)
    return { topic, parts: own, words: words.length, percent: progressOf(words, cards).percent, open: toggled[topic] ?? (!topic || topic === next) }
  })

  return (
    <div className="mid">
      <Link className="back" to="/vocabulary"><ArrowLeft size={14} /> Quay lại danh sách</Link>
      <header className="level-head">
        <span className="tile gray big"><BookOpen size={26} /></span>
        <div className="grow">
          <h1>{level.name} <span className="tag-hsk">HSK 3.0</span></h1>
          <p>Từ vựng {level.name} kèm nghĩa tiếng Việt</p>
          <p className="small">{level.parts.length} bộ từ <i>•</i> {level.words.length} từ</p>
        </div>
        <div className="row end wrap">
          <Link className="btn outline tall" to={`/vocabulary/${level.slug}/words`}><List size={16} /> Xem tất cả từ</Link>
          <Link className="btn outline tall" to={`/games?set=${level.slug}`}><Gamepad2 size={16} /> Trò chơi</Link>
        </div>
      </header>

      <div className="card-box column">
        <div className="level-progress"><span>{all.percent}% đã thuộc</span><span><i className="c-done">{all.mastered} đã thuộc</i> <i className="c-learning">{all.learned} đã học</i></span></div>
        <progress max={level.words.length} value={all.mastered} aria-label="Tiến độ cả cấp" />
      </div>

      <h2 className="section-title">Bộ từ vựng</h2>
      <div className="pills solid small" role="group" aria-label="Lọc bộ từ">
        {FILTERS.map((f) => <button key={f.key} aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>{f.label}</button>)}
      </div>

      {parts.length ? groups.map((g) => (
        <section key={g.topic}>
          <button className="group-head" aria-expanded={g.open} onClick={() => setToggled({ ...toggled, [g.topic]: !g.open })}>
            <b>{g.topic || level.name}</b>
            <small>{g.parts.length} bộ · {g.words} từ</small>
            <small className="push">{g.percent}%</small> <ChevronDown size={16} />
          </button>
          {g.open && (
            <ul className="parts">
              {g.parts.map((p) => (
                <li key={p.n} className="card-box column">
                  <div className="row part-top"><span className="tile gray"><b>{p.n}</b></span><div><b>{p.topic}</b><small>{`Phần ${p.n} · ${p.words.length} từ`}</small></div></div>
                  <progress max={p.words.length} value={p.mastered} aria-label={`Tiến độ phần ${p.n}`} />
                  <small className="counts"><i className="c-done">{p.mastered} đã thuộc</i> <i className="c-learning">{p.learning} đang học</i> <i>{p.fresh} mới</i></small>
                  <div className="row even">
                    <Link className="btn outline" to={`/vocabulary/${level.slug}-${p.n}/words`} aria-label={`Xem từ phần ${p.n}`}><List size={14} /> Xem từ</Link>
                    <Link className="btn gray" to={`/vocabulary/${level.slug}-${p.n}/practice`} aria-label={`Luyện tập phần ${p.n}`}><Play size={14} /> Luyện tập</Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      )) : <div className="empty"><p>Chưa có bộ từ nào ở nhóm này.</p></div>}
    </div>
  )
}
