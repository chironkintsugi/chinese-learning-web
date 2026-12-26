import { useState } from 'react'
import { ArrowLeft, Book, BookA, GraduationCap, Pencil, Play, Plus, Repeat, Trash2, Volume2 } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ConfirmDialog from '../components/ConfirmDialog'
import Modal from '../components/Modal'
import { useSpeaker } from '../speech'
import { isMastered, progressOf } from '../srs'
import { useStore, type SavedWord } from '../store'
import { useToast } from '../toast'
import ComingSoon from './ComingSoon'

function NameDialog({ title, initial = '', onSave, onClose }: { title: string; initial?: string; onSave: (name: string) => void; onClose: () => void }) {
  const [name, setName] = useState(initial)
  return (
    <Modal label={title} onClose={onClose}>
      <form onSubmit={(e) => { e.preventDefault(); if (name.trim()) onSave(name.trim()) }}>
        <h2>{title}</h2>
        <label>Tên danh sách<input autoFocus value={name} onChange={(e) => setName(e.target.value)} maxLength={60} placeholder="Ví dụ: Từ vựng du lịch" /></label>
        <div className="row end">
          <button type="button" className="btn outline tall" onClick={onClose}>Huỷ</button>
          <button className="btn white tall" disabled={!name.trim()}>Lưu</button>
        </div>
      </form>
    </Modal>
  )
}

export default function WordLists() {
  const { lists, cards, addList } = useStore()
  const [creating, setCreating] = useState(false)
  const navigate = useNavigate()
  const toast = useToast()
  const create = (name: string) => {
    const id = `${Date.now()}`
    addList(id, name)
    toast({ text: 'Đã tạo danh sách', item: name })
    navigate(`/word-lists/${id}`)
  }
  return (
    <div className="wide lists">
      <h1 className="sr-only">Danh sách từ</h1>
      <div className="row between lists-bar">
        <button className="btn white tall" onClick={() => setCreating(true)}><Plus size={16} /> Tạo danh sách từ</button>
        <div className="row end">
          <Link className="btn outline tall" to="/vocabulary/review/practice"><Repeat size={16} /> Ôn tập</Link>
          <Link className="btn outline tall" to="/vocabulary/learned"><GraduationCap size={16} /> Đã học</Link>
        </div>
      </div>
      {lists.length ? (
        <ul className="list-grid">
          {lists.map((l) => {
            const p = progressOf(l.words, cards)
            return (
              <li key={l.id}>
                <Link className="level-card" to={`/word-lists/${l.id}`}>
                  <div className="level-top"><span className="tile gray"><Book size={20} /></span><div><h2 translate="no">{l.name}</h2><small>{l.words.length} từ</small></div></div>
                  <p className="preview" lang="zh-CN">{l.words.slice(0, 8).map((w) => w.id).join('、') || '—'}</p>
                  <div className="level-progress"><span>{p.percent}% đã thuộc</span><b>{p.mastered}/{l.words.length}</b></div>
                  <progress max={l.words.length || 1} value={p.mastered} aria-label="Tiến độ" />
                </Link>
              </li>
            )
          })}
        </ul>
      ) : (
        <div className="nothing">
          <span className="nothing-icon"><Book size={30} /></span>
          <h2>Chưa có danh sách từ nào</h2>
          <p>Tạo danh sách từ đầu tiên để bắt đầu lưu và học từ vựng mới.</p>
          <button className="btn outline tall" onClick={() => setCreating(true)}><Plus size={16} /> Tạo danh sách từ</button>
        </div>
      )}
      {creating && <NameDialog title="Tạo danh sách từ" onSave={create} onClose={() => setCreating(false)} />}
    </div>
  )
}

export function WordListPage() {
  const { id } = useParams()
  const { lists, cards, renameList, removeList, restoreList, toggleWord, restoreWord } = useStore()
  const [renaming, setRenaming] = useState(false)
  const [removing, setRemoving] = useState(false)
  const speaker = useSpeaker(() => {})
  const navigate = useNavigate()
  const toast = useToast()
  const list = lists.find((l) => l.id === id)
  if (!list) return <ComingSoon title="Không tìm thấy danh sách từ" missing />

  const remove = () => {
    const at = lists.indexOf(list)
    removeList(list.id)
    navigate('/word-lists')
    toast({ text: 'Đã xóa danh sách', item: list.name, undo: () => restoreList(list, at) })
  }
  const removeWord = (w: SavedWord) => {
    const at = list.words.indexOf(w)
    toggleWord(list.id, w)
    toast({ text: 'Đã bỏ khỏi danh sách:', item: w.id, undo: () => restoreWord(list.id, w, at) })
  }
  const rename = (name: string) => {
    renameList(list.id, name)
    setRenaming(false)
    toast({ text: 'Đã đổi tên thành', item: name })
  }
  return (
    <div className="mid">
      <Link className="back" to="/word-lists"><ArrowLeft size={14} /> Quay lại danh sách</Link>
      <header className="level-head">
        <span className="tile gray big"><Book size={26} /></span>
        <div className="grow"><h1 translate="no">{list.name}</h1><p>{list.words.length} từ</p></div>
        <div className="row end wrap">
          <button className="btn outline tall" onClick={() => setRenaming(true)}><Pencil size={14} /> Đổi tên</button>
          <button className="btn outline tall" onClick={() => setRemoving(true)}><Trash2 size={14} /> Xóa</button>
          {list.words.length > 0 && <Link className="btn white tall" to={`/vocabulary/list-${list.id}/practice`}><Play size={14} /> Luyện tập</Link>}
        </div>
      </header>
      {list.words.length ? (
        <>
          <ul className="word-list">
            {list.words.map((w) => (
              <li key={w.id}>
                <button className="icon-btn" aria-label={`Nghe ${w.id}`} onClick={() => speaker.speak(w.id, 0.8)}><Volume2 size={16} /></button>
                <Link to={`/dictionary?q=${encodeURIComponent(w.id)}`}><b lang="zh-CN">{w.id}</b></Link>
                <span className="muted">{w.pinyin}</span><span className="grow clip" translate="no">{w.vi}</span>
                {cards[w.id] && <small>{isMastered(cards[w.id]) ? <i className="c-done">Đã thuộc</i> : <i className="c-learning">Đang học</i>}</small>}
                <button className="icon-btn" aria-label={`Bỏ ${w.id} khỏi danh sách`} onClick={() => removeWord(w)}><Trash2 size={14} /></button>
              </li>
            ))}
          </ul>
          <Link className="btn dashed add-more" to="/dictionary"><Plus size={14} /> Thêm từ bằng từ điển</Link>
        </>
      ) : (
        <div className="nothing">
          <span className="nothing-icon"><BookA size={30} /></span>
          <h2>Danh sách này chưa có từ</h2>
          <p>Tra một từ trong từ điển rồi nhấn Lưu từ.</p>
          <Link className="btn outline tall" to="/dictionary">Mở từ điển</Link>
        </div>
      )}
      {removing && (
        <ConfirmDialog title="Xóa danh sách này?" item={list.name} action="Xóa danh sách" danger run={remove} onClose={() => setRemoving(false)}>
          <p>{list.words.length ? `Danh sách cùng ${list.words.length} từ trong đó sẽ bị xóa trên mọi thiết bị. Lịch ôn của các từ vẫn được giữ.` : 'Danh sách này chưa có từ nào.'}</p>
        </ConfirmDialog>
      )}
      {renaming && <NameDialog title="Đổi tên danh sách" initial={list.name} onClose={() => setRenaming(false)} onSave={rename} />}
    </div>
  )
}
