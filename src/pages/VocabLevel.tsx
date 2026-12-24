import { useState } from 'react'
import { ArrowLeft, BookOpen, ChevronDown, Gamepad2, Play } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { progressOf } from '../srs'
import { useStore } from '../store'
import { LEVELS } from '../vocab'
import ComingSoon from './ComingSoon'

const FILTERS = [
  { key: 'all', label: 'Tất cả' },
  { key: 'fresh', label: 'Chưa học' },
  { key: 'learning', label: 'Đang học' },
  { key: 'done', label: 'Đã thuộc' },
] as const

export default function VocabLevel() {
  const { slug } = useParams()
  const { cards } = useStore()
  const [filter, setFilter] = useState<(typeof FILTERS)[number]['key']>('all')
  const [open, setOpen] = useState(true)
  const level = LEVELS.find((l) => l.slug === slug && l.words.length)
  if (!level) return <ComingSoon title="Không tìm thấy bộ từ" missing />

  const all = progressOf(level.words, cards)
  const parts = level.parts
    .map((p) => ({ ...p, ...progressOf(p.words, cards) }))
    .filter((p) =>
      filter === 'all' || (filter === 'fresh' ? p.learned === 0
        : filter === 'done' ? p.mastered === p.words.length : p.learned > 0 && p.mastered < p.words.length))

  return (
    <div className="mid">
      <Link className="back" to="/vocabulary"><ArrowLeft size={14} /> Quay lại danh sách</Link>
      <header className="level-head">
        <span className="tile gray big"><BookOpen size={26} /></span>
        <div className="grow">
          <h1>HSK{level.level}</h1>
          <p>Từ vựng HSK{level.level} kèm nghĩa tiếng Việt</p>
          <p className="small">{level.parts.length} bộ từ <i>•</i> {level.words.length} từ</p>
        </div>
        <Link className="btn outline tall" to={`/games?set=${level.slug}`}><Gamepad2 size={16} /> Trò chơi</Link>
      </header>

      <div className="card-box column">
        <div className="level-progress"><span>{all.percent}% đã thuộc</span><span><i className="c-done">{all.mastered} đã thuộc</i> <i className="c-learning">{all.learned} đã học</i></span></div>
        <progress max={level.words.length} value={all.mastered} aria-label="Tiến độ cả cấp" />
      </div>

      <h2 className="section-title">Bộ từ vựng</h2>
      <div className="pills solid small" role="group" aria-label="Lọc bộ từ">
        {FILTERS.map((f) => <button key={f.key} aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>{f.label}</button>)}
      </div>

      <button className="group-head" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="tag-hsk">HSK{level.level}</span> <b>HSK {level.level}</b>
        <small>{level.parts.length} bộ · {level.words.length} từ</small>
        <small className="push">{all.percent}%</small> <ChevronDown size={16} />
      </button>
      {open && (parts.length ? (
        <ul className="parts">
          {parts.map((p) => (
            <li key={p.n} className="card-box column">
              <div className="row part-top"><span className="tile gray"><b>{p.n}</b></span><div><b>Phần {p.n}</b><small>{p.words.length} từ</small></div></div>
              <progress max={p.words.length} value={p.mastered} aria-label={`Tiến độ phần ${p.n}`} />
              <small className="counts"><i className="c-done">{p.mastered} đã thuộc</i> <i className="c-learning">{p.learning} đang học</i> <i>{p.fresh} mới</i></small>
              <Link className="btn gray" to={`/vocabulary/${level.slug}-${p.n}/practice`} aria-label={`Bắt đầu luyện tập phần ${p.n}`}><Play size={14} /> {p.learned ? 'Tiếp tục luyện tập' : 'Bắt đầu luyện tập'}</Link>
            </li>
          ))}
        </ul>
      ) : <div className="empty"><p>Chưa có bộ từ nào ở nhóm này.</p></div>)}
    </div>
  )
}
