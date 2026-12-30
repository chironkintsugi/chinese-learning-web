import { useState } from 'react'
import { CircleCheck, Clock, Eye, EyeOff, Info, Send } from 'lucide-react'
import { Link } from 'react-router-dom'
import { isAhead, stateOf, type LessonStanding, type LessonState, type StaffLesson } from '@schinese/shared'
import { useAccount } from '../account'
import { explainFailure } from '../api'
import ConfirmDialog from '../components/ConfirmDialog'
import { refreshLibrary } from '../library'
import { useToast } from '../toast'
import { deleteSubmission, hasCode, postHide, postPublish, postSubmit, useAsk } from './api'
import { When } from './Colleague'

export const STATES: Record<LessonState, string> = { draft: 'Bản nháp', published: 'Đã xuất bản', hidden: 'Đã ẩn' }

/** Where a lesson stands, as chips for the list. */
export function Standing({ lesson }: { lesson: LessonStanding }) {
  return (
    <>
      <span className="chip">{STATES[stateOf(lesson)]}</span>
      {lesson.submittedVersion !== null ? <span className="chip">Chờ duyệt</span> : isAhead(lesson) && <span className="chip">Có thay đổi chưa xuất bản</span>}
    </>
  )
}

type Props = {
  lesson: StaffLesson | null
  /** The app has a lesson with this id: with sentences, or as "Sắp có". */
  shipped: 'ready' | 'soon' | null
  /** Something here is not saved yet, or is missing. */
  dirty: boolean
  whole: boolean
  mine: boolean
  onSaved: (lesson: StaffLesson) => void
}
/** The way to learners: editors submit, admins publish and hide. */
export default function PublishPart({ lesson, shipped, dirty, whole, mine, onSaved }: Props) {
  const admin = useAccount().role === 'admin'
  const ask = useAsk()
  const toast = useToast()
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState('')
  const [asking, setAsking] = useState(false)
  const state = lesson ? stateOf(lesson) : 'draft'
  const waiting = !!lesson && lesson.submittedVersion !== null
  const ahead = !!lesson && isAhead(lesson)
  /** There is something that learners do not have yet. */
  const news = state === 'draft' || ahead

  const step = async (request: (l: StaffLesson) => Promise<StaffLesson>, done: string) => {
    onSaved(await ask(request(lesson!)))
    void refreshLibrary()
    toast({ text: done, item: lesson!.title })
  }
  const explain = (e: unknown) => (hasCode(e, 'lesson_changed') ? 'Bài vừa có bản mới hơn. Hãy tải lại trang để đọc bản đó trước.' : explainFailure(e))
  const run = async (request: (l: StaffLesson) => Promise<StaffLesson>, done: string) => {
    if (busy) return
    setBusy(true)
    setProblem('')
    try {
      await step(request, done)
    } catch (e) {
      setProblem(explain(e))
    } finally {
      setBusy(false)
    }
  }
  const publish = (l: StaffLesson) => postPublish(l.id, { version: l.version })

  const ready = !!lesson && !dirty && whole
  return (
    <section className="staff-publish">
      <h2>Xuất bản</h2>
      <p className="muted small-text" role="status">
        {waiting ? <><Clock size={14} /> <span>{admin ? 'Bài đang chờ bạn duyệt.' : 'Bài đang chờ quản trị viên duyệt.'}</span></>
          : state === 'published' ? <><CircleCheck size={14} className="staff-certain" /> <span>{ahead ? 'Người học đang thấy bản trước. Các thay đổi sau đó chưa xuất bản.' : 'Người học đang thấy bản này.'}</span></>
          : state === 'hidden' ? <><EyeOff size={14} /> <span>{shipped ? 'Người học lại thấy "Sắp có". Điểm của họ vẫn được giữ.' : 'Bài đang ẩn với người học. Điểm của họ vẫn được giữ.'}</span></>
          : <span>{shipped === 'ready' ? 'Người học đang thấy bản có sẵn trong app.' : shipped ? 'Người học đang thấy "Sắp có".' : 'Người học chưa thấy bài này.'}</span>}
      </p>
      {lesson?.publishedAt && <p className="muted small-text"><span>Xuất bản lần đầu:</span> <When at={lesson.publishedAt} />{state === 'published' && <> · <Link className="link" to={`/lessons/${lesson.id}`}>Xem như người học</Link></>}</p>}
      {(admin || (mine && !waiting)) && news && !ready && <p className="muted small-text"><Info size={14} /> <span>{!whole ? 'Hãy bổ sung các mục còn thiếu ở trên.' : 'Hãy lưu bài trước.'}</span></p>}
      <div className="row wrap">
        {admin && news && <button type="button" className="btn white tall" disabled={!ready || busy} aria-busy={busy} onClick={() => (state === 'draft' ? setAsking(true) : run(publish, 'Đã xuất bản bài'))}><Send size={14} /> Xuất bản</button>}
        {!admin && mine && news && !waiting && <button type="button" className="btn white tall" disabled={!ready || busy} aria-busy={busy} onClick={() => run((l) => postSubmit(l.id, { version: l.version }), 'Đã gửi duyệt')}><Send size={14} /> Gửi duyệt</button>}
        {(mine || admin) && waiting && <button type="button" className="btn outline tall" disabled={busy} onClick={() => run((l) => deleteSubmission(l.id), mine ? 'Đã rút lại bài' : 'Đã trả lại bài')}>{mine ? 'Rút lại để sửa' : 'Trả lại người viết'}</button>}
        {/* Those with sentences are restored instead: learners always have what the app ships */}
        {admin && state === 'published' && shipped !== 'ready' && <button type="button" className="btn outline tall" disabled={busy} onClick={() => run((l) => postHide(l.id, { hidden: true }), 'Đã ẩn bài')}><EyeOff size={14} /> Ẩn bài</button>}
        {admin && state === 'hidden' && <button type="button" className="btn outline tall" disabled={busy} onClick={() => run((l) => postHide(l.id, { hidden: false }), 'Đã hiện lại bài')}><Eye size={14} /> Hiện lại</button>}
      </div>
      {problem && <p className="error" role="alert">{problem}</p>}
      {asking && (
        <ConfirmDialog title="Xuất bản bài nghe?" item={lesson!.title} action="Xuất bản" run={async () => {
          try {
            await step(publish, 'Đã xuất bản bài')
          } catch (e) {
            if (!hasCode(e, 'lesson_changed')) throw e
            setProblem(explain(e))
          }
        }} onClose={() => setAsking(false)}>
          <p>Mọi người học sẽ thấy bài ngay. Sau đó bạn vẫn sửa được chữ, phiên âm, bản dịch và thời gian, nhưng không thêm, bớt hay đổi thứ tự câu được, vì điểm của người học gắn với vị trí từng câu.</p>
        </ConfirmDialog>
      )}
    </section>
  )
}
