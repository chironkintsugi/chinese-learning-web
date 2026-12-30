import { useCallback } from 'react'
import { ChevronRight, CirclePlay, Headphones, Plus } from 'lucide-react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { LessonFilter } from '@schinese/shared'
import { useAccount } from '../account'
import { explainFailure } from '../api'
import Nothing from '../components/Nothing'
import PageHeader from '../components/PageHeader'
import { CATEGORIES } from '../lessons'
import { newId } from '../sync'
import { LEVELS } from '../vocab'
import { getLessons } from './api'
import { ColleagueName, When } from './Colleague'
import { LESSON_WRITING } from './lesson-drafts'
import LoadFailed from './LoadFailed'
import { Standing } from './PublishPart'
import Unsent, { Title } from './Unsent'
import { usePages } from './use-pages'

const FILTERS: Record<LessonFilter, string> = { all: 'Tất cả', mine: 'Của tôi', waiting: 'Chờ duyệt' }

/** Lessons for dictation and shadowing that staff write. Those that ship with the app do not stand here yet. */
export default function Lessons() {
  const { user } = useAccount()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const show = LessonFilter.safeParse(params.get('show')).data ?? 'all'
  const { items, next, busy, failure, load, more } = usePages(useCallback((cursor?: string) => getLessons(show, cursor), [show]))

  const write = () => navigate(`/admin/lessons/${newId()}`, { state: { fresh: true } })
  const changed = new Set(LESSON_WRITING.drafts.list(user!.id).map((d) => d.id))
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
      {!items ? (failure !== null ? <LoadFailed failure={failure} again={() => load()} /> : <i className="skeleton tall staff-more" />)
        : !items.length ? <Nothing icon={Headphones} text={show === 'waiting' ? 'Không có bài nào chờ duyệt.' : 'Chưa có bài nào. Bấm "Thêm bài nghe" để bắt đầu.'} /> : (
          <>
            <ul className="staff-list staff-topics staff-articles">
              {items.map((l) => {
                const category = CATEGORIES.find((c) => c.slug === l.category)
                return (
                  <li key={l.id}>
                    <Link to={`/admin/lessons/${l.id}`}>
                      <span className="tile gray">{l.youtubeId ? <CirclePlay size={20} /> : l.emoji ? <span className="staff-emoji" translate="no">{l.emoji}</span> : <Headphones size={20} />}</span>
                      <span className="grow staff-name">
                        <Title>{l.title}</Title>
                        <small><ColleagueName who={l.author} /> · <When at={l.updatedAt} /> · <span>{`${l.length} câu`}</span></small>
                      </span>
                      <span className="staff-marks">
                        {changed.has(l.id) && <span className="chip">Có phần chưa lưu</span>}
                        <span className="chip">{category?.title ?? 'Chưa có danh mục'}</span>
                        {l.level && <span className="tag-hsk">{LEVELS[l.level - 1].name}</span>}
                        <Standing lesson={l} />
                      </span>
                      <ChevronRight size={16} />
                    </Link>
                  </li>
                )
              })}
            </ul>
            {failure !== null && <p className="error" role="alert">{explainFailure(failure)}</p>}
            {next && <button className="btn outline tall staff-more" disabled={busy} aria-busy={busy} onClick={more}>Xem thêm</button>}
          </>
        )}
    </div>
  )
}
