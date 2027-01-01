import { Fragment, useCallback, useEffect, useState, type ReactNode } from 'react'
import { ScrollText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { TOPICS, type Action, type LogEntry, type Person } from '@schinese/shared'
import { explainFailure } from '../api'
import Nothing from '../components/Nothing'
import PageHeader from '../components/PageHeader'
import { locale } from '../i18n'
import { getLog, useAsk } from './api'
import LoadFailed from './LoadFailed'
import { nameOf } from './use-topics'

/** The email as well, because names can be changed and need not be unique. */
function Who({ person }: { person: Person | null }) {
  if (!person) return <i>(tài khoản đã xóa)</i>
  const name = `${person.first} ${person.last}`.trim()
  return <><b translate="no">{name || person.email}</b>{name && <span className="muted" translate="no"> ({person.email})</span>}</>
}

/** By the name that the app ships, because the log does not follow later changes. */
function TopicName({ slug = '' }: { slug?: string }) {
  const topic = TOPICS.find((t) => t.slug === slug)
  return <b translate="no">{topic ? nameOf(topic) : slug}</b>
}

/** The log holds no titles, which would outlive a deleted article. */
const ArticleLink = ({ entry }: { entry: LogEntry }) => <Link className="link" to={`/admin/articles/${entry.detail.article}`}>Xem bài</Link>
const ImportLink = ({ entry }: { entry: LogEntry }) => <Link className="link" to={`/admin/articles?import=${entry.detail.import}`}>Xem các bài</Link>
const LessonLink = ({ entry }: { entry: LogEntry }) => <Link className="link" to={`/admin/lessons/${entry.detail.lesson}`}>Xem bài</Link>

const SENTENCES: Record<Action, (e: LogEntry) => ReactNode> = {
  'admin.made': (e) => <><Who person={e.subject} /> <span>trở thành quản trị viên bằng lệnh trên máy chủ</span></>,
  'member.added': (e) => <><Who person={e.actor} /> <span>đã thêm</span> <Who person={e.subject} /> <span>{e.detail.role === 'admin' ? 'làm quản trị viên' : 'làm biên tập viên'}</span></>,
  'member.changed': (e) => <><Who person={e.actor} /> <span>đã đổi vai trò của</span> <Who person={e.subject} /> <span>{e.detail.role === 'admin' ? 'từ biên tập viên thành quản trị viên' : 'từ quản trị viên thành biên tập viên'}</span></>,
  'member.removed': (e) => <><Who person={e.actor} /> <span>đã gỡ</span> <Who person={e.subject} /> <span>{e.detail.from === 'admin' ? 'khỏi đội ngũ, trước là quản trị viên' : 'khỏi đội ngũ, trước là biên tập viên'}</span></>,
  'topic.changed': (e) => <><Who person={e.actor} /> <span>đã sửa tên, biểu tượng hoặc màu của chủ đề</span> <TopicName slug={e.detail.topic} /></>,
  'topic.hidden': (e) => <><Who person={e.actor} /> <span>đã ẩn chủ đề</span> <TopicName slug={e.detail.topic} /></>,
  'topic.shown': (e) => <><Who person={e.actor} /> <span>đã hiện lại chủ đề</span> <TopicName slug={e.detail.topic} /></>,
  'topic.merged': (e) => <><Who person={e.actor} /> <span>đã gộp chủ đề</span> <TopicName slug={e.detail.topic} /> <span>vào chủ đề</span> <TopicName slug={e.detail.into} /></>,
  'topic.split': (e) => <><Who person={e.actor} /> <span>đã tách chủ đề</span> <TopicName slug={e.detail.topic} /> <span>khỏi chủ đề</span> <TopicName slug={e.detail.into} /></>,
  'topic.words': (e) => <><Who person={e.actor} /> <span>{`đã sửa ${e.detail.words} từ của chủ đề`}</span> <TopicName slug={e.detail.topic} /></>,
  'topic.restored': (e) => <><Who person={e.actor} /> <span>đã khôi phục chủ đề</span> <TopicName slug={e.detail.topic} /></>,
  'topic.hint': (e) => <><Who person={e.actor} /> <span>đã sửa lời gợi ý cho AI của chủ đề</span> <TopicName slug={e.detail.topic} /></>,
  'topics.ordered': (e) => <><Who person={e.actor} /> <span>đã đổi thứ tự chủ đề</span></>,
  'classifier.changed': (e) => <><Who person={e.actor} /> <span>đã đổi các con số của bộ phân loại</span></>,
  'ai.changed': (e) => <><Who person={e.actor} /> <span>đã đổi ngân sách của AI hoặc khi nào hỏi AI</span></>,
  'article.added': (e) => <><Who person={e.actor} /> <span>đã thêm một bài đọc</span> <ArticleLink entry={e} /></>,
  'article.changed': (e) => <><Who person={e.actor} /> <span>{e.subject ? 'đã sửa bài đọc của' : 'đã sửa một bài đọc'}</span> {e.subject && <Who person={e.subject} />} <ArticleLink entry={e} /></>,
  'article.submitted': (e) => <><Who person={e.actor} /> <span>{e.subject ? 'đã gửi duyệt bài đọc của' : 'đã gửi duyệt một bài đọc'}</span> {e.subject && <Who person={e.subject} />} <ArticleLink entry={e} /></>,
  'article.withdrawn': (e) => <><Who person={e.actor} /> <span>{e.subject ? 'đã rút lại bài đọc của' : 'đã rút lại một bài đọc'}</span> {e.subject && <Who person={e.subject} />} <ArticleLink entry={e} /></>,
  'article.returned': (e) => <><Who person={e.actor} /> <span>{e.subject ? 'đã trả lại bài đọc cho' : 'đã trả lại một bài đọc để sửa'}</span> {e.subject && <Who person={e.subject} />} <ArticleLink entry={e} /></>,
  'article.published': (e) => <><Who person={e.actor} /> <span>{e.subject ? 'đã xuất bản bài đọc của' : 'đã xuất bản một bài đọc'}</span> {e.subject && <Who person={e.subject} />} <ArticleLink entry={e} /></>,
  'article.scheduled': (e) => <><Who person={e.actor} /> <span>{e.subject ? 'đã hẹn giờ xuất bản bài đọc của' : 'đã hẹn giờ xuất bản một bài đọc'}</span> {e.subject && <Who person={e.subject} />} <ArticleLink entry={e} /></>,
  'article.unscheduled': (e) => <><Who person={e.actor} /> <span>{e.subject ? 'đã bỏ hẹn giờ bài đọc của' : 'đã bỏ hẹn giờ một bài đọc'}</span> {e.subject && <Who person={e.subject} />} <ArticleLink entry={e} /></>,
  'article.archived': (e) => <><Who person={e.actor} /> <span>{e.subject ? 'đã lưu trữ bài đọc của' : 'đã lưu trữ một bài đọc'}</span> {e.subject && <Who person={e.subject} />} <ArticleLink entry={e} /></>,
  'article.shown': (e) => <><Who person={e.actor} /> <span>{e.subject ? 'đã hiện lại bài đọc của' : 'đã hiện lại một bài đọc'}</span> {e.subject && <Who person={e.subject} />} <ArticleLink entry={e} /></>,
  'article.deleted': (e) => <><Who person={e.actor} /> <span>{e.subject ? 'đã xóa bài đọc của' : 'đã xóa một bài đọc'}</span> {e.subject && <Who person={e.subject} />}</>,
  'import.added': (e) => <><Who person={e.actor} /> <span>đã tải bài đọc lên từ file</span> <ImportLink entry={e} /></>,
  'import.undone': (e) => <><Who person={e.actor} /> <span>{e.subject ? `đã xóa ${e.detail.articles} bài đọc khi hoàn tác lượt tải của` : `đã hoàn tác một lượt tải, xóa ${e.detail.articles} bài đọc`}</span> {e.subject && <Who person={e.subject} />}</>,
  'lesson.added': (e) => <><Who person={e.actor} /> <span>đã thêm một bài nghe</span> <LessonLink entry={e} /></>,
  'lesson.changed': (e) => <><Who person={e.actor} /> <span>{e.subject ? 'đã sửa bài nghe của' : 'đã sửa một bài nghe'}</span> {e.subject && <Who person={e.subject} />} <LessonLink entry={e} /></>,
  'lesson.submitted': (e) => <><Who person={e.actor} /> <span>{e.subject ? 'đã gửi duyệt bài nghe của' : 'đã gửi duyệt một bài nghe'}</span> {e.subject && <Who person={e.subject} />} <LessonLink entry={e} /></>,
  'lesson.withdrawn': (e) => <><Who person={e.actor} /> <span>{e.subject ? 'đã trả lại bài nghe cho' : 'đã rút lại một bài nghe'}</span> {e.subject && <Who person={e.subject} />} <LessonLink entry={e} /></>,
  'lesson.published': (e) => <><Who person={e.actor} /> <span>{e.subject ? 'đã xuất bản bài nghe của' : 'đã xuất bản một bài nghe'}</span> {e.subject && <Who person={e.subject} />} <LessonLink entry={e} /></>,
  'lesson.hidden': (e) => <><Who person={e.actor} /> <span>{e.subject ? 'đã ẩn bài nghe của' : 'đã ẩn một bài nghe'}</span> {e.subject && <Who person={e.subject} />} <LessonLink entry={e} /></>,
  'lesson.shown': (e) => <><Who person={e.actor} /> <span>{e.subject ? 'đã hiện lại bài nghe của' : 'đã hiện lại một bài nghe'}</span> {e.subject && <Who person={e.subject} />} <LessonLink entry={e} /></>,
  'lesson.restored': (e) => <><Who person={e.actor} /> <span>{e.subject ? 'đã khôi phục bài có sẵn, bỏ phần sửa của' : 'đã khôi phục một bài có sẵn'}</span> {e.subject && <Who person={e.subject} />} <LessonLink entry={e} /></>,
  'lesson.deleted': (e) => <><Who person={e.actor} /> <span>{e.subject ? 'đã xóa bài nghe của' : 'đã xóa một bài nghe'}</span> {e.subject && <Who person={e.subject} />}</>,
}
/** An update of the server may bring actions that this tab does not know yet. */
const sentence = (e: LogEntry) => SENTENCES[e.action as Action]?.(e) ?? <><Who person={e.actor} /> <span translate="no">{e.action}</span></>

const dayOf = (e: LogEntry) => new Date(e.at).toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'numeric', year: 'numeric' })

export default function Log() {
  const ask = useAsk()
  const [entries, setEntries] = useState<LogEntry[] | null>(null)
  const [next, setNext] = useState<number | null>(null)
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState<unknown>(null)

  const load = useCallback(async (cursor?: number) => {
    try {
      const page = await ask(getLog(cursor))
      setEntries((old) => [...(cursor && old ? old : []), ...page.items])
      setNext(page.nextCursor)
      setFailure(null)
    } catch (e) {
      setFailure(e)
    }
  }, [ask])
  useEffect(() => { void load() }, [load])

  const more = async () => {
    setBusy(true)
    await load(next!)
    setBusy(false)
  }
  return (
    <div className="mid">
      <PageHeader icon={ScrollText} title="Nhật ký" sub="Ai đã làm gì trong khu quản trị. Mục cũ hơn 12 tháng tự xóa." />
      {!entries ? (failure !== null ? <LoadFailed failure={failure} again={load} /> : <i className="skeleton tall" />)
        : !entries.length ? <Nothing icon={ScrollText} text="Chưa có hoạt động nào." /> : (
          <>
            <ol className="staff-log">
              {entries.map((e, i) => (
                <Fragment key={e.id}>
                  {(!i || dayOf(e) !== dayOf(entries[i - 1])) && <li className="staff-day" translate="no">{dayOf(e)}</li>}
                  <li><time dateTime={e.at} translate="no">{new Date(e.at).toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })}</time><p>{sentence(e)}</p></li>
                </Fragment>
              ))}
            </ol>
            {failure !== null && <p className="error" role="alert">{explainFailure(failure)}</p>}
            {next && <button className="btn outline tall staff-more" disabled={busy} aria-busy={busy} onClick={more}>Xem thêm</button>}
          </>
        )}
    </div>
  )
}
