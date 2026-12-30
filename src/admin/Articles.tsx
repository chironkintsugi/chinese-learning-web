import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronRight, CircleHelp, FilePen, Plus, Trash2 } from 'lucide-react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ArticleFilter, type ArticleItem, type Colleague } from '@schinese/shared'
import { useAccount } from '../account'
import { explainFailure } from '../api'
import Nothing from '../components/Nothing'
import PageHeader from '../components/PageHeader'
import { locale } from '../i18n'
import { newId } from '../sync'
import { useToast } from '../toast'
import { LEVELS } from '../vocab'
import { getArticles, useAsk } from './api'
import { dropDraft, keepDraft, listDrafts } from './article-drafts'
import LoadFailed from './LoadFailed'
import TopicTile from './TopicTile'
import { nameOf, useTopics } from './use-topics'

const FILTERS: Record<ArticleFilter, string> = { all: 'Tất cả', mine: 'Của tôi', topic: 'Cần chọn chủ đề' }

export const When = ({ at }: { at: string | number }) => (
  <time dateTime={new Date(at).toISOString()} translate="no">{new Date(at).toLocaleString(locale, { dateStyle: 'medium', timeStyle: 'short' })}</time>
)
export function ColleagueName({ who }: { who: Colleague | null }) {
  const { user } = useAccount()
  if (!who) return <i>(tài khoản đã xóa)</i>
  if (who.id === user?.id) return <span>Bạn</span>
  const name = `${who.first} ${who.last}`.trim()
  return name ? <span translate="no">{name}</span> : <span>Người chưa đặt tên</span>
}
const Title = ({ children }: { children: string }) => (children.trim() ? <b lang="zh-CN" translate="no">{children}</b> : <b>Bài chưa có tiêu đề</b>)

/** What was written here and never reached the server. */
function Unsent({ onChange }: { onChange: () => void }) {
  const { user } = useAccount()
  const toast = useToast()
  const drafts = listDrafts(user!.id).filter((d) => !d.version)
  if (!drafts.length) return null
  const remove = ({ id, at, ...draft }: (typeof drafts)[number]) => {
    dropDraft(user!.id, id)
    onChange()
    toast({ text: 'Đã bỏ bài chưa lưu', undo: () => { keepDraft(user!.id, id, draft, at); onChange() } })
  }
  return (
    <section className="staff-unsent">
      <div className="head"><h2>Chưa lưu lên máy chủ</h2></div>
      <p className="muted">Những bài này chỉ có trên trình duyệt này. Mở bài rồi bấm Lưu để không bị mất.</p>
      <ul className="staff-list">
        {drafts.map((d) => (
          <li key={d.id}>
            <div className="grow staff-name"><Title>{d.title}</Title><small><When at={d.at} /></small></div>
            <Link className="btn outline" to={`/admin/articles/${d.id}`}>Viết tiếp</Link>
            <button className="icon-btn" aria-label="Bỏ bài chưa lưu" onClick={() => remove(d)}><Trash2 size={16} /></button>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Reading passages of everybody. */
export default function Articles() {
  const { user } = useAccount()
  const ask = useAsk()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const show = ArticleFilter.safeParse(params.get('show')).data ?? 'all'
  const { topics } = useTopics()
  const [items, setItems] = useState<ArticleItem[] | null>(null)
  const [next, setNext] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState<unknown>(null)
  const [, redraw] = useState(0)
  const asked = useRef(0)

  const load = useCallback(async (cursor?: string) => {
    const mine = ++asked.current
    try {
      const page = await ask(getArticles(show, cursor))
      if (mine !== asked.current) return // another filter was chosen meanwhile
      // Saved between two parts, an article moves to the front and would come again
      setItems((old) => (cursor && old ? [...old, ...page.items.filter((a) => !old.some((o) => o.id === a.id))] : page.items))
      setNext(page.nextCursor)
      setFailure(null)
    } catch (e) {
      if (mine === asked.current) setFailure(e)
    }
  }, [ask, show])
  useEffect(() => {
    setItems(null)
    setFailure(null)
    void load()
  }, [load])
  const more = async () => {
    setBusy(true)
    await load(next!)
    setBusy(false)
  }

  const write = () => navigate(`/admin/articles/${newId()}`, { state: { fresh: true } })
  const changed = new Set(listDrafts(user!.id).map((d) => d.id))
  return (
    <div className="mid">
      <PageHeader icon={FilePen} title="Danh sách bài" sub="Bài đọc tiếng Trung do đội ngũ soạn.">
        <button className="btn white tall" onClick={write}><Plus size={16} /> Viết bài</button>
      </PageHeader>
      <Unsent onChange={() => redraw((n) => n + 1)} />
      <div className="pills" role="group" aria-label="Lọc bài">
        {ArticleFilter.options.map((f) => (
          <button key={f} aria-pressed={f === show} onClick={() => setParams(f === 'all' ? {} : { show: f }, { replace: true })}>{FILTERS[f]}</button>
        ))}
      </div>
      {!items ? (failure !== null ? <LoadFailed failure={failure} again={() => load()} /> : <i className="skeleton tall staff-more" />)
        : !items.length ? <Nothing icon={FilePen} text={show === 'topic' ? 'Bài nào cũng đã có chủ đề.' : 'Chưa có bài nào. Bấm "Viết bài" để bắt đầu.'} /> : (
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
                        <span className="chip">Nháp</span>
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
