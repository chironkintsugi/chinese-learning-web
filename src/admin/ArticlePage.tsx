import { useCallback, useDeferredValue, useMemo, useState } from 'react'
import { CircleCheck, FileUp, Info, MessageSquareWarning, Trash2 } from 'lucide-react'
import { useParams } from 'react-router-dom'
import {
  Article, countHanzi, LONGEST_ARTICLE, missingIn, SaveArticle, sortArticle, standingAt, topicsByRules, visibilityOf,
  type ArticleTopics, type Needed, type Topic, type TopicChanges, type TopicSlug, type TopicSuggestions,
} from '@schinese/shared'
import { useAccount } from '../account'
import { ApiFailure } from '../api'
import ConfirmDialog from '../components/ConfirmDialog'
import PageHeader from '../components/PageHeader'
import PickMenu from '../components/PickMenu'
import Segmented from '../components/Segmented'
import { locale } from '../i18n'
import ComingSoon from '../pages/ComingSoon'
import { useToast } from '../toast'
import { deleteArticle, useAsk } from './api'
import { ARTICLES, draftOf, draftOfApproved, NEW, type Draft } from './article-drafts'
import ArticlePublish, { ArticleMarks } from './ArticlePublish'
import { addPinyin, clean, parseArticle, pinyinFits, readArticle, suggestLevel, toSentence, writeArticle } from './article-text'
import { ColleagueName } from './Colleague'
import LoadFailed from './LoadFailed'
import { nameOf, useTopics } from './use-topics'
import { useLoaded, useWriting } from './use-writing'
import { ConflictDialog, Gone, LevelPart, Lost, NeededPart, Notices, PART, PinyinLeftOut, readText, SaveBar, Sentences, SourcePart } from './Writing'

/** Of each suggested topic so many words are named. */
const WORDS = 6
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
      <Lost lost={lost} />
      {whole > 0 && <p className="notice"><Info size={16} /> <span>{`Có ${whole} đoạn được giữ nguyên, vì số câu tiếng Trung và tiếng Việt khác nhau. Muốn tách, hãy đặt mỗi câu một dòng, bản dịch ngay dưới.`}</span></p>}
      {pinyin > 0 && <PinyinLeftOut />}
      {!readOnly && <p className="muted small-text">Dán bài vào đây. Dòng tiếng Việt ngay dưới dòng tiếng Trung là bản dịch của nó; dòng trống bắt đầu đoạn mới. Câu và phiên âm được tách tự động.</p>}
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

type EditorProps = { id: string; start: Draft; article: Article | null; changes: TopicChanges; topics: Topic[] }

function Editor({ id, start, article, changes, topics }: EditorProps) {
  const { user, role } = useAccount()
  const ask = useAsk()
  const toast = useToast()
  const { draft, setDraft, change, saved, setSaved, readOnly, waiting, name, known, setProblem, conflict, setConflict, giveUp, undo, leave, restored, ...writing } = useWriting(ARTICLES, id, article, start)
  const { text, title, lines } = draft
  const [view, setView] = useState<'text' | 'sentences'>(readOnly ? 'sentences' : 'text')
  const [shown, setShown] = useState(PART)
  const [fileProblem, setFileProblem] = useState('')
  const [deleting, setDeleting] = useState(false)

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

  const build = async (version: number) => {
    const count = lines.reduce((n, l) => n + countHanzi(l.hanzi), 0)
    if (count > LONGEST_ARTICLE) return `Bài có ${count.toLocaleString(locale)} chữ Hán, tối đa ${LONGEST_ARTICLE.toLocaleString(locale)}.`
    const whole = await addPinyin(lines).catch(() => null)
    if (!whole) return 'Không tạo được phiên âm. Kiểm tra mạng rồi thử lại.'
    const wrong = whole.findIndex((l) => !pinyinFits(l))
    if (wrong >= 0) {
      setView('sentences')
      setShown((n) => Math.max(n, wrong + 1))
      return `Phiên âm câu ${wrong + 1} chưa khớp với chữ Hán.`
    }
    const body = SaveArticle.safeParse({
      version, title: name, sentences: whole.map(toSentence), topics: draft.topics, level: draft.level ?? suggestLevel(whole)?.level ?? null, levelBy: draft.level ? 'person' : 'rules',
      source: clean(draft.source), sourceUrl: clean(draft.sourceUrl), rights: draft.rights,
    })
    if (!body.success) throw new ApiFailure('invalid_input', body.error.issues.map((i) => String(i.path[0])))
    return body.data
  }
  const save = (version?: number) => writing.save(build, version)

  const open = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = '' // the same file can be chosen again
    if (!file) return
    setFileProblem('')
    const content = await readText(file, 'Không đọc được file này. Hãy chọn file .txt hoặc .md.')
    if ('problem' in content) return setFileProblem(content.problem)
    const read = readArticle(file.name, content.text)
    if (!countHanzi(read.text)) return setFileProblem('File này không có chữ Hán nào.')
    change({ text: read.text, lines: parseArticle(read.text, known).lines, ...(!name && { title: read.title }) })
    setView('text')
    toast({ text: 'Đã mở file', item: file.name, undo: lines.length || text ? undo() : undefined })
  }

  const remove = async () => {
    await ask(deleteArticle(id))
    leave()
  }

  return (
    <>
      <PageHeader back={{ to: '/admin/articles', label: 'Quay lại danh sách bài' }} title={name ? <span lang="zh-CN" translate="no">{name}</span> : saved ? 'Bài chưa có tiêu đề' : 'Bài mới'}
        sub={saved ? <><span>Người viết:</span> <ColleagueName who={saved.author} /><ArticleMarks article={saved} /></> : 'Bản nháp'}>
        {/* What learners read is archived first, as a decision of its own */}
        {saved && role === 'admin' && visibilityOf(standingAt(saved)) !== 'published' && <button className="btn outline tall danger" onClick={() => setDeleting(true)}><Trash2 size={14} /> Xóa bài</button>}
      </PageHeader>
      <Notices readOnly={readOnly} waiting={waiting} onDrop={restored && saved ? () => giveUp(saved) : null} />
      {saved?.state === 'returned' && saved.note && (
        <div className="notice staff-note"><MessageSquareWarning size={16} /> <div><b>Bài bị trả lại để sửa</b><p translate="no">{saved.note}</p></div></div>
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
          {view === 'text' ? <TextView draft={draft} readOnly={readOnly} change={change} known={known} /> : (
            <Sentences lines={lines} readOnly={readOnly} shown={shown} onMore={() => setShown(shown + PART * 4)}
              hint="Sửa phiên âm và bản dịch ở đây; chữ Hán sửa ở phần Văn bản. Xóa hết phiên âm của một câu thì máy điền lại."
              change={(i, line) => { setProblem(''); setDraft((d) => ({ ...d, text: null, lines: d.lines.map((l, k) => (k === i ? line : l)) })) }} />
          )}
        </div>
        <aside aria-label="Thông tin bài">
          <fieldset disabled={readOnly}>
            <TopicPart topics={topics} now={topicsNow} chosen={draft.topics} evidence={evidence} change={change} />
            <LevelPart chosen={draft.level} suggested={level} onChange={(level) => change({ level })} />
            <SourcePart source={draft.source} sourceUrl={draft.sourceUrl} rights={draft.rights} change={change} />
          </fieldset>
          <NeededPart names={NEEDED} missing={missing} untranslated={lines.filter((l) => !l.vi.trim()).length} />
          <ArticlePublish article={saved} dirty={writing.dirty} whole={!missing.length} mine={!saved || saved.author?.id === user!.id} onSaved={setSaved}
            onUse={readOnly ? null : (approved) => {
              change(draftOfApproved(approved))
              toast({ text: 'Đã đưa bản đã duyệt vào bài đang soạn', undo: undo() })
            }} />
        </aside>
      </div>
      {!readOnly && <SaveBar saved={saved} dirty={writing.dirty} kept={writing.kept} busy={writing.busy} problem={writing.problem} onSave={() => save()} />}
      {conflict && (
        <ConflictDialog theirs={conflict} text={writeArticle(draftOf(conflict).lines)} onClose={() => setConflict(null)}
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

/** Writes one reading passage. The id is made in the browser, so a new article has its address before the server knows it. */
export default function ArticlePage() {
  const { id = '' } = useParams()
  const { changes, topics, failure: topicsFailure, load: loadTopics } = useTopics()
  const known = Article.shape.id.safeParse(id).success
  const { now, failure, load } = useLoaded(ARTICLES, id, known)
  const again = useCallback(() => Promise.all([load(), loadTopics()]), [load, loadTopics])

  if (!known || (now?.saved === 'missing' && !now.draft)) return <ComingSoon title="Không tìm thấy bài đọc" missing />
  if (now?.saved === 'missing') return <Gone kind={ARTICLES} id={id} draft={now.draft!} back="Quay lại danh sách bài" />
  const problem = failure ?? topicsFailure
  if (!now || !changes) return problem !== null ? <LoadFailed failure={problem} again={again} /> : <i className="skeleton tall" />
  return <Editor key={id} id={id} article={now.saved} start={now.draft ?? (now.saved ? draftOf(now.saved) : NEW)} changes={changes} topics={topics} />
}
