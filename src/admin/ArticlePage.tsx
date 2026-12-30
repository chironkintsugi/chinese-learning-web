import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { Circle, CircleCheck, CircleHelp, FileUp, FileX, Info, Lock, Trash2 } from 'lucide-react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import {
  Article, countHanzi, LONGEST_ARTICLE, missingIn, SaveArticle, sortArticle, topicsByRules,
  type ArticleTopics, type Needed, type Rights, type Topic, type TopicChanges, type TopicSlug, type TopicSuggestions,
} from '@schinese/shared'
import { useAccount } from '../account'
import { ApiFailure, explainFailure } from '../api'
import ConfirmDialog from '../components/ConfirmDialog'
import Modal from '../components/Modal'
import Nothing from '../components/Nothing'
import PageHeader from '../components/PageHeader'
import PickMenu from '../components/PickMenu'
import Segmented from '../components/Segmented'
import { locale } from '../i18n'
import { showTitle } from '../page-title'
import ComingSoon from '../pages/ComingSoon'
import { newId } from '../sync'
import { useToast } from '../toast'
import { LEVELS } from '../vocab'
import { deleteArticle, getArticle, hasCode, putArticle, useAsk } from './api'
import { ColleagueName, When } from './Articles'
import { draftOf, dropDraft, keepDraft, NEW, readDraft, sameDraft, type Draft } from './article-drafts'
import { addPinyin, clean, decode, parseArticle, pinyinFits, readArticle, suggestLevel, toSentence, writeArticle, type Line } from './article-text'
import LoadFailed from './LoadFailed'
import { nameOf, useTopics } from './use-topics'

/** So many sentences are drawn at first, and so many more each time. */
const PART = 50
/** Of each suggested topic so many words are named. */
const WORDS = 6
/** Many times the longest article with its translation. */
const LARGEST_FILE = 1_000_000

const RIGHTS: Record<Rights, { label: string; text: string }> = {
  own: { label: 'Bài tự viết', text: 'Ở ô nguồn, ghi tên người viết hoặc tên trang của bạn.' },
  permission: { label: 'Được tác giả cho phép', text: 'Ở ô nguồn, ghi tên tác giả hoặc nơi đăng. Hãy giữ lại lời cho phép.' },
  license: { label: 'Giấy phép mở', text: 'Ở ô nguồn, ghi cả tác giả và tên giấy phép, ví dụ CC BY 4.0.' },
}
const NEEDED: Record<Needed, string> = { title: 'Tiêu đề', text: 'Nội dung', topic: 'Chủ đề', level: 'Cấp độ', source: 'Nguồn', rights: 'Quyền sử dụng' }

type Change = (some: Partial<Draft>) => void

/** The whole text in one field. */
function TextView({ draft, readOnly, change, known }: { draft: Draft; readOnly: boolean; change: Change; known: Map<string, string> }) {
  const text = draft.text ?? writeArticle(draft.lines)
  const { lost, whole, pinyin } = useMemo(() => (draft.text === null ? { lost: [], whole: 0, pinyin: 0 } : parseArticle(draft.text)), [draft.text])
  return (
    <>
      {/* On the field itself, lang and translate would leave its label untranslated */}
      <div lang="zh-CN" translate="no">
        <textarea
          className="staff-text" aria-label="Nội dung bài" spellCheck={false} readOnly={readOnly} value={text}
          onChange={(e) => change({ text: e.target.value, lines: parseArticle(e.target.value, known).lines })}
        />
      </div>
      {lost.length > 0 && <p className="error"><span>Chưa dùng được, vì không có chữ Hán và không nằm dưới câu tiếng Trung nào:</span> <b translate="no">{lost.slice(0, 3).join(' / ')}{lost.length > 3 && ' …'}</b></p>}
      {whole > 0 && <p className="notice"><Info size={16} /> <span>{`Có ${whole} đoạn được giữ nguyên, vì số câu tiếng Trung và tiếng Việt khác nhau. Muốn tách, hãy đặt mỗi câu một dòng, bản dịch ngay dưới.`}</span></p>}
      {pinyin > 0 && <p className="notice"><Info size={16} /> <span>Các dòng chỉ có phiên âm được bỏ qua, vì máy tự tạo phiên âm. Bạn sửa được ở phần Từng câu.</span></p>}
      {!readOnly && <p className="muted small-text">Dán bài vào đây. Dòng tiếng Việt ngay dưới dòng tiếng Trung là bản dịch của nó; dòng trống bắt đầu đoạn mới. Câu và phiên âm được tách tự động.</p>}
    </>
  )
}

/** Sentence by sentence, to correct pinyin and translations. The characters are changed in the text. */
function SentenceView({ lines, readOnly, change, shown, onMore }: { lines: Line[]; readOnly: boolean; change: (i: number, line: Line) => void; shown: number; onMore: () => void }) {
  if (!lines.length) return <Nothing icon={Info} text="Chưa có câu nào. Hãy dán bài ở phần Văn bản trước." />
  return (
    <>
      {!readOnly && <p className="muted small-text">Sửa phiên âm và bản dịch ở đây; chữ Hán sửa ở phần Văn bản. Xóa hết phiên âm của một câu thì máy điền lại.</p>}
      <ol className="staff-sentences">
        {lines.slice(0, shown).map((l, i) => {
          const wrong = l.pinyin !== null && !pinyinFits(l)
          return (
            <li key={i} className={l.para && 'is-para'}>
              <span className="staff-place">{i + 1}</span>
              <p lang="zh-CN" translate="no">{l.hanzi}</p>
              <div translate="no">
                <textarea
                  aria-label={`Phiên âm câu ${i + 1}`} rows={1} aria-invalid={wrong} spellCheck={false} autoCapitalize="off" readOnly={readOnly} value={l.pinyin ?? ''}
                  onChange={(e) => change(i, { ...l, pinyin: e.target.value.replace(/\s*[\r\n]+\s*/g, ' ') })} onBlur={() => { if (!readOnly && l.pinyin !== null && !l.pinyin.trim()) change(i, { ...l, pinyin: null }) }}
                />
              </div>
              {wrong && <p className="error">{`Cần ${countHanzi(l.hanzi)} âm tiết, cách nhau bằng dấu cách, chỉ gồm chữ cái; đang có ${l.pinyin!.split(/\s+/).filter(Boolean).length}.`}</p>}
              <div translate="no">
                <textarea
                  aria-label={`Bản dịch câu ${i + 1}`} rows={1} placeholder="Chưa có bản dịch" readOnly={readOnly} maxLength={5000} value={l.vi}
                  onChange={(e) => change(i, { ...l, vi: e.target.value.replace(/\s*[\r\n]+\s*/g, ' ') })}
                />
              </div>
            </li>
          )
        })}
      </ol>
      {lines.length > shown && <button type="button" className="btn outline tall staff-more" onClick={onMore}>Xem thêm</button>}
    </>
  )
}

function TopicPart({ topics, now, chosen, evidence, change }: { topics: Topic[]; now: ArticleTopics | null; chosen: ArticleTopics | null; evidence: TopicSuggestions; change: Change }) {
  const label = (slug: TopicSlug) => {
    const t = topics.find((t) => t.slug === slug)!
    return <span translate="no">{t.emoji} {nameOf(t)}</span>
  }
  const byRules = topicsByRules(evidence)
  /** What can be chosen; a topic that was hidden or merged later stays where it is. */
  const options = (keep: TopicSlug | undefined, not: TopicSlug[]) => topics
    .filter((t) => t.slug === keep || (!t.hidden && !t.mergedInto && !not.includes(t.slug))).map((t) => ({ value: t.slug, label: label(t.slug) }))
  const setMain = (main: string) => change({ topics: main ? { main: main as TopicSlug, more: (chosen?.more ?? []).filter((m) => m !== main) } : null })
  const more = now?.more ?? []
  const setMore = (i: number, slug: string) => {
    const next = [...more]
    next.splice(i, 1, ...(slug ? [slug as TopicSlug] : []))
    change({ topics: { main: now!.main, more: next } })
  }
  return (
    <section>
      <h2>Chủ đề</h2>
      <PickMenu className="staff-pick" label="Chủ đề chính" value={chosen?.main ?? ''} onChange={setMain} options={[
        { value: '', label: byRules ? <><span>Máy chọn:</span> {label(byRules.main)}</> : 'Cần chọn chủ đề' }, ...options(chosen?.main, []),
      ]} />
      <p className="muted small-text">{chosen ? 'Do người chọn; máy không đổi nữa.' : byRules ? 'Máy chắc chắn với chủ đề này. Bạn có thể chọn chủ đề khác.' : evidence.suggestions.length ? 'Máy chưa chắc. Hãy chọn một chủ đề.' : 'Máy chưa thấy từ quen thuộc nào trong bài.'}</p>
      {evidence.suggestions.length > 0 && (
        <ul className="staff-suggest" aria-label="Chủ đề được gợi ý">
          {evidence.suggestions.map((s) => (
            <li key={s.slug}>
              <button type="button" className="btn outline" aria-pressed={now?.main === s.slug} onClick={() => setMain(s.slug)}>{now?.main === s.slug && <CircleCheck size={14} />} {label(s.slug)}</button>
              <small translate="no" lang="zh-CN">{s.words.slice(0, WORDS).map((w) => w.word).join(' ')}</small>
            </li>
          ))}
        </ul>
      )}
      {now && [...more, '' as const].slice(0, 2).map((slug, i) => (
        <PickMenu
          key={i} className="staff-pick" label={`Chủ đề phụ ${i + 1}`} value={slug} onChange={(v) => setMore(i, v)}
          options={[{ value: '', label: 'Không có chủ đề phụ' }, ...options(slug || undefined, [now.main, ...more])]}
        />
      ))}
    </section>
  )
}

/** Somebody else was faster: both versions still exist, and the person here chooses. */
function ConflictDialog({ theirs, onMine, onTheirs, onClose }: { theirs: Article; onMine: () => void; onTheirs: () => void; onClose: () => void }) {
  return (
    <Modal label="Bài đã có bản mới hơn" onClose={onClose}>
      <div className="staff-conflict">
        <h2>Bài đã có bản mới hơn</h2>
        <p><b><ColleagueName who={theirs.editor} /></b> <span>đã lưu bài này sau khi bạn mở nó, lúc</span> <When at={theirs.updatedAt} />.</p>
        <p>Nếu giữ bản của bạn, bản đó sẽ bị thay. Nếu dùng bản đó, phần bạn vừa sửa sẽ bị bỏ.</p>
        <details>
          <summary>Xem bản mới hơn</summary>
          <p className="staff-other" lang="zh-CN" translate="no">{`${theirs.title}\n\n${writeArticle(draftOf(theirs).lines)}`.trim()}</p>
        </details>
        <div className="row end">
          <button className="btn outline tall" onClick={onTheirs}>Dùng bản mới hơn</button>
          <button className="btn white tall" onClick={onMine}>Giữ bản của tôi</button>
        </div>
      </div>
    </Modal>
  )
}

type EditorProps = { id: string; start: Draft; article: Article | null; changes: TopicChanges; topics: Topic[] }

function Editor({ id, start, article, changes, topics }: EditorProps) {
  const { user, role } = useAccount()
  const userId = user!.id
  const ask = useAsk()
  const toast = useToast()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [draft, setDraft] = useState(start)
  const [saved, setSaved] = useState(article)
  const readOnly = !!saved && role !== 'admin' && saved.author?.id !== userId
  const [view, setView] = useState<'text' | 'sentences'>(readOnly ? 'sentences' : 'text')
  const [shown, setShown] = useState(PART)
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState('')
  const [fileProblem, setFileProblem] = useState('')
  const [conflict, setConflict] = useState<Article | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [kept, setKept] = useState(true)
  /** Pinyin by sentence, so that a correction survives when the text around it changes. */
  const known = useRef(new Map<string, string>())

  const change: Change = useCallback((some) => {
    setDraft((d) => ({ ...d, ...some }))
    setProblem('')
  }, [])
  const before = useMemo(() => (saved ? draftOf(saved) : NEW), [saved])
  const { text, title, lines } = draft
  // Text that is no part of any sentence would be gone after saving, so it counts as not saved
  const dirty = useMemo(() => !sameDraft(draft, before) || (!!text && parseArticle(text).lost.length > 0), [draft, before, text])
  /** The draft that this browser held when the page was opened. */
  const [restored, setRestored] = useState(!!article && dirty)

  useEffect(() => {
    if (readOnly) return
    if (dirty) setKept(keepDraft(userId, id, draft))
    else dropDraft(userId, id)
  }, [readOnly, dirty, draft, userId, id])
  useEffect(() => {
    if (!dirty || kept || readOnly) return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty, kept, readOnly])

  useEffect(() => {
    for (const l of lines) if (l.pinyin?.trim()) known.current.set(l.hanzi, l.pinyin)
    if (lines.every((l) => l.pinyin !== null)) return
    let live = true
    addPinyin(lines).then((all) => {
      const made = new Map(all.map((l) => [l.hanzi, l.pinyin]))
      if (live) setDraft((d) => ({ ...d, lines: d.lines.map((l) => (l.pinyin === null ? { ...l, pinyin: made.get(l.hanzi) ?? null } : l)) }))
    }, () => {}) // without a connection: saving tries again and says so
    return () => { live = false }
  }, [lines])

  const name = clean(title)
  useEffect(() => showTitle(pathname), [pathname, name])

  const input = useDeferredValue(useMemo(() => ({ title: clean(title), lines }), [title, lines]))
  const hanzi = useMemo(() => input.lines.reduce((n, l) => n + countHanzi(l.hanzi), 0), [input])
  const evidence = useMemo((): TopicSuggestions => {
    // For the same text the server has decided already
    const same = saved?.title === input.title && saved.sentences.length === input.lines.length && saved.sentences.every((s, i) => s.hanzi === input.lines[i].hanzi)
    if (same) return saved.evidence
    return hanzi > LONGEST_ARTICLE ? { suggestions: [], certain: false } : sortArticle({ title: input.title, sentences: input.lines }, changes)
  }, [input, hanzi, saved, changes])
  const level = useMemo(() => suggestLevel(input.lines), [input])
  const topicsNow = draft.topics ?? topicsByRules(evidence)
  const missing = missingIn({ title, sentences: lines, topics: topicsNow, level: draft.level ?? level?.level ?? null, source: draft.source, rights: draft.rights })
  const untranslated = lines.filter((l) => !l.vi.trim()).length

  const save = async (version = draft.version) => {
    if (busy) return
    setBusy(true)
    setProblem('')
    try {
      const count = lines.reduce((n, l) => n + countHanzi(l.hanzi), 0)
      if (count > LONGEST_ARTICLE) return setProblem(`Bài có ${count.toLocaleString(locale)} chữ Hán, tối đa ${LONGEST_ARTICLE.toLocaleString(locale)}.`)
      const whole = await addPinyin(lines).catch(() => null)
      if (!whole) return setProblem('Không tạo được phiên âm. Kiểm tra mạng rồi thử lại.')
      const wrong = whole.findIndex((l) => !pinyinFits(l))
      if (wrong >= 0) {
        setView('sentences')
        setShown((n) => Math.max(n, wrong + 1))
        return setProblem(`Phiên âm câu ${wrong + 1} chưa khớp với chữ Hán.`)
      }
      const body = SaveArticle.safeParse({
        version, title: name, sentences: whole.map(toSentence), topics: draft.topics, level: draft.level ?? suggestLevel(whole)?.level ?? null, levelBy: draft.level ? 'person' : 'rules',
        source: clean(draft.source), sourceUrl: clean(draft.sourceUrl), rights: draft.rights,
      })
      if (!body.success) throw new ApiFailure('invalid_input', body.error.issues.map((i) => String(i.path[0])))
      const now = await ask(putArticle(id, body.data))
      setSaved(now)
      // What was typed while the answer was on its way stays
      setDraft((d) => ({ ...d, version: now.version }))
      setRestored(false)
      toast({ text: 'Đã lưu bài', item: now.title || undefined })
      if (!saved) navigate(pathname, { replace: true, state: null }) // no longer a new one
    } catch (e) {
      if (!hasCode(e, 'article_changed')) return setProblem(explainFailure(e))
      try {
        setConflict(await ask(getArticle(id)))
      } catch (e) {
        setProblem(explainFailure(e))
      }
    } finally {
      setBusy(false)
    }
  }

  /** Gives up what is written here for what the server has; can be undone, also after leaving the page. */
  const giveUp = (now: Article) => {
    const mine = draft
    setSaved(now)
    setDraft(draftOf(now))
    setRestored(false)
    setProblem('')
    toast({ text: 'Đã bỏ phần chưa lưu', undo: () => { keepDraft(userId, id, mine); setDraft(mine) } })
  }

  const open = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = '' // the same file can be chosen again
    if (!file) return
    setFileProblem('')
    if (file.size > LARGEST_FILE) return setFileProblem('File quá lớn. Mỗi bài tối đa 10.000 chữ Hán.')
    const content = await file.arrayBuffer().then((b) => decode(new Uint8Array(b)), () => null)
    if (content === null) return setFileProblem('Không đọc được file này. Hãy chọn file .txt hoặc .md.')
    const read = readArticle(file.name, content)
    if (!countHanzi(read.text)) return setFileProblem('File này không có chữ Hán nào.')
    change({ text: read.text, lines: parseArticle(read.text, known.current).lines, ...(!name && { title: read.title }) })
    setView('text')
    toast({ text: 'Đã mở file', item: file.name, undo: lines.length || text ? () => { keepDraft(userId, id, draft); setDraft((d) => ({ ...draft, version: d.version })) } : undefined })
  }

  const remove = async () => {
    await ask(deleteArticle(id))
    dropDraft(userId, id)
    navigate('/admin/articles')
    toast({ text: 'Đã xóa bài' })
  }

  return (
    <>
      <PageHeader back={{ to: '/admin/articles', label: 'Quay lại danh sách bài' }} title={name ? <span lang="zh-CN" translate="no">{name}</span> : saved ? 'Bài chưa có tiêu đề' : 'Bài mới'}
        sub={saved ? <><span>Người viết:</span> <ColleagueName who={saved.author} /><i>·</i><span>Bản nháp</span></> : 'Bản nháp'}>
        {saved && role === 'admin' && <button className="btn outline tall danger" onClick={() => setDeleting(true)}><Trash2 size={14} /> Xóa bài</button>}
      </PageHeader>
      {readOnly && <p className="notice"><Lock size={16} /> <span>Bạn chỉ xem được bài này. Người viết và quản trị viên mới sửa được.</span></p>}
      {restored && dirty && saved && (
        <div className="notice"><Info size={16} /> <span className="grow">Đang hiện phần bạn đã sửa nhưng chưa lưu lần trước.</span>
          <button className="btn outline" onClick={() => giveUp(saved)}>Dùng bản đã lưu</button>
        </div>
      )}
      <div className="staff-write">
        <div className="staff-main">
          <fieldset disabled={readOnly}>
            <label className="staff-field">Tiêu đề<input lang="zh-CN" maxLength={200} value={title} onChange={(e) => change({ title: e.target.value })} /></label>
          </fieldset>
          <div className="row staff-bar">
            <Segmented label="Cách xem bài" value={view} onChange={setView} options={[{ value: 'text', label: 'Văn bản' }, { value: 'sentences', label: 'Từng câu' }]} />
            {!readOnly && (
              <label className="btn outline tall file-pick"><FileUp size={14} /> <span>Mở file .txt, .md</span>
                <input type="file" accept=".txt,.md,.markdown,text/plain,text/markdown" className="sr-only" onChange={open} />
              </label>
            )}
            <small className={hanzi > LONGEST_ARTICLE ? 'error' : ''}>{`${hanzi.toLocaleString(locale)} / ${LONGEST_ARTICLE.toLocaleString(locale)} chữ Hán, ${lines.length.toLocaleString(locale)} câu`}</small>
          </div>
          {fileProblem && <p className="error" role="alert">{fileProblem}</p>}
          {view === 'text' ? <TextView draft={draft} readOnly={readOnly} change={change} known={known.current} /> : (
            <SentenceView lines={lines} readOnly={readOnly} shown={shown} onMore={() => setShown(shown + PART * 4)}
              change={(i, line) => { setProblem(''); setDraft((d) => ({ ...d, text: null, lines: d.lines.map((l, k) => (k === i ? line : l)) })) }} />
          )}
        </div>
        <aside aria-label="Thông tin bài">
          <fieldset disabled={readOnly}>
            <TopicPart topics={topics} now={topicsNow} chosen={draft.topics} evidence={evidence} change={change} />
            <section>
              <h2>Cấp độ</h2>
              <PickMenu className="staff-pick" label="Cấp độ" value={String(draft.level ?? '')} onChange={(v) => change({ level: Number(v) || null })} options={[
                { value: '', label: level ? `Máy chọn: ${LEVELS[level.level - 1].name}` : 'Máy chọn khi có nội dung' }, ...LEVELS.map((l) => ({ value: String(l.level), label: l.name })),
              ]} />
              {level && <p className="muted small-text">{`${Math.floor(level.share * 100)}% số từ trong bài thuộc ${LEVELS[level.level - 1].name} trở xuống.`}</p>}
            </section>
            <section>
              <h2>Nguồn</h2>
              <PickMenu className="staff-pick" label="Quyền sử dụng" value={draft.rights ?? ''} onChange={(v) => change({ rights: (v || null) as Rights | null })} options={[
                { value: '', label: 'Chưa chọn quyền sử dụng' }, ...Object.entries(RIGHTS).map(([value, { label }]) => ({ value, label })),
              ]} />
              <p className="muted small-text">{draft.rights ? RIGHTS[draft.rights].text : 'Có link không có nghĩa là được phép dùng bài.'}</p>
              <label className="staff-field">Nguồn<input maxLength={300} value={draft.source} onChange={(e) => change({ source: e.target.value })} /></label>
              <label className="staff-field">Link của nguồn (không bắt buộc)<input type="url" inputMode="url" maxLength={1000} placeholder="https://" value={draft.sourceUrl} onChange={(e) => change({ sourceUrl: e.target.value })} /></label>
            </section>
          </fieldset>
          <section>
            <h2>Cần có để gửi duyệt</h2>
            <ul className="staff-needed">
              {(Object.keys(NEEDED) as Needed[]).map((k) => (
                <li key={k} className={missing.includes(k) ? 'muted' : ''}>
                  {missing.includes(k) ? <Circle size={16} /> : <CircleCheck size={16} className="staff-certain" />} <span>{NEEDED[k]}</span> {missing.includes(k) && <small>còn thiếu</small>}
                </li>
              ))}
            </ul>
            {untranslated > 0 && <p className="muted small-text"><CircleHelp size={14} /> <span>{`${untranslated} câu chưa có bản dịch, không bắt buộc.`}</span></p>}
            <p className="muted small-text">Gửi duyệt và đăng bài đang được xây dựng. Hiện bài được lưu làm bản nháp cho đội ngũ xem.</p>
          </section>
        </aside>
      </div>
      {!readOnly && (
        <div className="staff-save">
          <div className="grow">
            {problem && <p className="error" role="alert">{problem}</p>}
            <p className="muted small-text" role="status">{!dirty ? saved ? <><span>Đã lưu lúc</span> <When at={saved.updatedAt} /></> : 'Chưa có gì để lưu.'
              : kept ? 'Chưa lưu lên máy chủ. Phần đã gõ được giữ trên trình duyệt này.' : 'Trình duyệt không giữ được phần đã gõ. Hãy lưu trước khi rời trang.'}</p>
          </div>
          <button className="btn white tall" disabled={busy || !dirty} aria-busy={busy} onClick={() => save()}>Lưu</button>
        </div>
      )}
      {conflict && (
        <ConflictDialog theirs={conflict} onClose={() => setConflict(null)}
          onMine={() => { setConflict(null); void save(conflict.version) }} onTheirs={() => { setConflict(null); giveUp(conflict) }} />
      )}
      {deleting && (
        <ConfirmDialog title="Xóa bài đọc?" item={saved?.title || undefined} action="Xóa bài" danger typed run={remove} onClose={() => setDeleting(false)}>
          <p>Bài và bản dịch bị xóa cho cả đội ngũ và không lấy lại được.</p>
        </ConfirmDialog>
      )}
    </>
  )
}

/** An admin deleted the article while somebody still had changes to it in this browser. */
function Gone({ id, draft }: { id: string; draft: Draft }) {
  const { user } = useAccount()
  const navigate = useNavigate()
  const again = () => {
    const next = newId()
    if (!keepDraft(user!.id, next, { ...draft, version: 0 })) return
    dropDraft(user!.id, id)
    navigate(`/admin/articles/${next}`, { replace: true })
  }
  return (
    <>
      <PageHeader back={{ to: '/admin/articles', label: 'Quay lại danh sách bài' }} title="Bài đã bị xóa" />
      <Nothing icon={FileX} text="Trình duyệt này vẫn giữ phần bạn sửa mà chưa lưu. Bạn có thể tạo bài mới từ đó.">
        <button className="btn white tall" onClick={again}>Tạo bài mới</button>
      </Nothing>
    </>
  )
}

type Loaded = { id: string; article: Article | null; draft: Draft | null } | { id: string; article: 'missing'; draft: Draft | null }

/** Writes one reading passage. The id is made in the browser, so a new article has its address before the server knows it. */
export default function ArticlePage() {
  const { id = '' } = useParams()
  const { user } = useAccount()
  const userId = user!.id
  const location = useLocation()
  const fresh = useRef(false)
  fresh.current = !!location.state?.fresh
  const ask = useAsk()
  const { changes, topics, failure: topicsFailure, load: loadTopics } = useTopics()
  const [loaded, setLoaded] = useState<Loaded | null>(null)
  const [failure, setFailure] = useState<unknown>(null)
  const known = Article.shape.id.safeParse(id).success

  const load = useCallback(async () => {
    if (!known) return
    const draft = readDraft(userId, id)
    if (draft ? !draft.version : fresh.current) return setLoaded({ id, article: null, draft })
    try {
      const article = await ask(getArticle(id))
      setLoaded({ id, article, draft: readDraft(userId, id) })
      setFailure(null)
    } catch (e) {
      if (hasCode(e, 'no_article')) setLoaded({ id, article: 'missing', draft })
      else setFailure(e)
    }
  }, [ask, id, userId, known])
  useEffect(() => { void load() }, [load])

  const now = loaded?.id === id ? loaded : null
  if (!known || (now?.article === 'missing' && !now.draft)) return <ComingSoon title="Không tìm thấy bài đọc" missing />
  if (now?.article === 'missing') return <Gone id={id} draft={now.draft!} />
  const problem = failure ?? topicsFailure
  if (!now || !changes) return problem !== null ? <LoadFailed failure={problem} again={() => Promise.all([load(), loadTopics()])} /> : <i className="skeleton tall" />
  return <Editor key={id} id={id} article={now.article} start={now.draft ?? (now.article ? draftOf(now.article) : NEW)} changes={changes} topics={topics} />
}
