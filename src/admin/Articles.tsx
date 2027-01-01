import { useCallback } from 'react'
import { ChevronRight, CircleHelp, FilePen, FileUp, Info, Plus } from 'lucide-react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ArticleFilter, ArticleQuery } from '@schinese/shared'
import { useAccount } from '../account'
import { explainFailure } from '../api'
import Nothing from '../components/Nothing'
import PageHeader from '../components/PageHeader'
import TopicTile from '../components/TopicTile'
import { locale } from '../i18n'
import { newId } from '../sync'
import { LEVELS } from '../vocab'
import { getArticles } from './api'
import { ARTICLES } from './article-drafts'
import { ArticleMarks } from './ArticlePublish'
import { ColleagueName, When } from './Colleague'
import LoadFailed from './LoadFailed'
import Unsent, { Title } from './Unsent'
import { usePages } from './use-pages'
import { nameOf, useTopics } from './use-topics'

const FILTERS: Record<ArticleFilter, string> = { all: 'Tất cả', mine: 'Của tôi', waiting: 'Chờ duyệt', topic: 'Cần chọn chủ đề' }

/** Reading passages of everybody. */
export default function Articles() {
  const { user } = useAccount()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const show = ArticleFilter.safeParse(params.get('show')).data ?? 'all'
  /** Only what came with one upload; an address that is no id shows everything. */
  const upload = ArticleQuery.shape.import.safeParse(params.get('import') ?? undefined).data ?? null
  const { topics } = useTopics()
  const { items, next, busy, failure, load, more } = usePages(useCallback((cursor?: string) => getArticles(show, upload, cursor), [show, upload]))

  const write = () => navigate(`/admin/articles/${newId()}`, { state: { fresh: true } })
  const changed = new Set(ARTICLES.drafts.list(user!.id).map((d) => d.id))
  return (
    <div className="mid">
      <PageHeader icon={FilePen} title="Danh sách bài" sub="Bài đọc tiếng Trung do đội ngũ soạn.">
        <Link className="btn outline tall" to="/admin/import"><FileUp size={16} /> Tải nhiều bài</Link>
        <button className="btn white tall" onClick={write}><Plus size={16} /> Viết bài</button>
      </PageHeader>
      <Unsent drafts={ARTICLES.drafts} path={ARTICLES.path} />
      <div className="pills" role="group" aria-label="Lọc bài">
        {ArticleFilter.options.map((f) => (
          <button key={f} aria-pressed={f === show} onClick={() => setParams({ ...(f !== 'all' && { show: f }), ...(upload && { import: upload }) }, { replace: true })}>{FILTERS[f]}</button>
        ))}
      </div>
      {upload && (
        <div className="notice"><Info size={16} /> <span className="grow">Đang hiện các bài của một lượt tải.</span>
          <button className="btn outline" onClick={() => setParams(show === 'all' ? {} : { show }, { replace: true })}>Hiện mọi bài</button>
        </div>
      )}
      {!items ? (failure !== null ? <LoadFailed failure={failure} again={() => load()} /> : <i className="skeleton tall staff-more" />)
        : !items.length ? <Nothing icon={FilePen} text={upload ? 'Lượt tải này không có bài nào như vậy.' : show === 'topic' ? 'Bài nào cũng đã có chủ đề.' : show === 'waiting' ? 'Không có bài nào chờ duyệt.' : 'Chưa có bài nào. Bấm "Viết bài" để bắt đầu.'} /> : (
          <>
            <ul className="staff-list staff-topics staff-articles">
              {items.map((a) => {
                const topic = topics.find((t) => t.slug === a.topics?.main)
                return (
                  <li key={a.id}>
                    <Link to={`/admin/articles/${a.id}`}>
                      {topic ? <TopicTile {...topic} /> : <span className="tile gray"><CircleHelp size={20} /></span>}
                      <span className="grow staff-name">
                        <Title>{a.title}</Title>
                        <small><ColleagueName who={a.author} /> · <When at={a.updatedAt} /> · <span>{`${a.hanzi.toLocaleString(locale)} chữ Hán`}</span></small>
                      </span>
                      <span className="staff-marks">
                        {changed.has(a.id) && <span className="chip">Có phần chưa lưu</span>}
                        {topic ? <span className="chip" translate="no">{nameOf(topic)}</span> : <span className="chip">Cần chọn chủ đề</span>}
                        {a.level && <span className="tag-hsk">{LEVELS[a.level - 1].name}</span>}
                        <ArticleMarks article={a} compact />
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
