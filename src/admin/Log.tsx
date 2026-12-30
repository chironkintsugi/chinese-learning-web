import { Fragment, useCallback, useEffect, useState, type ReactNode } from 'react'
import { ScrollText } from 'lucide-react'
import type { Action, LogEntry, Person } from '@schinese/shared'
import { explainFailure } from '../api'
import Nothing from '../components/Nothing'
import PageHeader from '../components/PageHeader'
import { locale } from '../i18n'
import { getLog, useAsk } from './api'
import LoadFailed from './LoadFailed'

/** The email as well, because names can be changed and need not be unique. */
function Who({ person }: { person: Person | null }) {
  if (!person) return <i>(tài khoản đã xóa)</i>
  const name = `${person.first} ${person.last}`.trim()
  return <><b translate="no">{name || person.email}</b>{name && <span className="muted" translate="no"> ({person.email})</span>}</>
}

const SENTENCES: Record<Action, (e: LogEntry) => ReactNode> = {
  'admin.made': (e) => <><Who person={e.subject} /> <span>trở thành quản trị viên bằng lệnh trên máy chủ</span></>,
  'member.added': (e) => <><Who person={e.actor} /> <span>đã thêm</span> <Who person={e.subject} /> <span>{e.detail.role === 'admin' ? 'làm quản trị viên' : 'làm biên tập viên'}</span></>,
  'member.changed': (e) => <><Who person={e.actor} /> <span>đã đổi vai trò của</span> <Who person={e.subject} /> <span>{e.detail.role === 'admin' ? 'từ biên tập viên thành quản trị viên' : 'từ quản trị viên thành biên tập viên'}</span></>,
  'member.removed': (e) => <><Who person={e.actor} /> <span>đã gỡ</span> <Who person={e.subject} /> <span>{e.detail.from === 'admin' ? 'khỏi đội ngũ, trước là quản trị viên' : 'khỏi đội ngũ, trước là biên tập viên'}</span></>,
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
