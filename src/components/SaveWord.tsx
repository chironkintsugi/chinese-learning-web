import { useState } from 'react'
import { Bookmark, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { FREE_WORDS, useStore, type SavedWord } from '../store'
import { useToast } from '../toast'
import Modal from './Modal'

/** Button that saves a word to one or more lists. */
export default function SaveWord({ word, label }: { word: SavedWord; label?: boolean }) {
  const { lists, savedIds, canSave, addList, toggleWord } = useStore()
  const toast = useToast()
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const saved = savedIds.has(word.id)
  const allowed = canSave(word.id)
  const create = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !allowed) return
    addList(`${Date.now()}`, name.trim(), [word])
    toast({ text: 'Đã lưu vào', item: name.trim() })
    setName('')
  }
  const toggle = (id: string, list: string, inside: boolean) => {
    toggleWord(id, word)
    toast({ text: inside ? 'Đã bỏ khỏi' : 'Đã lưu vào', item: list })
  }
  return (
    <>
      <button className={label ? 'btn outline' : 'save-icon'} aria-pressed={saved} aria-label={`Lưu ${word.id} vào danh sách từ`} onClick={() => setOpen(true)}>
        <Bookmark size={label ? 15 : 14} fill={saved ? 'currentColor' : 'none'} />{label && (saved ? ' Đã lưu' : ' Lưu từ')}
      </button>
      {open && (
        <Modal label="Lưu vào danh sách từ" onClose={() => setOpen(false)}>
          <h2>Lưu vào danh sách từ</h2>
          <p><b lang="zh-CN" className="save-word">{word.id}</b> <span className="muted">{word.pinyin}</span></p>
          {lists.length > 0 && (
            <ul className="save-lists">
              {lists.map((l) => {
                const inside = l.words.some((w) => w.id === word.id)
                return (
                  <li key={l.id}><label className="check"><input type="checkbox" checked={inside} disabled={!inside && !allowed} onChange={() => toggle(l.id, l.name, inside)} /> <span className="grow" translate="no">{l.name}</span> <small>{l.words.length} từ</small></label></li>
                )
              })}
            </ul>
          )}
          {allowed ? (
            <form className="inline-form" onSubmit={create}>
              <input value={name} onChange={(e) => setName(e.target.value)} aria-label="Tên danh sách mới" placeholder="Tên danh sách mới" maxLength={60} />
              <button className="btn white tall" disabled={!name.trim()}><Plus size={14} /> Tạo và lưu</button>
            </form>
          ) : <p className="error">Gói miễn phí lưu được {FREE_WORDS} từ. <Link className="link" to="/premium">Nâng cấp Premium</Link></p>}
        </Modal>
      )}
    </>
  )
}
