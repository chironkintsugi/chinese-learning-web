import { useState } from 'react'
import { Check, History, Mic, Plus, SearchX, Sparkles, Speech, Trash2 } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import ConfirmDialog from '../components/ConfirmDialog'
import Cover from '../components/Cover'
import ScenarioDialog from '../components/ScenarioDialog'
import { hskLabel, SCENARIOS, type Scenario } from '../scenarios'
import { locale } from '../i18n'
import { useStore } from '../store'
import { useToast } from '../toast'

const LEVELS = [1, 2, 3, 4, 5, 6, 7]

function ScenarioCard({ s, onRemove }: { s: Scenario; onRemove?: () => void }) {
  const { talks } = useStore()
  return (
    <article className="scenario">
      <Link to={`/speaking/${s.id}`}>
        <Cover hue={s.hue} emoji={s.emoji} hanzi={s.partner} />
        <span className="chip level">{hskLabel(s.hsk)}</span>
        <div><h3>{s.title}</h3><p>{s.context}</p>{talks.some((t) => t.scenarioId === s.id) && <small className="c-done"><Check size={13} strokeWidth={3} /> Đã luyện</small>}</div>
      </Link>
      {onRemove && <button className="icon-btn" aria-label={`Xóa ${s.title}`} onClick={onRemove}><Trash2 size={14} /></button>}
    </article>
  )
}

function TalkHistory() {
  const { talks } = useStore()
  if (!talks.length) return <div className="empty"><History size={28} /><p>Chưa có buổi luyện nói nào. Chọn một kịch bản để bắt đầu.</p></div>
  return (
    <ul className="talks">
      {talks.map((t) => (
        <li key={t.id}>
          <details>
            <summary>
              <span className="grow"><b>{t.title}</b><small>{new Date(t.at).toLocaleString(locale, { dateStyle: 'medium', timeStyle: 'short' })} · {t.lines.filter((l) => l.me).length} lượt nói</small></span>
              <small>Từ gợi ý đã dùng <b>{t.used}/{t.total}</b></small>
            </summary>
            <div className="talk-log" lang="zh-CN">
              {t.lines.map((l, i) => <p key={i}><b>{l.me ? 'Bạn' : t.partner}:</b> {l.text}</p>)}
            </div>
          </details>
        </li>
      ))}
    </ul>
  )
}

export default function Speaking() {
  const { scenarios, removeScenario, restoreScenario } = useStore()
  const toast = useToast()
  const [params, setParams] = useSearchParams()
  const [creating, setCreating] = useState(false)
  const [removing, setRemoving] = useState<Scenario | null>(null)
  const past = params.get('view') === 'history'
  const level = Number(params.get('hsk')) || null
  const list = SCENARIOS.filter((s) => !level || s.hsk === level)

  const remove = (x: Scenario) => {
    const at = scenarios.findIndex((s) => s.id === x.id)
    removeScenario(x.id)
    toast({ text: 'Đã xóa kịch bản', item: x.title, undo: () => restoreScenario(x, at) })
  }

  return (
    <>
      <header className="hero speaking-hero">
        <span className="tile gray big"><Speech size={24} /></span>
        <div className="grow">
          <h1>Luyện nói</h1>
          <p>Luyện nói tiếng Trung trong các tình huống thực tế</p>
        </div>
        <div className="row hero-actions">
          <div className="seg" role="group" aria-label="Chế độ xem">
            <button aria-pressed={!past} onClick={() => setParams({})}><Mic size={14} /> Kịch bản</button>
            <button aria-pressed={past} onClick={() => setParams({ view: 'history' })}><History size={14} /> Lịch sử</button>
          </div>
        </div>
      </header>

      {past ? <TalkHistory /> : (
        <>
          <div className="row between title-row">
            <h2><Sparkles size={16} /> Kịch bản của tôi</h2>
            <button className="btn dashed" onClick={() => setCreating(true)}><Plus size={14} /> Tạo mới</button>
          </div>
          {scenarios.length ? (
            <div className="scenarios">{scenarios.map((s) => <ScenarioCard key={s.id} s={s} onRemove={() => setRemoving(s)} />)}</div>
          ) : (
            <button className="create-box" onClick={() => setCreating(true)}>
              <span className="round-icon"><Sparkles size={20} /></span>
              <b>Tạo kịch bản tùy chỉnh đầu tiên</b>
              <small>Tự soạn tình huống và câu thoại bạn muốn luyện</small>
            </button>
          )}

          <div className="title-row"><h2>Tất cả kịch bản</h2></div>
          <div className="pills solid" role="group" aria-label="Lọc theo cấp độ">
            <button aria-pressed={!level} onClick={() => setParams({})}>Tất cả</button>
            {LEVELS.map((l) => <button key={l} aria-pressed={level === l} onClick={() => setParams({ hsk: String(l) })}>{l === 7 ? 'HSK 7-9' : `HSK ${l}`}</button>)}
          </div>
          {list.length
            ? <div className="scenarios">{list.map((s) => <ScenarioCard key={s.id} s={s} />)}</div>
            : <div className="empty"><SearchX size={28} /><p>Chưa có kịch bản ở cấp này.</p></div>}
        </>
      )}
      {creating && <ScenarioDialog onClose={() => setCreating(false)} />}
      {removing && (
        <ConfirmDialog title="Xóa kịch bản này?" item={removing.title} action="Xóa kịch bản" danger run={() => remove(removing)} onClose={() => setRemoving(null)}>
          <p>Tình huống và câu thoại bạn đã soạn sẽ bị xóa trên mọi thiết bị. Lịch sử các buổi luyện vẫn được giữ.</p>
        </ConfirmDialog>
      )}
    </>
  )
}
