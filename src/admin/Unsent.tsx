import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAccount } from '../account'
import { useToast } from '../toast'
import { When } from './Colleague'
import type { AnyDraft, DraftStore } from './drafts'

export const Title = ({ children }: { children: string }) => (children.trim() ? <b lang="zh-CN" translate="no">{children}</b> : <b>Bài chưa có tiêu đề</b>)

/** What was written here and never reached the server. */
export default function Unsent<D extends AnyDraft>({ drafts: store, path }: { drafts: DraftStore<D>; path: string }) {
  const { user } = useAccount()
  const toast = useToast()
  const [, redraw] = useState(0)
  const drafts = store.list(user!.id).filter((d) => !d.version)
  if (!drafts.length) return null
  const remove = (draft: (typeof drafts)[number]) => {
    store.drop(user!.id, draft.id)
    redraw((n) => n + 1)
    toast({ text: 'Đã bỏ bài chưa lưu', undo: () => { store.keep(user!.id, draft.id, draft, draft.at); redraw((n) => n + 1) } })
  }
  return (
    <section className="staff-unsent">
      <div className="head"><h2>Chưa lưu lên máy chủ</h2></div>
      <p className="muted">Những bài này chỉ có trên trình duyệt này. Mở bài rồi bấm Lưu để không bị mất.</p>
      <ul className="staff-list">
        {drafts.map((d) => (
          <li key={d.id}>
            <div className="grow staff-name"><Title>{d.title}</Title><small><When at={d.at} /></small></div>
            <Link className="btn outline" to={`${path}/${d.id}`}>Viết tiếp</Link>
            <button className="icon-btn" aria-label="Bỏ bài chưa lưu" onClick={() => remove(d)}><Trash2 size={16} /></button>
          </li>
        ))}
      </ul>
    </section>
  )
}
