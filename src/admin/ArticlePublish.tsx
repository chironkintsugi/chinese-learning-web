import { useEffect, useState } from 'react'
import { Archive, ArchiveRestore, CircleCheck, Clock, Info, Send } from 'lucide-react'
import { Link } from 'react-router-dom'
import { isUnapproved, Note, standingAt, visibilityOf, type ApprovedArticle, type ApprovedItem, type Article, type ArticleStanding } from '@schinese/shared'
import { useAccount } from '../account'
import { explainFailure } from '../api'
import ConfirmDialog from '../components/ConfirmDialog'
import Modal from '../components/Modal'
import { useToast } from '../toast'
import { deleteArticleSubmission, deleteSchedule, getApproved, getApprovedList, hasCode, postArchive, postArticle, postArticleSubmit, postReturn, useAsk } from './api'
import { toLine, writeArticle } from './article-text'
import { When } from './Colleague'

const DAY = 24 * 60 * 60 * 1000
/** Longer waits overflow setTimeout. */
const LONGEST_WAIT = 20 * DAY
/** As the field wants it: the time of this device without a zone. */
const toField = (at: number) => new Date(at - new Date(at).getTimezoneOffset() * 60_000).toISOString().slice(0, 16)
/** Eight in the morning of the next day. */
const tomorrow = () => {
  const d = new Date()
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 8).getTime()
}

/** Where an article stands. compact: as chips for the list; otherwise as text below the title. */
export function ArticleMarks({ article, compact }: { article: ArticleStanding; compact?: boolean }) {
  const a = standingAt(article)
  const seen = visibilityOf(a)
  const marks = [
    seen === 'published' ? 'Đã xuất bản' : seen === 'archived' ? 'Lưu trữ' : a.next || a.state !== 'draft' ? null : 'Bản nháp',
    a.next && seen !== 'archived' ? <><span>Hẹn giờ</span> <When at={a.next.at} /></> : null,
    a.state === 'waiting' ? 'Chờ duyệt' : a.state === 'returned' ? 'Bị trả lại' : seen !== 'none' && isUnapproved(a) ? 'Có thay đổi chưa xuất bản' : null,
  ].filter((m) => m !== null)
  return marks.map((m, i) => (compact ? <span key={i} className="chip">{m}</span> : <span key={i}><i>·</i><span>{m}</span></span>))
}

type DialogProps = { article: Article; run: (request: Promise<Article>, done: string) => Promise<void>; onClose: () => void }

function ScheduleDialog({ article: a, run, onClose }: DialogProps) {
  const [at, setAt] = useState(() => toField(a.next ? Date.parse(a.next.at) : tomorrow()))
  const [problem, setProblem] = useState('')
  const send = async () => {
    const time = new Date(at).getTime()
    const ahead = time - Date.now()
    if (!(ahead > 0)) return setProblem('Hãy chọn một thời điểm chưa tới.'), false
    if (ahead > 365 * DAY) return setProblem('Chỉ hẹn trước được tối đa một năm.'), false
    await run(postArticle(a.id, { version: a.version, at: new Date(time).toISOString() }), 'Đã hẹn giờ xuất bản')
  }
  return (
    <ConfirmDialog title="Hẹn giờ xuất bản" item={a.title} action="Hẹn giờ" run={send} onClose={onClose}>
      <label className="staff-field">Người học thấy bài từ<input type="datetime-local" required aria-invalid={!!problem} min={toField(Date.now())} max={toField(Date.now() + 365 * DAY)} value={at} onChange={(e) => { setAt(e.target.value); setProblem('') }} /></label>
      {problem && <p className="error" role="alert">{problem}</p>}
      <p>{a.archived ? 'Giờ tính theo máy của bạn. Đến lúc đó bài mới hiện lại với người học.' : a.liveVersion !== null ? 'Giờ tính theo máy của bạn. Đến lúc đó người học vẫn đọc bản hiện tại.' : 'Giờ tính theo máy của bạn. Đến lúc đó bài tự hiện, không cần ai bấm gì.'}</p>
    </ConfirmDialog>
  )
}

function ReturnDialog({ article: a, run, onClose }: DialogProps) {
  const [note, setNote] = useState('')
  const [problem, setProblem] = useState('')
  const send = async () => {
    const body = Note.safeParse(note)
    if (!body.success) return setProblem('Hãy viết điều cần sửa.'), false
    await run(postReturn(a.id, { version: a.version, note: body.data }), 'Đã trả lại bài')
  }
  return (
    <ConfirmDialog title="Trả lại bài cho người viết?" item={a.title} action="Trả lại" run={send} onClose={onClose}>
      <label className="staff-field">Cần sửa gì?<textarea ref={(el) => el?.setAttribute('autofocus', '')} rows={4} maxLength={1000} aria-invalid={!!problem} value={note} onChange={(e) => { setNote(e.target.value); setProblem('') }} /></label>
      {problem && <p className="error" role="alert">{problem}</p>}
      <p>Chỉ đội ngũ thấy ghi chú này. Người viết sửa xong thì gửi duyệt lại.</p>
    </ConfirmDialog>
  )
}

/** One approved version, to read it and to go on writing from it. onUse null: this person cannot change the article. */
function VersionDialog({ id, item, onUse, onClose }: { id: string; item: ApprovedItem; onUse: ((a: ApprovedArticle) => void) | null; onClose: () => void }) {
  const ask = useAsk()
  const [approved, setApproved] = useState<ApprovedArticle | null>(null)
  const [failure, setFailure] = useState<unknown>(null)
  useEffect(() => {
    let live = true
    ask(getApproved(id, item.version)).then((a) => live && setApproved(a), (e) => live && setFailure(e))
    return () => { live = false }
  }, [ask, id, item])
  return (
    <Modal label="Bản đã duyệt" onClose={onClose}>
      <div className="staff-conflict">
        <h2>Bản đã duyệt</h2>
        <p><span>Người học thấy bài từ</span> <When at={item.visibleFrom} /></p>
        {approved ? <p className="staff-other" lang="zh-CN" translate="no">{`${approved.title}\n\n${writeArticle(approved.sentences.map(toLine))}`}</p>
          : failure !== null ? <p className="error" role="alert">{explainFailure(failure)}</p> : <i className="skeleton tall" />}
        {onUse && <p className="muted small-text">Bản này sẽ thay phần đang soạn. Người học chỉ thấy nó sau khi bạn lưu và bài được xuất bản lại.</p>}
        <div className="row end">
          <button className="btn outline tall" onClick={onClose}>Đóng</button>
          {onUse && <button className="btn white tall" disabled={!approved} onClick={() => { onUse(approved!); onClose() }}>Soạn tiếp từ bản này</button>}
        </div>
      </div>
    </Modal>
  )
}

function Versions({ article: a, onUse }: { article: Article; onUse: ((a: ApprovedArticle) => void) | null }) {
  const ask = useAsk()
  const [open, setOpen] = useState(false)
  const [items, setItems] = useState<ApprovedItem[] | null>(null)
  const [failure, setFailure] = useState<unknown>(null)
  const [attempt, setAttempt] = useState(0)
  const [shown, setShown] = useState<ApprovedItem | null>(null)
  const last = a.next?.version ?? a.liveVersion
  const at = a.next?.at
  useEffect(() => {
    if (!open) return
    let live = true
    setFailure(null)
    ask(getApprovedList(a.id)).then(({ items }) => live && setItems(items), (e) => live && setFailure(e))
    return () => { live = false }
  }, [ask, open, a.id, last, at, attempt])
  return (
    <details className="staff-versions" onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>Các bản đã duyệt</summary>
      {failure !== null ? <><p className="error" role="alert">{explainFailure(failure)}</p><button type="button" className="btn outline" onClick={() => setAttempt(attempt + 1)}>Thử lại</button></>
        : !items ? <i className="skeleton tall" /> : (
          <ul>
            {items.map((v) => (
              <li key={v.version}>
                <button type="button" className="btn outline" onClick={() => setShown(v)}><When at={v.visibleFrom} /></button>
                {v.version === a.next?.version ? <span className="chip">Hẹn giờ</span> : v.version === a.liveVersion && !a.archived && <span className="chip">Đang hiện</span>}
              </li>
            ))}
          </ul>
        )}
      {shown && <VersionDialog id={a.id} item={shown} onUse={onUse} onClose={() => setShown(null)} />}
    </details>
  )
}

type Props = {
  article: Article | null
  /** Something here is not saved yet, or is missing. */
  dirty: boolean
  whole: boolean
  mine: boolean
  onSaved: (article: Article) => void
  /** Puts an approved version into the editor; null: this person cannot change the article. */
  onUse: ((a: ApprovedArticle) => void) | null
}
/** The way to learners: writers submit; admins approve, plan, return and archive. */
export default function ArticlePublish({ article, dirty, whole, mine, onSaved, onUse }: Props) {
  const admin = useAccount().role === 'admin'
  const ask = useAsk()
  const toast = useToast()
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState('')
  const [dialog, setDialog] = useState<'publish' | 'schedule' | 'return' | null>(null)
  const [, setTick] = useState(0)
  const a = article && standingAt(article)

  // The page may be open when the time comes
  const at = a?.next?.at
  useEffect(() => {
    if (!at) return
    const timer = setTimeout(() => setTick((n) => n + 1), Math.min(Math.max(Date.parse(at) - Date.now(), 0) + 50, LONGEST_WAIT))
    return () => clearTimeout(timer)
  }, [at])

  const seen = a ? visibilityOf(a) : 'none'
  const waiting = a?.state === 'waiting'
  const news = !a || isUnapproved(a)
  const ready = !!a && !dirty && whole

  const step = async (request: Promise<Article>, done: string) => {
    const now = await ask(request)
    onSaved(now)
    toast({ text: done, item: now.title })
  }
  /** In a dialog: only what can be put right there keeps it open. */
  const inDialog = async (request: Promise<Article>, done: string) => {
    setProblem('')
    try {
      await step(request, done)
    } catch (e) {
      if (!hasCode(e, 'article_changed', 'article_not_waiting', 'article_visible', 'article_incomplete')) throw e
      setProblem(explain(e))
    }
  }
  const explain = (e: unknown) => (hasCode(e, 'article_changed') ? 'Bài vừa có bản mới hơn. Hãy tải lại trang để đọc bản đó trước.' : explainFailure(e))
  const run = async (work: () => Promise<void>) => {
    if (busy) return
    setBusy(true)
    setProblem('')
    try {
      await work()
    } catch (e) {
      setProblem(explain(e))
    } finally {
      setBusy(false)
    }
  }
  const publish = () => postArticle(a!.id, { version: a!.version })
  const callOff = async () => {
    const planned = a!.next!.version
    const now = await ask(deleteSchedule(a!.id))
    onSaved(now)
    // Its time came before the request did
    if (now.liveVersion === planned) setProblem('Đã đến giờ nên bài đã xuất bản rồi. Muốn gỡ, hãy đưa bài vào lưu trữ.')
    else toast({ text: 'Đã bỏ hẹn giờ', item: now.title })
  }

  return (
    <section className="staff-publish">
      <h2>Xuất bản</h2>
      <div role="status">
        {waiting && <p className="muted small-text"><Clock size={14} /> <span>{admin ? 'Bài đang chờ bạn duyệt.' : 'Bài đang chờ quản trị viên duyệt.'}</span></p>}
        <p className="muted small-text">
          {seen === 'archived' ? <><Archive size={14} /> <span>{a!.next ? 'Bài đang lưu trữ: người học không thấy, kể cả bản đã hẹn giờ.' : 'Bài đang lưu trữ: người học không thấy.'}</span></>
            : seen === 'published' ? <><CircleCheck size={14} className="staff-certain" /> <span>{a!.next || news ? 'Người học đang đọc bản trước.' : 'Người học đang đọc bản này.'}</span></>
            : seen === 'none' && <span>Người học chưa thấy bài này.</span>}
        </p>
        {a?.next && seen !== 'archived' && <p className="muted small-text"><Clock size={14} /> <span><span>{seen === 'published' ? 'Bản mới tự hiện lúc' : 'Bài tự hiện lúc'}</span> <When at={a.next.at} /></span></p>}
        {a && seen !== 'none' && news && !waiting && <p className="muted small-text"><Info size={14} /> <span>Các thay đổi sau bản đã duyệt chưa xuất bản.</span></p>}
      </div>
      {seen === 'published' && <Link className="link small-text" to={`/reading/${a!.id}`}>Xem như người học</Link>}
      {(admin || (mine && !waiting)) && (news || !!a.next) && !ready && <p className="muted small-text"><Info size={14} /> <span>{!whole ? 'Hãy bổ sung các mục còn thiếu ở trên.' : 'Hãy lưu bài trước.'}</span></p>}
      <div className="row wrap">
        {admin && (news || a.next) && <button type="button" className="btn white tall" disabled={!ready || busy} aria-busy={busy} onClick={() => (seen === 'published' ? run(() => step(publish(), 'Đã xuất bản bài')) : setDialog('publish'))}><Send size={14} /> {a?.next ? 'Xuất bản ngay' : 'Xuất bản'}</button>}
        {admin && (news || a.next) && <button type="button" className="btn outline tall" disabled={!ready || busy} onClick={() => setDialog('schedule')}><Clock size={14} /> {a?.next ? 'Đổi giờ' : 'Hẹn giờ'}</button>}
        {admin && a?.next && <button type="button" className="btn outline tall" disabled={busy} onClick={() => run(callOff)}>Bỏ hẹn giờ</button>}
        {!admin && mine && news && !waiting && <button type="button" className="btn white tall" disabled={!ready || busy} aria-busy={busy} onClick={() => run(() => step(postArticleSubmit(a!.id, { version: a!.version }), 'Đã gửi duyệt'))}><Send size={14} /> Gửi duyệt</button>}
        {waiting && (mine ? <button type="button" className="btn outline tall" disabled={busy} onClick={() => run(() => step(deleteArticleSubmission(a.id), 'Đã rút lại bài'))}>Rút lại để sửa</button>
          : admin && <button type="button" className="btn outline tall" disabled={busy || dirty} onClick={() => setDialog('return')}>Trả lại người viết</button>)}
        {admin && a?.liveVersion != null && (a.archived
          ? <button type="button" className="btn outline tall" disabled={busy} onClick={() => run(() => step(postArchive(a.id, { archived: false }), 'Đã hiện lại bài'))}><ArchiveRestore size={14} /> Hiện lại</button>
          : <button type="button" className="btn outline tall" disabled={busy} onClick={() => run(() => step(postArchive(a.id, { archived: true }), 'Đã đưa bài vào lưu trữ'))}><Archive size={14} /> Lưu trữ</button>)}
      </div>
      {problem && <p className="error" role="alert">{problem}</p>}
      {a && (a.liveVersion !== null || a.next) && <Versions article={a} onUse={onUse} />}
      {dialog === 'publish' && (
        <ConfirmDialog title="Xuất bản bài đọc?" item={a!.title} action="Xuất bản" run={() => inDialog(publish(), 'Đã xuất bản bài')} onClose={() => setDialog(null)}>
          <p>Mọi người học sẽ thấy bài ngay. Sau đó bạn vẫn sửa được; người học chỉ thấy phần sửa khi bạn xuất bản lại.</p>
        </ConfirmDialog>
      )}
      {dialog === 'schedule' && <ScheduleDialog article={a!} run={inDialog} onClose={() => setDialog(null)} />}
      {dialog === 'return' && <ReturnDialog article={a!} run={inDialog} onClose={() => setDialog(null)} />}
    </section>
  )
}
