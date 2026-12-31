import { useCallback, useEffect, useRef, useState } from 'react'
import { CloudAlert, Newspaper, Search, SearchX } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { TOPICS, TopicSlug, type ReadingTopics } from '@schinese/shared'
import { explainFailure, getReadings, getReadingTopics } from '../api'
import Nothing from '../components/Nothing'
import PageHeader from '../components/PageHeader'
import PickMenu from '../components/PickMenu'
import ReadingCard from '../components/ReadingCard'
import { hskText } from '../scenarios'
import { nameOf } from '../topic-name'
import { usePages } from '../use-pages'

const LEVELS = [1, 2, 3, 4, 5, 6, 7]
/** The server is asked after a pause in typing. */
const PAUSE = 300

/** Articles that staff have published. */
export default function ReadingLibrary() {
  const [params, setParams] = useSearchParams()
  const topic = TopicSlug.safeParse(params.get('topic')).data ?? null
  const level = LEVELS.find((l) => String(l) === params.get('hsk')) ?? null
  const q = params.get('q') ?? ''
  const [topics, setTopics] = useState<ReadingTopics['items']>([])
  const { items, next, busy, failure, load, more } = usePages(useCallback((cursor?: string) => getReadings({ topic, level, q, cursor }), [topic, level, q]))

  const go = useCallback((change: { topic?: string | null; hsk?: number | null; q?: string }) => {
    // From the address and not from the last drawing, which a quick second click would be ahead of
    const p = new URLSearchParams(window.location.search)
    for (const [key, value] of Object.entries(change)) if (value) p.set(key, String(value)); else p.delete(key)
    setParams(p, { replace: true })
  }, [setParams])

  // The field keeps its own text, and the address follows
  const [text, setText] = useState(q)
  const written = useRef(q)
  useEffect(() => {
    if (q === written.current) return
    written.current = q
    setText(q)
  }, [q])
  useEffect(() => {
    const typed = text.trim()
    if (typed === written.current) return
    const timer = setTimeout(() => {
      written.current = typed
      go({ q: typed })
    }, PAUSE)
    return () => clearTimeout(timer)
  }, [text, go])

  useEffect(() => {
    let live = true
    // Without the topics everything else still works
    getReadingTopics().then(({ items }) => live && setTopics(items), () => {})
    return () => { live = false }
  }, [])
  const options = topics.map((t) => ({ value: t.slug as string, label: <span translate="no">{t.emoji} {nameOf(t)}</span>, count: t.count }))
  // One from an old link has no articles any more
  const lost = topic && !topics.some((t) => t.slug === topic) && TOPICS.find((t) => t.slug === topic)
  if (lost) options.push({ value: lost.slug, label: <span translate="no">{lost.emoji} {nameOf(lost)}</span>, count: 0 })

  const filtered = !!(topic || level || q)
  return (
    <>
      <PageHeader icon={Newspaper} title="Bài đọc" sub="Đọc tiếng Trung theo chủ đề và cấp độ, chạm vào từ để xem nghĩa.">
        <label className="field reading-search"><Search size={16} /><input type="search" aria-label="Tìm theo tiêu đề" placeholder="Tìm theo tiêu đề" maxLength={100} value={text} onChange={(e) => setText(e.target.value)} /></label>
      </PageHeader>
      <div className="lib-filters">
        <div className="pills" role="group" aria-label="Lọc theo cấp độ">
          <button aria-pressed={!level} onClick={() => go({ hsk: null })}>Tất cả</button>
          {LEVELS.map((l) => <button key={l} aria-pressed={level === l} onClick={() => go({ hsk: l })}>{hskText(l)}</button>)}
        </div>
        {options.length > 0 && <PickMenu label="Lọc theo chủ đề" value={topic ?? ''} onChange={(v) => go({ topic: v })} options={[{ value: '', label: 'Tất cả chủ đề' }, ...options]} />}
      </div>
      <div className="lib-body">
        {!items ? (failure !== null
          ? <Nothing alert icon={CloudAlert} title="Chưa tải được bài đọc" text={explainFailure(failure)}><button className="btn outline tall" onClick={() => load()}>Thử lại</button></Nothing>
          : <div className="list-grid" role="status"><span className="sr-only">Đang tải bài đọc…</span>{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} className="skeleton tall" />)}</div>)
          : items.length ? (
            <>
              <ul className="list-grid">{items.map((a) => <ReadingCard key={a.id} article={a} list={params.toString()} />)}</ul>
              {failure !== null && <p className="error" role="alert">{explainFailure(failure)}</p>}
              {next && <button className="btn outline tall add-more" disabled={busy} aria-busy={busy} onClick={more}>Xem thêm</button>}
            </>
          ) : filtered ? (
            <Nothing icon={SearchX} text="Không có bài nào khớp với bộ lọc.">
              <button className="btn outline tall" onClick={() => { setText(''); written.current = ''; go({ topic: null, hsk: null, q: '' }) }}>Xóa bộ lọc</button>
            </Nothing>
          ) : <Nothing icon={Newspaper} text="Chưa có bài đọc nào. Hãy quay lại sau nhé." />}
      </div>
    </>
  )
}
