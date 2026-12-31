import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ArrowDown, ArrowDownUp, ArrowUp, ChevronRight, Tags } from 'lucide-react'
import { Link } from 'react-router-dom'
import { TOPICS, wordsOfTopic, type Topic, type TopicSlug } from '@schinese/shared'
import { useAccount } from '../account'
import { explainFailure } from '../api'
import PageHeader from '../components/PageHeader'
import { lang } from '../i18n'
import { useToast } from '../toast'
import { putOrder } from './api'
import LoadFailed from './LoadFailed'
import TopicTile from '../components/TopicTile'
import { nameOf, useTopics } from './use-topics'

const Name = ({ topic }: { topic: Topic }) => (
  <>
    <b translate="no">{nameOf(topic)}</b>
    <small translate="no" lang={lang === 'zh' ? 'vi' : 'zh-CN'}>{lang === 'zh' ? topic.nameVi : topic.nameZh}</small>
  </>
)

/** Topics with buttons to move them; nothing is sent before it is saved. */
function Order({ topics, onSave, onClose }: { topics: Topic[]; onSave: (order: TopicSlug[]) => Promise<void>; onClose: () => void }) {
  const [order, setOrder] = useState(() => topics.map((t) => t.slug))
  const [moved, setMoved] = useState<{ slug: TopicSlug; by: 1 | -1 } | null>(null)
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState<unknown>(null)
  const list = useRef<HTMLOListElement>(null)
  // A row that changes its place loses the focus, and at the end of the list one of its buttons is switched off
  useLayoutEffect(() => {
    if (!moved) return
    const buttons = [...list.current!.querySelectorAll<HTMLButtonElement>(`[data-slug="${moved.slug}"] button`)]
    const same = buttons[moved.by === 1 ? 1 : 0]
    const button = same.disabled ? buttons.find((b) => !b.disabled) : same
    button?.focus()
  }, [moved])

  const move = (slug: TopicSlug, by: 1 | -1) => {
    const next = [...order]
    const at = next.indexOf(slug)
    next.splice(at, 1)
    next.splice(at + by, 0, slug)
    setOrder(next)
    setMoved({ slug, by })
  }
  const save = async () => {
    setBusy(true)
    setFailure(null)
    try {
      await onSave(order)
      onClose()
    } catch (e) {
      setFailure(e)
      setBusy(false)
    }
  }
  const at = moved && topics.find((t) => t.slug === moved.slug)
  return (
    <>
      <div className="row staff-bar">
        <button className="btn outline tall" disabled={busy} onClick={() => { setOrder(TOPICS.map((t) => t.slug)); setMoved(null) }}>Thứ tự mặc định</button>
        <span className="grow" />
        <button className="btn outline tall" disabled={busy} onClick={onClose}>Huỷ</button>
        <button className="btn white tall" disabled={busy} aria-busy={busy} onClick={save}>Lưu thứ tự</button>
      </div>
      {failure !== null && <p className="error staff-problem" role="alert">{explainFailure(failure)}</p>}
      <p className="sr-only" aria-live="polite" translate="no">{at && `${nameOf(at)}: ${order.indexOf(at.slug) + 1} / ${order.length}`}</p>
      <ol className="staff-list staff-topics" ref={list}>
        {order.map((slug, i) => {
          const topic = topics.find((t) => t.slug === slug)!
          return (
            <li key={slug} data-slug={slug}>
              <span className="staff-place">{i + 1}</span>
              <TopicTile {...topic} />
              <div className="grow staff-name"><Name topic={topic} /></div>
              <button className="icon-btn" aria-label={`Đưa lên: ${nameOf(topic)}`} disabled={!i || busy} onClick={() => move(slug, -1)}><ArrowUp size={16} /></button>
              <button className="icon-btn" aria-label={`Đưa xuống: ${nameOf(topic)}`} disabled={i === order.length - 1 || busy} onClick={() => move(slug, 1)}><ArrowDown size={16} /></button>
            </li>
          )
        })}
      </ol>
    </>
  )
}

/** Topics of the reading passages. */
export default function Topics() {
  const { role } = useAccount()
  const { changes, topics, failure, load, save } = useTopics()
  const [ordering, setOrdering] = useState(false)
  const toast = useToast()
  const counts = useMemo(() => new Map(TOPICS.map(({ slug }) => [slug, [...wordsOfTopic(slug, changes?.words ?? []).values()].filter(Boolean).length])), [changes])
  const saveOrder = async (order: TopicSlug[]) => {
    await save(putOrder({ order }))
    toast({ text: 'Đã lưu thứ tự chủ đề' })
  }
  return (
    <div className="mid">
      <PageHeader icon={Tags} title="Chủ đề" sub="Chủ đề của bài đọc và những từ để nhận ra chúng.">
        {changes && role === 'admin' && !ordering && <button className="btn outline tall" onClick={() => setOrdering(true)}><ArrowDownUp size={16} /> Sắp xếp</button>}
      </PageHeader>
      {!changes ? (failure !== null ? <LoadFailed failure={failure} again={load} /> : <i className="skeleton tall" />)
        : ordering ? <Order topics={topics} onSave={saveOrder} onClose={() => setOrdering(false)} /> : (
          <ul className="staff-list staff-topics">
            {topics.map((t) => {
              const into = topics.find((x) => x.slug === t.mergedInto)
              return (
                <li key={t.slug}>
                  <Link to={`/admin/topics/${t.slug}`}>
                    <TopicTile {...t} />
                    <span className="grow staff-name"><Name topic={t} /></span>
                    {t.hidden && <span className="chip">Đã ẩn</span>}
                    {into && <span className="chip"><span>Gộp vào</span> <span translate="no">{nameOf(into)}</span></span>}
                    <small>{`${counts.get(t.slug)} từ`}</small>
                    <ChevronRight size={16} />
                  </Link>
                </li>
              )
            })}
          </ul>
        )}
    </div>
  )
}
