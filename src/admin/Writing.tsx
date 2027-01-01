import type { ReactNode, Ref } from 'react'
import { Check, Circle, CircleCheck, CircleHelp, FileX, Info, Lock } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { countHanzi, type Rights } from '@schinese/shared'
import { useAccount } from '../account'
import Modal from '../components/Modal'
import Nothing from '../components/Nothing'
import PageHeader from '../components/PageHeader'
import PickMenu from '../components/PickMenu'
import { newId } from '../sync'
import { LEVELS } from '../vocab'
import { decode, pinyinFits, type Line } from './article-text'
import { ColleagueName, When } from './Colleague'
import type { AnyDraft } from './drafts'
import type { Kind, Saved } from './use-writing'

// The parts that the editors of articles and lessons share.

/** So many sentences are drawn at first, and so many more each time. */
export const PART = 50
/** Many times the longest article with its translation. */
const LARGEST_FILE = 1_000_000

const RIGHTS: Record<Rights, { label: string; text: string }> = {
  own: { label: 'Bài tự viết', text: 'Ở ô nguồn, ghi tên người viết hoặc tên trang của bạn.' },
  permission: { label: 'Được tác giả cho phép', text: 'Ở ô nguồn, ghi tên tác giả hoặc nơi đăng. Hãy giữ lại lời cho phép.' },
  license: { label: 'Giấy phép mở', text: 'Ở ô nguồn, ghi cả tác giả và tên giấy phép, ví dụ CC BY 4.0.' },
}

const oneLine = (s: string) => s.replace(/\s*[\r\n]+\s*/g, ' ')

/** Text of a file, or why it cannot be used. */
export async function readText(file: File, unreadable: string): Promise<{ text: string } | { problem: string }> {
  if (file.size > LARGEST_FILE) return { problem: 'File quá lớn. Mỗi bài tối đa 10.000 chữ Hán.' }
  const text = await file.arrayBuffer().then((b) => decode(new Uint8Array(b)), () => null)
  return text === null ? { problem: unreadable } : { text }
}

export function Lost({ lost }: { lost: string[] }) {
  if (!lost.length) return null
  return <p className="error"><span>Chưa dùng được, vì không có chữ Hán và không nằm dưới câu tiếng Trung nào:</span> <b translate="no">{lost.slice(0, 3).join(' / ')}{lost.length > 3 && ' …'}</b></p>
}
export const PinyinLeftOut = () => <p className="notice"><Info size={16} /> <span>Các dòng chỉ có phiên âm được bỏ qua, vì máy tự tạo phiên âm. Bạn sửa được ở phần Từng câu.</span></p>

type SentencesProps<L extends Line> = {
  lines: L[]; readOnly: boolean; change: (i: number, line: L, field: string) => void; shown: number; onMore: () => void
  hint: ReactNode
  /** Stands above the pinyin. */
  extra?: (line: L, i: number) => ReactNode
  /** Instead of characters that can only be read. */
  characters?: (line: L, i: number) => ReactNode
  /** The sentence that tools work on. */
  chosen?: number
  onChoose?: (i: number) => void
  list?: Ref<HTMLOListElement>
  /** Somebody has looked at the draft of the AI. */
  onSeen?: (i: number) => void
}
/** Sentence by sentence, to correct pinyin and translations. */
export function Sentences<L extends Line>({ lines, readOnly, change, shown, onMore, hint, extra, characters, chosen, onChoose, list, onSeen }: SentencesProps<L>) {
  if (!lines.length) return <Nothing icon={Info} text="Chưa có câu nào. Hãy dán bài ở phần Văn bản trước." />
  return (
    <>
      {!readOnly && <div className="muted small-text">{hint}</div>}
      <ol className="staff-sentences" ref={list}>
        {lines.slice(0, shown).map((l, i) => {
          const wrong = l.pinyin !== null && !pinyinFits(l)
          return (
            <li key={i} className={l.para && 'is-para'} aria-current={i === chosen || undefined} onFocus={() => onChoose?.(i)} onClick={() => onChoose?.(i)}>
              <span className="staff-place">{i + 1}</span>
              {characters ? characters(l, i) : <p lang="zh-CN" translate="no">{l.hanzi}</p>}
              {extra?.(l, i)}
              <div translate="no">
                <textarea
                  data-field="pinyin" aria-label={`Phiên âm câu ${i + 1}`} rows={1} aria-invalid={wrong} spellCheck={false} autoCapitalize="off" readOnly={readOnly} value={l.pinyin ?? ''}
                  onChange={(e) => change(i, { ...l, pinyin: oneLine(e.target.value) }, 'pinyin')} onBlur={() => { if (!readOnly && l.pinyin !== null && !l.pinyin.trim()) change(i, { ...l, pinyin: null }, 'pinyin') }}
                />
              </div>
              {wrong && <p className="error">{`Cần ${countHanzi(l.hanzi)} âm tiết, cách nhau bằng dấu cách, chỉ gồm chữ cái; đang có ${l.pinyin!.split(/\s+/).filter(Boolean).length}.`}</p>}
              <div translate="no">
                <textarea
                  data-field="vi" aria-label={`Bản dịch câu ${i + 1}`} rows={1} placeholder="Chưa có bản dịch" readOnly={readOnly} maxLength={5000} value={l.vi}
                  onChange={(e) => change(i, { ...l, vi: oneLine(e.target.value), draft: undefined }, 'vi')}
                />
              </div>
              {l.draft && (
                <div className="row staff-draft"><span className="chip">Bản dịch nháp của AI</span>
                  {!readOnly && onSeen && <button type="button" className="btn outline" data-field="seen" aria-label={`Đã xem bản dịch câu ${i + 1}`} onClick={() => onSeen(i)}><Check size={14} /> Đã xem</button>}
                </div>
              )}
            </li>
          )
        })}
      </ol>
      {lines.length > shown && <button type="button" className="btn outline tall staff-more" onClick={onMore}>Xem thêm</button>}
    </>
  )
}

export function LevelPart({ chosen, suggested, onChange }: { chosen: number | null; suggested: { level: number; share: number } | null; onChange: (level: number | null) => void }) {
  return (
    <section>
      <h2>Cấp độ</h2>
      <PickMenu className="staff-pick" label="Cấp độ" value={String(chosen ?? '')} onChange={(v) => onChange(Number(v) || null)} options={[
        { value: '', label: suggested ? `Máy chọn: ${LEVELS[suggested.level - 1].name}` : 'Máy chọn khi có nội dung' }, ...LEVELS.map((l) => ({ value: String(l.level), label: l.name })),
      ]} />
      {suggested && <p className="muted small-text">{`${Math.floor(suggested.share * 100)}% số từ trong bài thuộc ${LEVELS[suggested.level - 1].name} trở xuống.`}</p>}
    </section>
  )
}

type Origin = { source: string; sourceUrl: string; rights: Rights | null }
export function SourcePart({ source, sourceUrl, rights, change }: Origin & { change: (some: Partial<Origin>) => void }) {
  return (
    <section>
      <h2>Nguồn</h2>
      <PickMenu className="staff-pick" label="Quyền sử dụng" value={rights ?? ''} onChange={(v) => change({ rights: (v || null) as Rights | null })} options={[
        { value: '', label: 'Chưa chọn quyền sử dụng' }, ...Object.entries(RIGHTS).map(([value, { label }]) => ({ value, label })),
      ]} />
      <p className="muted small-text">{rights ? RIGHTS[rights].text : 'Có link không có nghĩa là được phép dùng bài.'}</p>
      <label className="staff-field">Nguồn<input maxLength={300} value={source} onChange={(e) => change({ source: e.target.value })} /></label>
      <label className="staff-field">Link của nguồn (không bắt buộc)<input type="url" inputMode="url" maxLength={1000} placeholder="https://" value={sourceUrl} onChange={(e) => change({ sourceUrl: e.target.value })} /></label>
    </section>
  )
}

/** What there has to be before it can be submitted. */
export function NeededPart<K extends string>({ names, missing, untranslated }: { names: Partial<Record<K, string>>; missing: K[]; untranslated: number }) {
  return (
    <section>
      <h2>Cần có để gửi duyệt</h2>
      <ul className="staff-needed">
        {(Object.keys(names) as K[]).map((k) => (
          <li key={k} className={missing.includes(k) ? 'muted' : ''}>
            {missing.includes(k) ? <Circle size={16} /> : <CircleCheck size={16} className="staff-certain" />} <span>{names[k]}</span> {missing.includes(k) && <small>còn thiếu</small>}
          </li>
        ))}
      </ul>
      {untranslated > 0 && <p className="muted small-text"><CircleHelp size={14} /> <span>{`${untranslated} câu chưa có bản dịch, không bắt buộc.`}</span></p>}
    </section>
  )
}

/** Says what the person cannot do, or that the page shows what was not saved. */
export function Notices({ readOnly, waiting, onDrop, shipped }: { readOnly: boolean; waiting?: boolean; onDrop: (() => void) | null; /** Nothing was saved yet; the app has this one. */ shipped?: boolean }) {
  return (
    <>
      {readOnly && <p className="notice"><Lock size={16} /> <span>{waiting ? 'Bài đang chờ duyệt nên không sửa được. Muốn sửa, hãy rút bài lại ở phần Xuất bản.' : 'Bạn chỉ xem được bài này. Người viết và quản trị viên mới sửa được.'}</span></p>}
      {onDrop && (
        <div className="notice"><Info size={16} /> <span className="grow">Đang hiện phần bạn đã sửa nhưng chưa lưu lần trước.</span>
          <button className="btn outline" onClick={onDrop}>{shipped ? 'Dùng bản có sẵn' : 'Dùng bản đã lưu'}</button>
        </div>
      )}
    </>
  )
}

export function SaveBar({ saved, dirty, kept, busy, problem, onSave }: { saved: Saved | null; dirty: boolean; kept: boolean; busy: boolean; problem: string; onSave: () => void }) {
  return (
    <div className="staff-save">
      <div className="grow">
        {problem && <p className="error" role="alert">{problem}</p>}
        <p className="muted small-text" role="status">{!dirty ? saved ? <><span>Đã lưu lúc</span> <When at={saved.updatedAt} /></> : 'Chưa có gì để lưu.'
          : kept ? 'Chưa lưu lên máy chủ. Phần đã gõ được giữ trên trình duyệt này.' : 'Trình duyệt không giữ được phần đã gõ. Hãy lưu trước khi rời trang.'}</p>
      </div>
      <button className="btn white tall" disabled={busy || !dirty} aria-busy={busy} onClick={onSave}>Lưu</button>
    </div>
  )
}

/** Somebody else was faster: both versions still exist, and the person here chooses. */
export function ConflictDialog({ theirs, text, onMine, onTheirs, onClose }: { theirs: Saved; text: string; onMine: () => void; onTheirs: () => void; onClose: () => void }) {
  return (
    <Modal label="Bài đã có bản mới hơn" onClose={onClose}>
      <div className="staff-conflict">
        <h2>Bài đã có bản mới hơn</h2>
        <p><b><ColleagueName who={theirs.editor} /></b> <span>đã lưu bài này sau khi bạn mở nó, lúc</span> <When at={theirs.updatedAt} />.</p>
        <p>Nếu giữ bản của bạn, bản đó sẽ bị thay. Nếu dùng bản đó, phần bạn vừa sửa sẽ bị bỏ.</p>
        <details>
          <summary>Xem bản mới hơn</summary>
          <p className="staff-other" lang="zh-CN" translate="no">{`${theirs.title}\n\n${text}`.trim()}</p>
        </details>
        <div className="row end">
          <button className="btn outline tall" onClick={onTheirs}>Dùng bản mới hơn</button>
          <button className="btn white tall" onClick={onMine}>Giữ bản của tôi</button>
        </div>
      </div>
    </Modal>
  )
}

/** An admin deleted it while somebody still had changes to it in this browser. */
export function Gone<S extends Saved, D extends AnyDraft, B>({ kind, id, draft, back }: { kind: Kind<S, D, B>; id: string; draft: D; back: string }) {
  const { user } = useAccount()
  const navigate = useNavigate()
  const again = () => {
    const next = newId()
    if (!kind.drafts.keep(user!.id, next, { ...draft, version: 0 })) return
    kind.drafts.drop(user!.id, id)
    navigate(`${kind.path}/${next}`, { replace: true })
  }
  return (
    <>
      <PageHeader back={{ to: kind.path, label: back }} title="Bài đã bị xóa" />
      <Nothing icon={FileX} text="Trình duyệt này vẫn giữ phần bạn sửa mà chưa lưu. Bạn có thể tạo bài mới từ đó.">
        <button className="btn white tall" onClick={again}>Tạo bài mới</button>
      </Nothing>
    </>
  )
}
