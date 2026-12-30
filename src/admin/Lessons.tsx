import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { ChevronRight, CirclePlay, Headphones, Plus } from 'lucide-react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { LessonFilter, stateOf, type LessonItem } from '@schinese/shared'
import { useAccount } from '../account'
import { explainFailure } from '../api'
import Nothing from '../components/Nothing'
import PageHeader from '../components/PageHeader'
import { SHIPPED } from '../custom'
import { CATEGORIES } from '../lessons'
import { newId } from '../sync'
import { LEVELS } from '../vocab'
import { getChangedLessons, getLessons, useAsk } from './api'
import { ColleagueName, When } from './Colleague'
import { LESSON_WRITING, shippedDraft } from './lesson-drafts'
import LoadFailed from './LoadFailed'
import { Standing } from './PublishPart'
import Unsent, { Title } from './Unsent'
import { usePages } from './use-pages'

const FILTERS: Record<LessonFilter, string> = { all: 'Đã soạn', mine: 'Của tôi', waiting: 'Chờ duyệt', 'built-in': 'Có sẵn' }

type RowProps = { lesson: Pick<LessonItem, 'id' | 'title' | 'emoji' | 'category' | 'youtubeId' | 'level' | 'length'>; unsaved: boolean; who: ReactNode; children: ReactNode }
function Row({ lesson: l, unsaved, who, children }: RowProps) {
  const category = CATEGORIES.find((c) => c.slug === l.category)
  return (
    <li>
      <Link to={`/admin/lessons/${l.id}`}>
        <span className="tile gray">{l.youtubeId ? <CirclePlay size={20} /> : l.emoji ? <span className="staff-emoji" translate="no">{l.emoji}</span> : <Headphones size={20} />}</span>
        <span className="grow staff-name">
          <Title>{l.title}</Title>
          <small>{who} · <span>{`${l.length} câu`}</span></small>
        </span>
        <span className="staff-marks">
          {unsaved && <span className="chip">Có phần chưa lưu</span>}
          <span className="chip">{category?.title ?? 'Chưa có danh mục'}</span>
          {l.level && <span className="tag-hsk">{LEVELS[l.level - 1].name}</span>}
          {children}
        </span>
        <ChevronRight size={16} />
      </Link>
    </li>
  )
}
const WrittenBy = ({ lesson: l }: { lesson: LessonItem }) => <><ColleagueName who={l.author} /> · <When at={l.updatedAt} /></>

const BUILT_IN = [...SHIPPED].map(([id, { lesson }]) => {
  const draft = shippedDraft(id)!
  return { ...draft, id, youtubeId: lesson.youtubeId ?? '', length: draft.lines.length }
})
/** Everything that ships with the app, in its order, with what staff have made of it. */
function BuiltIn({ unsaved }: { unsaved: Set<string> }) {
  const ask = useAsk()
  const [changed, setChanged] = useState<Map<string, LessonItem> | null>(null)
  const [failure, setFailure] = useState<unknown>(null)
  const load = useCallback(async () => {
    try {
      setChanged(new Map((await ask(getChangedLessons())).map((l) => [l.id, l])))
      setFailure(null)
    } catch (e) {
      setFailure(e)
    }
  }, [ask])
  useEffect(() => { void load() }, [load])
  const soon = useMemo(() => BUILT_IN.filter((l) => {
    const now = changed?.get(l.id)
    return !l.length && !(now && stateOf(now) === 'published')
  }).length, [changed])
  if (!changed) return failure !== null ? <LoadFailed failure={failure} again={load} /> : <i className="skeleton tall staff-more" />
  return (
    <>
      <p className="muted small-text staff-more">{`Các bài đi kèm app. Mở một bài để sửa hoặc soạn phần còn thiếu; người học vẫn thấy bản có sẵn cho đến khi bản mới được xuất bản. Còn ${soon} bài "Sắp có".`}</p>
      <ul className="staff-list staff-topics staff-articles">
        {BUILT_IN.map((l) => {
          const now = changed.get(l.id)
          return now ? <Row key={l.id} lesson={now} unsaved={unsaved.has(l.id)} who={<WrittenBy lesson={now} />}><Standing lesson={now} /></Row>
            : <Row key={l.id} lesson={l} unsaved={unsaved.has(l.id)} who={<span>Chưa ai sửa</span>}><span className="chip">{l.length ? 'Bản có sẵn' : 'Sắp có'}</span></Row>
        })}
      </ul>
    </>
  )
}

/** Those that staff have written. */
function Written({ show, unsaved }: { show: Exclude<LessonFilter, 'built-in'>; unsaved: Set<string> }) {
  const { items, next, busy, failure, load, more } = usePages(useCallback((cursor?: string) => getLessons(show, cursor), [show]))
  if (!items) return failure !== null ? <LoadFailed failure={failure} again={() => load()} /> : <i className="skeleton tall staff-more" />
  if (!items.length) return <Nothing icon={Headphones} text={show === 'waiting' ? 'Không có bài nào chờ duyệt.' : 'Chưa có bài nào. Bấm "Thêm bài nghe" để bắt đầu.'} />
  return (
    <>
      <ul className="staff-list staff-topics staff-articles">
        {items.map((l) => (
          <Row key={l.id} lesson={l} unsaved={unsaved.has(l.id)} who={<WrittenBy lesson={l} />}>
            {SHIPPED.has(l.id) && <span className="chip">Có sẵn trong app</span>}
            <Standing lesson={l} />
          </Row>
        ))}
      </ul>
      {failure !== null && <p className="error" role="alert">{explainFailure(failure)}</p>}
      {next && <button className="btn outline tall staff-more" disabled={busy} aria-busy={busy} onClick={more}>Xem thêm</button>}
    </>
  )
}

/** Lessons for dictation and shadowing. */
export default function Lessons() {
  const { user } = useAccount()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const show = LessonFilter.safeParse(params.get('show')).data ?? 'all'

  const write = () => navigate(`/admin/lessons/${newId()}`, { state: { fresh: true } })
  const unsaved = new Set(LESSON_WRITING.drafts.list(user!.id).map((d) => d.id))
  return (
    <div className="mid">
      <PageHeader icon={Headphones} title="Danh sách bài nghe" sub="Bài luyện dictation và shadowing do đội ngũ soạn.">
        <button className="btn white tall" onClick={write}><Plus size={16} /> Thêm bài nghe</button>
      </PageHeader>
      <Unsent drafts={LESSON_WRITING.drafts} path={LESSON_WRITING.path} />
      <div className="pills" role="group" aria-label="Lọc bài">
        {LessonFilter.options.map((f) => (
          <button key={f} aria-pressed={f === show} onClick={() => setParams(f === 'all' ? {} : { show: f }, { replace: true })}>{FILTERS[f]}</button>
        ))}
      </div>
      {show === 'built-in' ? <BuiltIn unsaved={unsaved} /> : <Written key={show} show={show} unsaved={unsaved} />}
    </div>
  )
}
