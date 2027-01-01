import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { CircleCheck, FileUp, Info, Link2, Undo2, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { countHanzi, MOST_ARTICLES, PageLink, type ImportItem, type SameTexts, type Topic } from '@schinese/shared'
import { useAccount } from '../account'
import { ApiFailure, explainFailure } from '../api'
import ConfirmDialog from '../components/ConfirmDialog'
import Nothing from '../components/Nothing'
import PageHeader from '../components/PageHeader'
import PickMenu from '../components/PickMenu'
import { locale } from '../i18n'
import { newId } from '../sync'
import { useToast } from '../toast'
import { LEVELS } from '../vocab'
import { deleteImport, getImports, hasCode, postCompare, postPage, postTopic, putArticle, useAsk } from './api'
import { clean, writeArticle } from './article-text'
import { ColleagueName, When } from './Colleague'
import { FIELDS, type Field } from './csv'
import { Title } from './Unsent'
import { articlesOf, buildArticle, columnsOf, compareTexts, pageSource, readSource, type Common, type Found, type Source } from './upload-files'
import { usePages } from './use-pages'
import { useAi } from './use-ai'
import { nameOf, useTopics } from './use-topics'
import { SourcePart } from './Writing'

/** So many articles are on their way at once. */
const AT_ONCE = 4
/** After so many questions without an answer the AI is left alone. */
const MOST_UNANSWERED = 3
const ACCEPT = '.txt,.md,.markdown,.docx,.pdf,.csv,.tsv'
const NAMES: Record<Field, string> = { title: 'Tiêu đề', text: 'Nội dung', translation: 'Bản dịch', topic: 'Chủ đề', level: 'Cấp độ', source: 'Nguồn', sourceUrl: 'Link của nguồn' }
type Table = Extract<Source, { kind: 'table' }>

const FilePick = ({ white, busy, onChoose }: { white?: boolean; busy: boolean; onChoose: (files: File[]) => void }) => (
  <label className={`btn ${white ? 'white' : 'outline'} tall file-pick`} aria-busy={busy}><FileUp size={14} /> <span>{white ? 'Chọn file' : 'Thêm file'}</span>
    <input type="file" multiple accept={ACCEPT} className="sr-only" disabled={busy} onChange={(e) => {
      const files = [...e.target.files ?? []]
      e.target.value = '' // the same file can be chosen again
      if (files.length) onChoose(files)
    }} />
  </label>
)

/** Takes an article from a page on the internet. onGet answers what went wrong. */
function LinkPick({ busy, onGet }: { busy: boolean; onGet: (link: string) => Promise<string | null> }) {
  const [link, setLink] = useState('')
  const [problem, setProblem] = useState<string | null>(null)
  return (
    <form className="staff-link" noValidate onSubmit={async (e) => {
      e.preventDefault()
      if (busy) return
      setProblem(null)
      const failed = await onGet(clean(link))
      setProblem(failed)
      if (!failed) setLink('')
    }}>
      <label className="staff-field">Lấy bài từ link<input type="url" inputMode="url" maxLength={1000} placeholder="https://" value={link} onChange={(e) => setLink(e.target.value)} /></label>
      <button className="btn outline tall" disabled={busy || !link.trim()} aria-busy={busy}><Link2 size={14} /> Lấy bài</button>
      {problem && <p className="error" role="alert">{problem}</p>}
    </form>
  )
}

/** Which column of a table is what. */
function ColumnsPart({ table, change }: { table: Table; change: (table: Table) => void }) {
  const options = columnsOf(table).map(({ letter, sample }, i) => ({ value: String(i), label: <><span>{`Cột ${letter}`}</span>{sample && <span className="muted" translate="no">: {sample}</span>}</> }))
  return (
    <div className="staff-columns">
      <label className="staff-check"><input type="checkbox" checked={table.header} onChange={(e) => change({ ...table, header: e.target.checked })} /> <span>Dòng đầu là tên cột</span></label>
      {FIELDS.map((f) => (
        <div key={f} className="staff-field">
          <span aria-hidden>{NAMES[f]}</span>
          <PickMenu
            className="staff-pick" label={NAMES[f]} value={String(table.columns[f] ?? '')} options={[{ value: '', label: f === 'text' ? 'Chưa chọn cột' : 'Không có' }, ...options]}
            onChange={(v) => {
              const at = v ? Number(v) : null
              // A column is one thing only
              const others = Object.fromEntries(FIELDS.map((o) => [o, table.columns[o] === at ? null : table.columns[o]]))
              change({ ...table, columns: { ...others, [f]: at } as Table['columns'] })
            }}
          />
        </div>
      ))}
    </div>
  )
}

const Place = ({ article: a }: { article: Found }) => <><span translate="no">{a.file}</span>{a.row !== null && <> · <span>{`dòng ${a.row}`}</span></>}</>

/** The whole text, drawn only when somebody wants to see it. */
function Preview({ article }: { article: Found }) {
  const [open, setOpen] = useState(false)
  return (
    <details onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>Xem trước</summary>
      {open && <p className="staff-other" lang="zh-CN" translate="no">{writeArticle(article.lines)}</p>}
    </details>
  )
}

type ItemProps = { article: Found; topics: Topic[]; same: SameTexts['items'][number]; twice: boolean; chosen: boolean; locked: boolean; done: boolean; onChoose: (id: string, chosen: boolean) => void }
/** Kept as it is while others arrive: drawing 200 of them for each answer would take longer than the upload. */
const Item = memo(function Item({ article: a, topics, same, twice, chosen, locked, done, onChoose }: ItemProps) {
  const topic = topics.find((t) => t.slug === a.topics?.main)
  const translated = a.lines.filter((l) => l.vi).length
  return (
    <li>
      <label className="staff-check grow">
        {done ? <CircleCheck size={18} className="staff-certain" aria-label="Đã tải lên" /> : <input type="checkbox" checked={chosen} disabled={locked} onChange={(e) => onChoose(a.id, e.target.checked)} />}
        <span className="grow staff-name">
          <Title>{a.title}</Title>
          <small><Place article={a} /> · <span>{`${a.lines.reduce((n, l) => n + countHanzi(l.hanzi), 0).toLocaleString(locale)} chữ Hán`}</span> · <span>{`${translated} / ${a.lines.length} câu có bản dịch`}</span></small>
        </span>
      </label>
      <span className="staff-marks">
        {/* In another tab, because what was chosen here is not kept */}
        {same && <Link className="chip" to={`/admin/articles/${same.id}`} target="_blank">Đã có bài này</Link>}
        {twice && <span className="chip">Trùng với bài ở trên</span>}
        {topic && <span className="chip" translate="no">{nameOf(topic)}</span>}
        {a.level && <span className="tag-hsk">{LEVELS[a.level - 1].name}</span>}
      </span>
      <div className="staff-more-of">
        {a.notes.map((n) => <p key={n.text} className="muted small-text"><span>{n.text}</span>{n.item && <> <b translate="no">{n.item}</b></>}</p>)}
        <Preview article={a} />
      </div>
    </li>
  )
})

type RoundProps = { id: string; topics: Topic[]; /** Something has arrived on the server. */ onSaved: () => void; onUndo: (upload: Pick<ImportItem, 'id' | 'articles' | 'untouched'>) => void; onNext: () => void }

/** One upload: choosing files, looking at what is in them, and sending it. */
function Round({ id, topics, onSaved, onUndo, onNext }: RoundProps) {
  const ask = useAsk()
  const { ai } = useAi()
  const [sources, setSources] = useState<Source[]>([])
  const [reading, setReading] = useState(false)
  const [common, setCommon] = useState<Common>({ source: '', sourceUrl: '', rights: null })
  /** What people decided; otherwise everything is chosen that is not there already. */
  const [decided, setDecided] = useState(new Map<string, boolean>())
  const choose = useCallback((id: string, chosen: boolean) => setDecided((old) => new Map(old).set(id, chosen)), [])
  const [same, setSame] = useState(new Map<string, SameTexts['items'][number]>())
  const [compareFailure, setCompareFailure] = useState<unknown>(null)
  /** What came back for each article: whether it has a topic, or why it was refused. */
  const [results, setResults] = useState(new Map<string, { topic: boolean } | { failure: unknown }>())
  const [running, setRunning] = useState(0)
  const [problem, setProblem] = useState('')
  /** Why the AI is not asked about the rest. */
  const [aiProblem, setAiProblem] = useState('')
  const here = useRef(true)
  useEffect(() => {
    here.current = true
    return () => { here.current = false }
  }, [])

  const all = useMemo(() => sources.flatMap((s) => articlesOf(s, topics)), [sources, topics])
  const good = useMemo(() => all.filter((a) => !a.problem), [all])
  const twice = useMemo(() => {
    const seen = new Set<string>()
    return new Set(good.flatMap((a) => (seen.has(a.key) ? [a.id] : (seen.add(a.key), []))))
  }, [good])

  const unknown = useMemo(() => [...new Set(good.map((a) => a.key))].filter((k) => !same.has(k)), [good, same])
  const [again, setAgain] = useState(0)
  useEffect(() => {
    if (!unknown.length) return
    let live = true
    compareTexts(unknown, (texts) => ask(postCompare({ texts }))).then((found) => {
      if (!live) return
      setSame((old) => new Map([...old, ...found]))
      setCompareFailure(null)
    }, (e) => { if (live) setCompareFailure(e) })
    return () => { live = false }
  }, [unknown, ask, again])
  const comparing = unknown.length > 0 && compareFailure === null

  const arrived = new Set(good.filter((a) => 'topic' in (results.get(a.id) ?? {})).map((a) => a.id))
  const failures = good.flatMap((a) => {
    const r = results.get(a.id)
    return r && 'failure' in r ? [{ a, failure: r.failure }] : []
  })
  // What has arrived must stay what it is, so nothing about the files changes from then on
  const locked = running > 0 || arrived.size > 0
  const isChosen = (a: Found) => decided.get(a.id) ?? (!same.get(a.key) && !twice.has(a.id))
  const waiting = good.filter((a) => isChosen(a) && !arrived.has(a.id))
  const tooMany = !locked && waiting.length > MOST_ARTICLES
  const allChosen = good.every(isChosen)

  useEffect(() => {
    if (!running) return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [running])

  const open = async (files: File[]) => {
    setReading(true)
    setProblem('')
    const read = await Promise.all(files.map(readSource))
    setSources((old) => [...old, ...read])
    setReading(false)
  }

  const openLink = async (link: string) => {
    setReading(true)
    try {
      const url = PageLink.safeParse({ url: link })
      if (!url.success) throw new ApiFailure('invalid_input', ['url'])
      const source = pageSource(await ask(postPage(url.data)))
      if (!source) return 'Không thấy chữ Hán nào trong trang này. Nếu trang vẫn hiện bài, hãy chép nội dung vào file Word hoặc .txt.'
      setSources((old) => [...old, source])
      return null
    } catch (e) {
      return explainFailure(e)
    } finally {
      setReading(false)
    }
  }

  const send = async () => {
    if (running) return
    setProblem('')
    setRunning(waiting.length)
    const files = new Set(all.filter((a) => isChosen(a)).map((a) => a.file))
    const upload = { id, name: clean([...files].join(', ').slice(0, 200)) }
    const queue = [...waiting]
    setResults((old) => new Map([...old].filter(([, r]) => 'topic' in r)))
    /** Without a connection or a session all others would fail as well. */
    let stopped: unknown = null
    let asks = !!ai?.auto
    let unanswered = 0
    setAiProblem('')
    /** Nothing that goes wrong here matters to the upload: the article then waits for somebody who chooses. */
    const askTopic = async (id: string, version: number) => {
      try {
        const { topics } = await ask(postTopic(id, { version }))
        setResults((old) => new Map(old).set(id, { topic: !!topics }))
      } catch (e) {
        if (!asks || hasCode(e, 'ai_refused', 'article_changed')) return
        if (hasCode(e, 'ai_failed') && ++unanswered < MOST_UNANSWERED) return
        asks = false
        setAiProblem(explainFailure(e))
      }
    }
    const work = async () => {
      for (let a = queue.shift(); a && here.current && stopped === null; a = queue.shift()) {
        const { id } = a
        try {
          const saved = await ask(putArticle(id, await buildArticle(a, common, upload)))
          setResults((old) => new Map(old).set(id, { topic: !!saved.topics }))
          if (asks && here.current && !saved.topics && saved.sentences.length) await askTopic(id, saved.version)
        } catch (failure) {
          if (!(failure instanceof ApiFailure)) stopped = failure // pinyin could not be loaded
          else if (hasCode(failure, 'unreachable', 'unauthorized', 'not_found') || (hasCode(failure, 'invalid_input') && failure.fields.includes('sourceUrl') && !a.source && !a.sourceUrl)) stopped = failure
          else setResults((old) => new Map(old).set(id, { failure }))
        }
      }
    }
    await Promise.all(Array.from({ length: AT_ONCE }, work))
    if (!here.current) return
    if (stopped !== null) setProblem(stopped instanceof ApiFailure ? explainFailure(stopped) : 'Không tạo được phiên âm. Kiểm tra mạng rồi thử lại.')
    setRunning(0)
    onSaved()
  }

  if (!sources.length) {
    return (
      <>
        <Nothing icon={FileUp} text="Chọn một hoặc nhiều file .txt, .md, .docx, .pdf, .csv. Bạn xem trước các bài rồi mới tải lên."><FilePick white busy={reading} onChoose={open} /></Nothing>
        <div className="staff-write staff-first-link"><LinkPick busy={reading} onGet={openLink} /></div>
      </>
    )
  }
  const broken = all.filter((a) => a.problem)
  const withoutTopic = [...results.values()].filter((r) => 'topic' in r && !r.topic).length
  const finished = !running && arrived.size > 0
  return (
    <>
      <div className="staff-write staff-upload">
        <div className="staff-main">
          {finished && (
            <section className="staff-done" role="status">
              <p><CircleCheck size={18} className="staff-certain" /> <b>{`Đã tải lên ${arrived.size} bài thành bản nháp.`}</b></p>
              {withoutTopic > 0 && <p className="muted">{`${withoutTopic} bài cần bạn chọn chủ đề, vì máy chưa chắc.`}</p>}
              {aiProblem && <p className="muted"><span>AI không được hỏi về mọi bài:</span> <span>{aiProblem}</span></p>}
              <div className="row wrap">
                <Link className="btn outline tall" to={`/admin/articles?import=${id}`}>Xem các bài vừa tải</Link>
                <button className="btn outline tall" onClick={onNext}><FileUp size={14} /> Tải lượt khác</button>
                <button className="btn outline tall" onClick={() => onUndo({ id, articles: arrived.size, untouched: arrived.size })}><Undo2 size={14} /> Hoàn tác lượt này</button>
              </div>
            </section>
          )}
          {!locked && (
            <section>
              <div className="head"><h2>File và link đã chọn</h2><FilePick busy={reading} onChoose={open} /></div>
              <ul className="staff-list">
                {sources.map((s) => (
                  <li key={s.id}>
                    <div className="grow staff-name"><b translate="no">{s.name}</b>{s.kind === 'problem' && <p className="error">{s.problem}</p>}</div>
                    <button className="icon-btn" aria-label="Bỏ mục này" onClick={() => setSources((old) => old.filter((o) => o.id !== s.id))}><X size={16} /></button>
                    {s.kind === 'table' && <ColumnsPart table={s} change={(t) => setSources((old) => old.map((o) => (o.id === t.id ? t : o)))} />}
                  </li>
                ))}
              </ul>
              <LinkPick busy={reading} onGet={openLink} />
            </section>
          )}
          {broken.length + failures.length > 0 && (
            <section>
              <div className="head"><h2>{`Không tải lên được: ${broken.length + failures.length}`}</h2></div>
              <ul className="staff-list staff-broken">
                {[...failures.map(({ a, failure }) => ({ a, why: explainFailure(failure) })), ...broken.map((a) => ({ a, why: a.problem! }))].map(({ a, why }) => (
                  <li key={a.id}><div className="grow staff-name">{a.title && <Title>{a.title}</Title>}<small><Place article={a} /></small><p className="error">{why}</p></div></li>
                ))}
              </ul>
            </section>
          )}
          {good.length > 0 && (
            <section>
              <div className="head">
                <h2>{`Đọc được ${good.length} bài`}</h2>
                {!locked && good.length > 1 && <button className="btn outline" onClick={() => setDecided(new Map(good.map((a) => [a.id, !allChosen])))}>{allChosen ? 'Bỏ chọn tất cả' : 'Chọn tất cả'}</button>}
              </div>
              {compareFailure !== null && !locked && (
                <div className="notice"><Info size={16} /> <span className="grow">Chưa kiểm tra được bài nào đã có sẵn.</span>
                  <button className="btn outline" onClick={() => { setCompareFailure(null); setAgain(again + 1) }}>Thử lại</button>
                </div>
              )}
              <ul className="staff-list staff-found">
                {good.map((a) => (
                  <Item key={a.id} article={a} topics={topics} same={same.get(a.key) ?? null} twice={twice.has(a.id)} chosen={isChosen(a)} locked={locked} done={arrived.has(a.id)} onChoose={choose} />
                ))}
              </ul>
            </section>
          )}
        </div>
        <aside aria-label="Thông tin chung">
          <fieldset disabled={locked}>
            <SourcePart {...common} change={(some) => { setProblem(''); setCommon((old) => ({ ...old, ...some })) }} />
          </fieldset>
          <p className="muted small-text">Dùng cho mọi bài trong lượt này; bài lấy từ link hoặc có nguồn riêng trong file thì giữ nguồn đó. Có thể bỏ trống, nhưng mỗi bài cần đủ nguồn và quyền sử dụng mới gửi duyệt được.</p>
          <p className="muted small-text">Các bài được lưu thành bản nháp. Máy thêm phiên âm, gợi ý chủ đề và cấp độ khi tải lên.</p>
          {ai?.auto && <p className="muted small-text">Bài nào bộ đếm từ chưa chắc về chủ đề thì AI được hỏi.</p>}
        </aside>
      </div>
      {(waiting.length > 0 || !locked || running > 0) && (
        <div className="staff-save">
          <div className="grow">
            {problem && <p className="error" role="alert">{problem}</p>}
            {tooMany && <p className="error">{`Mỗi lượt tối đa ${MOST_ARTICLES} bài. Hãy bỏ chọn bớt.`}</p>}
            <p className="muted small-text" role="status">{running && !waiting.length ? 'Đã tải lên, đang hỏi AI về chủ đề. Đừng đóng trang này.' : running ? `Đang tải lên, còn ${waiting.length} bài. Đừng đóng trang này.` : comparing ? 'Đang kiểm tra bài nào đã có sẵn…' : locked ? `Còn ${waiting.length} bài chưa tải lên.` : waiting.length ? 'Chưa có gì được lưu lên máy chủ.' : 'Chưa có bài nào được chọn.'}</p>
            {running > 0 && <progress aria-label="Tiến độ tải lên" max={running} value={running - waiting.length + failures.length} />}
          </div>
          <button className="btn white tall" disabled={running > 0 || reading || comparing || tooMany || !waiting.length} aria-busy={running > 0} onClick={send}>{locked ? 'Tải tiếp' : `Tải lên ${waiting.length} bài`}</button>
        </div>
      )}
    </>
  )
}

/** Uploads several reading passages at once. */
export default function Upload() {
  const { user, role } = useAccount()
  const ask = useAsk()
  const toast = useToast()
  const { topics } = useTopics()
  const { items, next, busy, failure, load, more } = usePages(getImports)
  /** The upload that is being prepared; its id is made here, like those of its articles. */
  const [id, setId] = useState(newId)
  const [undoing, setUndoing] = useState<Pick<ImportItem, 'id' | 'articles' | 'untouched'> | null>(null)

  const undo = async () => {
    const { deleted, kept } = await ask(deleteImport(undoing!.id))
    toast({ text: kept ? `Đã xóa ${deleted} bài, giữ lại ${kept} bài` : `Đã hoàn tác lượt tải, xóa ${deleted} bài` })
    if (undoing!.id === id) setId(newId())
    void load()
  }
  // Somebody may have gone on with an article meanwhile
  const now = undoing && (items?.find((i) => i.id === undoing.id) ?? undoing)
  const rest = now ? now.articles - now.untouched : 0
  return (
    <>
      <PageHeader icon={FileUp} title="Tải nhiều bài" sub="Mỗi file .txt, .md, .docx, .pdf hoặc mỗi link là một bài; mỗi dòng của file CSV là một bài." />
      <Round key={id} id={id} topics={topics} onSaved={() => void load()} onUndo={setUndoing} onNext={() => setId(newId())} />
      {items && items.length > 0 && (
        <section className="staff-uploads">
          <div className="head"><h2>Các lượt đã tải</h2></div>
          <ul className="staff-list">
            {items.map((i) => (
              <li key={i.id}>
                <div className="grow staff-name"><b translate="no">{i.name}</b><small><ColleagueName who={i.author} /> · <When at={i.createdAt} /> · <span>{`${i.articles} bài`}</span></small></div>
                <Link className="btn outline" to={`/admin/articles?import=${i.id}`}>Xem các bài</Link>
                {i.untouched > 0 && (role === 'admin' || i.author?.id === user!.id) && <button className="btn outline" onClick={() => setUndoing(i)}><Undo2 size={14} /> Hoàn tác</button>}
              </li>
            ))}
          </ul>
          {next && <button className="btn outline tall staff-more" disabled={busy} aria-busy={busy} onClick={more}>Xem thêm</button>}
        </section>
      )}
      {failure !== null && (
        <div className="notice staff-uploads"><Info size={16} /> <span className="grow">Chưa tải được các lượt trước.</span><button className="btn outline" onClick={() => void load()}>Thử lại</button></div>
      )}
      {now && (
        <ConfirmDialog title="Hoàn tác lượt tải?" action="Xóa các bài này" danger run={undo} onClose={() => setUndoing(null)}>
          <p>{`${now.untouched} bài của lượt này sẽ bị xóa cho cả đội ngũ.`}</p>
          {rest > 0 && <p>{`${rest} bài đã được sửa, gửi duyệt hoặc xuất bản nên được giữ lại.`}</p>}
        </ConfirmDialog>
      )}
    </>
  )
}
