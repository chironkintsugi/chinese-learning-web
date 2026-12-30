import { useCallback, useDeferredValue, useMemo, useState } from 'react'
import { CircleHelp, CirclePlay, Copy, FileUp, Info, Keyboard, Languages, RotateCcw, Trash2, TriangleAlert } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { canRestore, countHanzi, keepsPlaces, LessonId, LONGEST_ARTICLE, missingInLesson, SaveLesson, stateOf, type LessonCategory, type LessonNeeds, type StaffLesson } from '@schinese/shared'
import { useAccount } from '../account'
import { ApiFailure } from '../api'
import ConfirmDialog from '../components/ConfirmDialog'
import PageHeader from '../components/PageHeader'
import PickMenu from '../components/PickMenu'
import Segmented from '../components/Segmented'
import { youtubeId } from '../custom'
import { locale } from '../i18n'
import { CATEGORIES } from '../lessons'
import { refreshLibrary } from '../library'
import ComingSoon from '../pages/ComingSoon'
import { newId } from '../sync'
import { useToast } from '../toast'
import { deleteLesson, useAsk } from './api'
import { addPinyin, clean, pinyinFits, suggestLevel } from './article-text'
import { ColleagueName } from './Colleague'
import { clash, withHanzi } from './cutting'
import CutTools from './CutTools'
import { draftOfLesson, LESSON_WRITING, NEW_LESSON, shippedDraft, type LessonDraft } from './lesson-drafts'
import { addTranslation, parseLesson, timesFit, toLessonSentence, writeLesson, type LessonLine } from './lesson-text'
import LoadFailed from './LoadFailed'
import PublishPart, { STATES } from './PublishPart'
import { useCutting } from './use-cutting'
import { usePreview } from './use-preview'
import { useLoaded, useWriting } from './use-writing'
import VideoPart from './VideoPart'
import { ConflictDialog, Gone, LevelPart, Lost, NeededPart, Notices, PART, PinyinLeftOut, readText, SaveBar, Sentences, SourcePart } from './Writing'

const NEEDED: Record<LessonNeeds, string> = {
  title: 'Tiêu đề', text: 'Nội dung', times: 'Thời gian của từng câu', category: 'Danh mục', level: 'Cấp độ', source: 'Nguồn', rights: 'Quyền sử dụng',
}
const UNREADABLE = 'Không đọc được file này. Hãy chọn file .srt, .vtt hoặc .txt.'

/** The subtitles in one field. */
function TextView({ draft, readOnly, change, known }: { draft: LessonDraft; readOnly: boolean; change: (some: Partial<LessonDraft>) => void; known: Map<string, string> }) {
  const { lost, whole, pinyin } = useMemo(() => (draft.text === null ? { lost: [], whole: 0, pinyin: 0 } : parseLesson(draft.text)), [draft.text])
  return (
    <>
      <div lang="zh-CN" translate="no">
        <textarea
          className="staff-text" aria-label="Phụ đề" spellCheck={false} readOnly={readOnly} value={draft.text ?? writeLesson(draft.lines)}
          onChange={(e) => change({ text: e.target.value, lines: parseLesson(e.target.value, known).lines })}
        />
      </div>
      <Lost lost={lost} />
      {whole > 0 && <p className="notice"><Info size={16} /> <span>{`Có ${whole} đoạn được giữ nguyên, vì số câu tiếng Trung và tiếng Việt khác nhau. Muốn tách, hãy đặt mỗi câu một dòng, bản dịch ngay dưới.`}</span></p>}
      {pinyin > 0 && <PinyinLeftOut />}
      {!readOnly && (
        <>
          <p className="muted small-text">Dán phụ đề SRT, VTT hoặc bản chép lời của YouTube; mỗi phụ đề là một câu. Dòng tiếng Việt ngay dưới câu tiếng Trung là bản dịch. Không có thời gian cũng được nếu bài không có video.</p>
          <details className="staff-help">
            <summary><CircleHelp size={14} /> Lấy phụ đề ở đâu?</summary>
            <p>YouTube chỉ cho chủ video tải phụ đề, nên trang này không tự lấy được. Nếu là video của bạn, tải file .srt trong YouTube Studio, mục Phụ đề. Nếu được chủ video cho phép, xin họ file đó, hoặc mở video, chọn Hiện bản chép lời rồi chép sang đây.</p>
          </details>
        </>
      )}
    </>
  )
}

const KEYS: [string, string][] = [
  ['Alt+L', 'Nghe câu đang chọn'], ['Alt+K', 'Dừng, hoặc phát tiếp'], ['Alt+↑ Alt+↓', 'Sang câu trên, câu dưới'],
  ['Alt+[ Alt+]', 'Câu bắt đầu, kết thúc ở chỗ video đang dừng hoặc đang phát'],
  ['Alt+, Alt+.', 'Bắt đầu sớm hơn, muộn hơn 0,1 giây; thêm Shift để đổi lúc kết thúc'],
  ['Alt+J', 'Nối với câu sau'], ['Enter', 'Tách câu tại con trỏ trong ô chữ Hán'], ['Backspace', 'Bỏ câu, khi ô chữ Hán đã trống'],
  ['Ctrl+Z Ctrl+Y', 'Hoàn tác, làm lại'],
]
const Hint = () => (
  <>
    <p>Sửa chữ Hán, thời gian, phiên âm và bản dịch ở đây. Xóa hết phiên âm của một câu thì máy điền lại.</p>
    <details className="staff-help">
      <summary><Keyboard size={14} /> Phím tắt</summary>
      <dl>{KEYS.map(([keys, what]) => <div key={keys}><dt translate="no">{keys.split(' ').map((k) => <kbd key={k} translate="no">{k}</kbd>)}</dt><dd>{what}</dd></div>)}</dl>
    </details>
  </>
)

/** Start and end of one sentence. */
function Times({ line, i, readOnly, clashes, change }: { line: LessonLine; i: number; readOnly: boolean; clashes: ReturnType<typeof clash>; change: (line: LessonLine, field: string) => void }) {
  const wrong = !timesFit(line)
  return (
    <>
      <div className="row staff-times">
        {(['start', 'end'] as const).map((k) => (
          <label key={k}><span aria-hidden="true">{k === 'start' ? 'Từ' : 'Đến'}</span>
            <input data-field={k} aria-label={k === 'start' ? `Bắt đầu câu ${i + 1}` : `Kết thúc câu ${i + 1}`} aria-invalid={wrong} placeholder="0:00" maxLength={12} readOnly={readOnly} value={line[k]}
              onChange={(e) => change({ ...line, [k]: e.target.value }, k)} />
          </label>
        ))}
      </div>
      {wrong && <p className="error">Ghi cả hai thời gian, ví dụ 0:03.5 và 0:05; lúc kết thúc phải sau lúc bắt đầu.</p>}
      {clashes === 'order' && <p className="error">Câu này bắt đầu trước câu ở trên.</p>}
      {typeof clashes === 'number' && <p className="staff-clash"><TriangleAlert size={14} /> <span>{`Trùng ${clashes.toLocaleString(locale, { maximumFractionDigits: 2, minimumFractionDigits: 1 })} giây với câu ở trên.`}</span></p>}
    </>
  )
}

function Editor({ id, start, lesson }: { id: string; start: LessonDraft; lesson: StaffLesson | null }) {
  const { user, role } = useAccount()
  const navigate = useNavigate()
  const ask = useAsk()
  const toast = useToast()
  const { draft, setDraft, change, saved, setSaved, readOnly, waiting, name, known, setProblem, conflict, setConflict, giveUp, undo, leave, restored, ...writing } = useWriting(LESSON_WRITING, id, lesson, start)
  const { text, lines, video, category } = draft
  const [view, setView] = useState<'text' | 'sentences'>(readOnly ? 'sentences' : 'text')
  const [shown, setShown] = useState(PART)
  const [fileProblem, setFileProblem] = useState('')
  const [deleting, setDeleting] = useState(false)

  const later = useDeferredValue(lines)
  const hanzi = useMemo(() => later.reduce((n, l) => n + countHanzi(l.hanzi), 0), [later])
  /** Times and translations say nothing about the level. */
  const said = useMemo(() => later.map((l) => l.hanzi).join('\n'), [later])
  const level = useMemo(() => suggestLevel(said.split('\n').map((hanzi) => ({ hanzi }))), [said])
  const videoId = youtubeId(video.trim()) ?? ''
  const preview = usePreview(lines)
  const shipped = shippedDraft(id)
  const shippedHanzi = useMemo(() => shipped?.lines.map((l) => l.hanzi) ?? [], [shipped])
  /** Learners have scores for these sentences, so none may be added, removed or moved any more. */
  const fixed = saved?.publishedHanzi ?? (shippedHanzi.length ? shippedHanzi : null)
  const deletable = role === 'admin' && !!saved && canRestore(saved, shippedHanzi)
  const cut = useCutting({
    lines, text, preview, fixed: !!fixed, active: !readOnly && view === 'sentences', shown, onShow: (i) => setShown(i + PART),
    apply: useCallback((next) => {
      setProblem('')
      setDraft((d) => ({ ...d, ...next }))
    }, [setProblem, setDraft]),
  })
  const missing = missingInLesson({
    title: name, youtubeId: videoId, category, level: draft.level ?? level?.level ?? null, source: draft.source, rights: draft.rights,
    sentences: lines.map((l) => (timesFit(l) ? toLessonSentence(l) : {})),
  })

  const misplaced = useMemo(() => !!fixed && !keepsPlaces(fixed, later.map((l) => l.hanzi)), [fixed, later])

  const build = async (version: number) => {
    if (fixed && !keepsPlaces(fixed, lines.map((l) => l.hanzi))) return `Bài đã xuất bản có ${fixed.length} câu; không thêm, bớt hay đổi thứ tự câu được. Muốn vậy, hãy tạo bản sao.`
    const count = lines.reduce((n, l) => n + countHanzi(l.hanzi), 0)
    if (count > LONGEST_ARTICLE) return `Bài có ${count.toLocaleString(locale)} chữ Hán, tối đa ${LONGEST_ARTICLE.toLocaleString(locale)}.`
    if (video.trim() && !videoId) return 'Link YouTube chưa đúng. Ví dụ: https://youtu.be/xxxxxxxxxxx'
    const whole = await addPinyin(lines).catch(() => null) as LessonLine[] | null
    if (!whole) return 'Không tạo được phiên âm. Kiểm tra mạng rồi thử lại.'
    const wrong = whole.findIndex((l) => !countHanzi(l.hanzi) || !pinyinFits(l) || !timesFit(l))
    if (wrong >= 0) {
      setView('sentences')
      setShown((n) => Math.max(n, wrong + 1))
      if (!countHanzi(whole[wrong].hanzi)) return `Câu ${wrong + 1} chưa có chữ Hán.`
      return timesFit(whole[wrong]) ? `Phiên âm câu ${wrong + 1} chưa khớp với chữ Hán.` : `Thời gian câu ${wrong + 1} chưa đúng.`
    }
    const body = SaveLesson.safeParse({
      version, title: name, cover: clean(draft.cover), emoji: draft.emoji.trim(), category, youtubeId: videoId, sentences: whole.map(toLessonSentence),
      level: draft.level ?? suggestLevel(whole)?.level ?? null, levelBy: draft.level ? 'person' : 'rules', source: clean(draft.source), sourceUrl: clean(draft.sourceUrl), rights: draft.rights,
    })
    if (!body.success) throw new ApiFailure('invalid_input', body.error.issues.map((i) => String(i.path[0])))
    return body.data
  }
  const save = (version?: number) => writing.save(build, version)

  /** The text of the chosen file; without one, or when it cannot be used, nothing. */
  const read = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = '' // the same file can be chosen again
    if (!file) return
    setFileProblem('')
    const content = await readText(file, UNREADABLE)
    if ('problem' in content) return setFileProblem(content.problem)
    return { name: file.name, text: content.text.replace(/^\uFEFF/, '').trim() }
  }
  const openSubtitles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = await read(e)
    if (!file) return
    if (!countHanzi(file.text)) return setFileProblem('File này không có chữ Hán nào.')
    cut.remember()
    change({ text: file.text, lines: parseLesson(file.text, known).lines })
    setView('text')
    toast({ text: 'Đã mở file', item: file.name, undo: lines.length || text ? undo() : undefined })
  }
  const openTranslation = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = await read(e)
    if (!file) return
    const { lines: next, lost, placed } = addTranslation(lines, file.text)
    if (!placed) return setFileProblem(`Bản dịch không khớp: file có ${lost.length} dòng tiếng Việt, bài có ${lines.length} câu. Hãy dùng file có thời gian, hoặc mỗi câu đúng một dòng.`)
    cut.remember()
    change({ text: null, lines: next })
    setView('sentences')
    if (lost.length) setFileProblem(`Có ${lost.length} dòng dịch không trùng thời gian với câu nào: ${lost.slice(0, 3).join(' / ')}`)
    toast({ text: `Đã ghép bản dịch cho ${placed} câu`, undo: undo() })
  }

  /** A new lesson with the same content, for changes that this one can no longer take. */
  const copy = () => {
    const next = newId()
    if (!LESSON_WRITING.drafts.keep(user!.id, next, { ...draft, version: 0 })) return setProblem('Trình duyệt không giữ được bản sao.')
    navigate(`${LESSON_WRITING.path}/${next}`)
    toast({ text: 'Đã tạo bản sao, chưa lưu' })
  }

  const remove = async () => {
    await ask(deleteLesson(id))
    if (shipped) void refreshLibrary()
    leave(shipped ? 'Đã khôi phục bài có sẵn' : undefined)
  }

  return (
    <>
      <PageHeader back={{ to: LESSON_WRITING.path, label: 'Quay lại danh sách bài nghe' }} title={name ? <span translate="no">{name}</span> : saved ? 'Bài chưa có tiêu đề' : 'Bài nghe mới'}
        sub={saved ? <><span>Người viết:</span> <ColleagueName who={saved.author} /><i>·</i><span>{STATES[stateOf(saved)]}</span></> : shipped ? 'Bài có sẵn trong app, chưa ai sửa' : 'Bản nháp'}>
        {lines.length > 0 && <Link className="btn outline tall" to={`${LESSON_WRITING.path}/${id}/try`}><CirclePlay size={14} /> Luyện thử</Link>}
        {fixed && <button className="btn outline tall" onClick={copy}><Copy size={14} /> Tạo bản sao</button>}
        {deletable && <button className="btn outline tall danger" onClick={() => setDeleting(true)}>{shipped ? <><RotateCcw size={14} /> Khôi phục</> : <><Trash2 size={14} /> Xóa bài</>}</button>}
      </PageHeader>
      <Notices readOnly={readOnly} waiting={waiting} shipped={!saved} onDrop={restored ? () => { cut.forget(); giveUp(saved) } : null} />
      <div className="staff-write">
        <div className="staff-main" onKeyDown={cut.onKeyDown}>
          <fieldset disabled={readOnly}>
            <label className="staff-field">Tiêu đề<input maxLength={200} value={draft.title} onChange={(e) => change({ title: e.target.value })} /></label>
          </fieldset>
          <VideoPart lesson={id} link={video} readOnly={readOnly} onChange={(video) => change({ video })} onPlayer={preview.setVideo} tools={view === 'sentences' && lines.length > 0 && (
            <CutTools cut={cut} preview={preview} count={lines.length} readOnly={readOnly} fixed={!!fixed} hasVideo={preview.ready} />
          )} />
          <div className="row staff-bar">
            <Segmented label="Cách xem bài" value={view} onChange={setView} options={[{ value: 'text', label: 'Văn bản' }, { value: 'sentences', label: 'Từng câu' }]} />
            {!readOnly && (
              <>
                <label className="btn outline tall file-pick"><FileUp size={14} /> <span>Mở phụ đề .srt, .vtt</span>
                  <input type="file" accept=".srt,.vtt,.txt" className="sr-only" onChange={openSubtitles} />
                </label>
                {lines.length > 0 && (
                  <label className="btn outline tall file-pick"><Languages size={14} /> <span>Thêm file bản dịch</span>
                    <input type="file" accept=".srt,.vtt,.txt" className="sr-only" onChange={openTranslation} />
                  </label>
                )}
              </>
            )}
            <small className={hanzi > LONGEST_ARTICLE ? 'error' : ''}>{`${hanzi.toLocaleString(locale)} / ${LONGEST_ARTICLE.toLocaleString(locale)} chữ Hán, ${lines.length.toLocaleString(locale)} câu`}</small>
          </div>
          {fileProblem && <p className="error" role="alert">{fileProblem}</p>}
          {misplaced && <p className="error" role="alert">{`Bài đã xuất bản có ${fixed!.length} câu; không thêm, bớt hay đổi thứ tự câu được. Muốn vậy, hãy tạo bản sao.`}</p>}
          {view === 'text' ? <TextView draft={draft} readOnly={readOnly} change={(some) => { cut.remember('text'); change(some) }} known={known} /> : (
            <Sentences<LessonLine> lines={lines} readOnly={readOnly} shown={shown} onMore={() => setShown(shown + PART * 4)}
              hint={<Hint />} list={cut.list} chosen={cut.at} onChoose={cut.choose} change={cut.edit}
              characters={(line, i) => (
                <>
                  <div lang="zh-CN" translate="no">
                    <textarea data-field="hanzi" aria-label={`Chữ Hán câu ${i + 1}`} rows={1} spellCheck={false} readOnly={readOnly} value={line.hanzi}
                      onChange={(e) => cut.edit(i, withHanzi(line, e.target.value.replace(/\s*[\r\n]+\s*/g, '')), 'hanzi')} />
                  </div>
                  {!readOnly && !line.hanzi.trim() && (
                    <p className="error"><span>Câu này trống.</span> {!fixed && <button type="button" className="link" onClick={() => cut.remove(i)}>Bỏ câu</button>}</p>
                  )}
                </>
              )}
              extra={(line, i) => (videoId || line.start || line.end) && <Times line={line} i={i} readOnly={readOnly} clashes={clash(lines, i)} change={(line, field) => cut.edit(i, line, field)} />}
            />
          )}
        </div>
        <aside aria-label="Thông tin bài">
          <fieldset disabled={readOnly}>
            <section>
              <h2>Danh mục</h2>
              <PickMenu className="staff-pick" label="Danh mục" value={category ?? ''} onChange={(v) => change({ category: (v || null) as LessonCategory | null })} options={[
                { value: '', label: 'Chưa chọn danh mục' }, ...CATEGORIES.map((c) => ({ value: c.slug, label: c.title })),
              ]} />
            </section>
            {!videoId && (
              <section>
                <h2>Ảnh bìa</h2>
                <div className="staff-cover">
                  <label className="staff-field">Biểu tượng<input maxLength={40} placeholder="🎧" value={draft.emoji} onChange={(e) => change({ emoji: e.target.value })} /></label>
                  <label className="staff-field">Chữ Hán trên bìa<input lang="zh-CN" maxLength={12} value={draft.cover} onChange={(e) => change({ cover: e.target.value })} /></label>
                </div>
                <p className="muted small-text">Bài có video thì dùng ảnh của video.</p>
              </section>
            )}
            <LevelPart chosen={draft.level} suggested={level} onChange={(level) => change({ level })} />
            <SourcePart source={draft.source} sourceUrl={draft.sourceUrl} rights={draft.rights} change={change} />
          </fieldset>
          <NeededPart names={NEEDED} missing={missing} untranslated={lines.filter((l) => !l.vi.trim()).length} />
          <PublishPart lesson={saved} shipped={shipped && (shippedHanzi.length ? 'ready' : 'soon')} dirty={writing.dirty} whole={!missing.length} mine={!saved || saved.author?.id === user!.id} onSaved={setSaved} />
        </aside>
      </div>
      {!readOnly && <SaveBar saved={saved} dirty={writing.dirty} kept={writing.kept} busy={writing.busy} problem={writing.problem} onSave={() => save()} />}
      {conflict && (
        <ConflictDialog theirs={conflict} text={writeLesson(draftOfLesson(conflict).lines)} onClose={() => setConflict(null)}
          onMine={() => { setConflict(null); void save(conflict.version) }} onTheirs={() => { setConflict(null); cut.forget(); giveUp(conflict) }} />
      )}
      {deleting && shipped && (
        <ConfirmDialog title="Khôi phục bài có sẵn?" item={saved?.title || undefined} action="Khôi phục" danger run={remove} onClose={() => setDeleting(false)}>
          <p>{shippedHanzi.length ? 'Bài trở về đúng như app có sẵn, với mọi người học. Phần đội ngũ đã sửa bị xóa và không lấy lại được; điểm của người học vẫn giữ nguyên.' : 'Bài trở về "Sắp có". Phần đội ngũ đã soạn bị xóa và không lấy lại được.'}</p>
        </ConfirmDialog>
      )}
      {deleting && !shipped && (
        <ConfirmDialog title="Xóa bài nghe?" item={saved?.title || undefined} action="Xóa bài" danger typed run={remove} onClose={() => setDeleting(false)}>
          <p>Bài và bản dịch bị xóa cho cả đội ngũ và không lấy lại được.</p>
        </ConfirmDialog>
      )}
    </>
  )
}

/** Writes one lesson for dictation and shadowing. As with articles, its id is made in the browser. */
export default function LessonEditor() {
  const { id = '' } = useParams()
  const valid = LessonId.safeParse(id).success
  const { now, failure, load } = useLoaded(LESSON_WRITING, id, valid)
  if (!valid || (now?.saved === 'missing' && !now.draft)) return <ComingSoon title="Không tìm thấy bài nghe" missing />
  if (now?.saved === 'missing') return <Gone kind={LESSON_WRITING} id={id} draft={now.draft!} back="Quay lại danh sách bài nghe" />
  if (!now) return failure !== null ? <LoadFailed failure={failure} again={load} /> : <i className="skeleton tall" />
  return <Editor key={id} id={id} lesson={now.saved} start={now.draft ?? (now.saved ? draftOfLesson(now.saved) : shippedDraft(id) ?? NEW_LESSON)} />
}
