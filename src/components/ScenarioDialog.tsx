import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { isHanzi } from '../speech'
import { useStore } from '../store'
import Modal from './Modal'
import PickMenu from './PickMenu'

const MAX_TURNS = 8
const hasHanzi = (s: string) => [...s].some(isHanzi)

export default function ScenarioDialog({ onClose }: { onClose: () => void }) {
  const { addScenario } = useStore()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [context, setContext] = useState('')
  const [partner, setPartner] = useState('')
  const [hsk, setHsk] = useState(1)
  const [turns, setTurns] = useState([{ say: '', hints: '' }, { say: '', hints: '' }])
  const [error, setError] = useState('')

  const edit = (i: number, part: Partial<(typeof turns)[number]>) => {
    setTurns(turns.map((t, j) => (j === i ? { ...t, ...part } : t)))
    setError('')
  }
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const filled = turns.filter((t) => t.say.trim() || t.hints.trim())
    if (!title.trim()) return setError('Hãy đặt tên cho tình huống.')
    if (!filled.length || !filled.every((t) => hasHanzi(t.say))) return setError('Mỗi lượt cần một câu của đối tác viết bằng chữ Hán.')
    const id = `rieng-${Date.now()}`
    addScenario({
      id, custom: true, title: title.trim(), hsk, emoji: '✨', hue: (Date.now() / 1000) % 360,
      context: context.trim() || 'Kịch bản do bạn tự soạn.',
      partner: partner.trim() || '小明', role: 'đối tác trong kịch bản của bạn',
      turns: filled.map((t) => ({
        say: t.say.trim(), vi: '', sample: '',
        hints: t.hints.split(/[,，、;]/).map((h) => h.trim()).filter(hasHanzi).slice(0, 5).map((h) => [h, '']),
      })),
      close: ['好，今天就聊到这儿，再见！', 'Được rồi, hôm nay nói chuyện đến đây thôi, tạm biệt!'],
    })
    onClose()
    navigate(`/speaking/${id}`)
  }

  return (
    <Modal label="Tạo kịch bản" onClose={onClose} className="wide-modal">
      <form onSubmit={submit}>
        <h2>Tạo kịch bản</h2>
        <label>Tên tình huống<input autoFocus value={title} onChange={(e) => { setTitle(e.target.value); setError('') }} placeholder="Ví dụ: Đặt vé tàu đi Thượng Hải" /></label>
        <label>Bối cảnh (không bắt buộc)<input value={context} onChange={(e) => setContext(e.target.value)} placeholder="Bạn ở đâu, muốn làm gì?" /></label>
        <div className="two">
          <label>Tên đối tác<input value={partner} onChange={(e) => setPartner(e.target.value)} placeholder="小明" /></label>
          <div className="pick-field">
            <span aria-hidden="true">Cấp độ</span>
            <PickMenu className="set-picker" label="Cấp độ" value={String(hsk)} onChange={(v) => setHsk(+v)} options={[1, 2, 3, 4, 5, 6, 7].map((l) => ({ value: String(l), label: l === 7 ? 'HSK 7-9' : `HSK ${l}` }))} />
          </div>
        </div>
        {turns.map((t, i) => (
          <fieldset key={i}>
            <legend>Lượt {i + 1}</legend>
            <input lang="zh-CN" aria-label={`Câu của đối tác, lượt ${i + 1}`} value={t.say} onChange={(e) => edit(i, { say: e.target.value })} placeholder="Đối tác nói, ví dụ: 你要去哪儿？" />
            <input lang="zh-CN" aria-label={`Từ gợi ý, lượt ${i + 1}`} value={t.hints} onChange={(e) => edit(i, { hints: e.target.value })} placeholder="Từ gợi ý cho bạn, cách nhau bằng dấu phẩy" />
            {turns.length > 1 && <button type="button" className="icon-btn" aria-label={`Xóa lượt ${i + 1}`} onClick={() => setTurns(turns.filter((_, j) => j !== i))}><Trash2 size={14} /></button>}
          </fieldset>
        ))}
        {turns.length < MAX_TURNS && <button type="button" className="btn dashed" onClick={() => setTurns([...turns, { say: '', hints: '' }])}><Plus size={14} /> Thêm lượt</button>}
        {error && <p className="error" role="alert">{error}</p>}
        <div className="row end">
          <button type="button" className="btn outline tall" onClick={onClose}>Huỷ</button>
          <button className="btn white tall">Tạo và luyện ngay</button>
        </div>
      </form>
    </Modal>
  )
}
