import { useEffect, useMemo, useState } from 'react'
import { Eye, EyeOff, Info, Merge, Pencil, Plus, RotateCcw, Search, SearchX, Split } from 'lucide-react'
import { useParams } from 'react-router-dom'
import {
  ChangeTopic, ChangeWords, shippedWords, topicWords, TopicWord, wordsOfTopic, type Topic, type TopicChanges, type TopicSlug,
} from '@schinese/shared'
import { useAccount } from '../account'
import { ApiFailure } from '../api'
import ConfirmDialog from '../components/ConfirmDialog'
import Nothing from '../components/Nothing'
import PageHeader from '../components/PageHeader'
import PickMenu from '../components/PickMenu'
import Segmented from '../components/Segmented'
import { locale } from '../i18n'
import { showTitle } from '../page-title'
import ComingSoon from '../pages/ComingSoon'
import { useToast } from '../toast'
import { deleteTopicChanges, patchTopic, putWords } from './api'
import LoadFailed from './LoadFailed'
import TopicTile from '../components/TopicTile'
import { useAi } from './use-ai'
import { nameOf, useTopics } from './use-topics'

/** So many words are drawn at first, and so many more each time. */
const PART = 120

type DialogProps = { topic: Topic; save: (request: Promise<TopicChanges>) => Promise<void>; onClose: () => void }

const weightLabel = (weight: number) => (weight === 0.5 ? '½' : weight.toLocaleString(locale))
/** 0 is offered only for a word that is in the list. */
const weightOptions = (...weights: number[]) => [...new Set([0.5, 1, 2, 3, ...weights])].sort((a, b) => a - b)
  .map((w) => ({ value: String(w), label: w ? weightLabel(w) : 'Bỏ' }))

function EditDialog({ topic, save, onClose, ai }: DialogProps & { ai: boolean }) {
  const [nameVi, setNameVi] = useState(topic.nameVi)
  const [nameZh, setNameZh] = useState(topic.nameZh)
  const [emoji, setEmoji] = useState(topic.emoji)
  const [color, setColor] = useState(topic.color)
  const [hint, setHint] = useState(topic.hint)
  const toast = useToast()
  const run = async () => {
    const body = ChangeTopic.safeParse({ nameVi, nameZh, emoji, color, ...(ai && { hint }) })
    if (!body.success) throw new ApiFailure('invalid_input', body.error.issues.map((i) => String(i.path[0])))
    await save(patchTopic(topic.slug, body.data))
    toast({ text: 'Đã lưu chủ đề' })
  }
  return (
    <ConfirmDialog title="Sửa chủ đề" action="Lưu" run={run} onClose={onClose}>
      <label className="staff-field">Tên tiếng Việt
        {/* React's autoFocus is too early for a <dialog>, see PasswordField */}
        <input ref={(el) => el?.setAttribute('autofocus', '')} required maxLength={40} value={nameVi} onChange={(e) => setNameVi(e.target.value)} />
      </label>
      <label className="staff-field">Tên tiếng Trung<input lang="zh-CN" required maxLength={40} value={nameZh} onChange={(e) => setNameZh(e.target.value)} /></label>
      <label className="staff-field">Biểu tượng cảm xúc<input required maxLength={40} value={emoji} onChange={(e) => setEmoji(e.target.value)} /></label>
      <div className="row staff-color">
        <TopicTile emoji={emoji} color={color} />
        <label className="grow staff-field">Màu<input type="range" min={0} max={359} value={color} onChange={(e) => setColor(Number(e.target.value))} /></label>
      </div>
      {ai && (
        <>
          <label className="staff-field">Gợi ý cho AI<textarea rows={3} maxLength={300} value={hint} onChange={(e) => setHint(e.target.value.replace(/\s*[\r\n]+\s*/g, ' '))} /></label>
          <p>Cho AI biết bài nào thuộc chủ đề này. Để trống thì dùng lời có sẵn.</p>
        </>
      )}
    </ConfirmDialog>
  )
}

function HideDialog({ topic, save, onClose }: DialogProps) {
  const toast = useToast()
  const run = async () => {
    await save(patchTopic(topic.slug, { hidden: !topic.hidden }))
    toast({ text: topic.hidden ? 'Đã hiện lại chủ đề:' : 'Đã ẩn chủ đề:', item: nameOf(topic) })
  }
  return (
    <ConfirmDialog title={topic.hidden ? 'Hiện lại chủ đề?' : 'Ẩn chủ đề?'} item={nameOf(topic)} action={topic.hidden ? 'Hiện lại' : 'Ẩn'} run={run} onClose={onClose}>
      <p>{topic.hidden ? 'Chủ đề được gợi ý trở lại, với những từ như trước.' : 'Chủ đề không còn được gợi ý cho bài đọc. Tên và từ được giữ lại, bạn có thể hiện lại bất cứ lúc nào.'}</p>
    </ConfirmDialog>
  )
}

function MergeDialog({ topic, topics, save, onClose }: DialogProps & { topics: Topic[] }) {
  const others = topics.filter((t) => t.slug !== topic.slug && !t.mergedInto && !t.hidden)
  const [into, setInto] = useState<string>(others[0]?.slug)
  const toast = useToast()
  const run = async () => {
    await save(patchTopic(topic.slug, { mergedInto: into as TopicSlug }))
    toast({ text: 'Đã gộp chủ đề:', item: nameOf(topic) })
  }
  return (
    <ConfirmDialog title="Gộp vào chủ đề khác" item={nameOf(topic)} action="Gộp" run={run} onClose={onClose}>
      <p>Từ của chủ đề này sẽ tính điểm cho chủ đề kia, còn chủ đề này không được gợi ý nữa. Bạn có thể tách ra sau.</p>
      <div className="staff-field">
        <span>Gộp vào</span>
        <PickMenu className="staff-pick" label="Gộp vào" value={into} onChange={setInto} options={others.map((t) => ({ value: t.slug, label: <span translate="no">{t.emoji} {nameOf(t)}</span> }))} />
      </div>
    </ConfirmDialog>
  )
}

function SplitDialog({ topic, into, save, onClose }: DialogProps & { into: Topic }) {
  const toast = useToast()
  const run = async () => {
    await save(patchTopic(topic.slug, { mergedInto: null }))
    toast({ text: 'Đã tách chủ đề:', item: nameOf(topic) })
  }
  return (
    <ConfirmDialog title="Tách chủ đề ra?" item={nameOf(topic)} action="Tách ra" run={run} onClose={onClose}>
      <p><span>Từ của chủ đề này không tính điểm cho chủ đề sau nữa:</span> <b translate="no">{nameOf(into)}</b></p>
    </ConfirmDialog>
  )
}

function RestoreDialog({ topic, save, onClose, ai }: DialogProps & { ai: boolean }) {
  const toast = useToast()
  const run = async () => {
    await save(deleteTopicChanges(topic.slug))
    toast({ text: 'Đã khôi phục chủ đề' })
  }
  return (
    <ConfirmDialog title="Khôi phục chủ đề?" item={nameOf(topic)} action="Khôi phục" danger run={run} onClose={onClose}>
      <p>Tên, biểu tượng, màu và danh sách từ trở về như lúc đầu; chủ đề không còn ẩn hoặc gộp. Những từ đã thêm hoặc sửa sẽ mất. Vị trí trong danh sách không đổi.</p>
      {ai && <p>Gợi ý cho AI cũng trở về như lúc đầu.</p>}
    </ConfirmDialog>
  )
}

function AddDialog({ topic, save, onClose }: DialogProps) {
  const [text, setText] = useState('')
  const [weight, setWeight] = useState('1')
  const toast = useToast()
  const all = text.split(/[\s,，、;；]+/).filter(Boolean)
  const wrong = all.filter((w) => !TopicWord.safeParse(w).success)
  const run = async () => {
    const words = [...new Set(all.map((w) => TopicWord.safeParse(w).data ?? w))].map((word) => ({ word, weight: Number(weight) }))
    const body = ChangeWords.safeParse({ words })
    if (!body.success) throw new ApiFailure('invalid_input', ['words'])
    await save(putWords(topic.slug, body.data))
    toast({ text: `Đã lưu ${words.length} từ` })
  }
  return (
    <ConfirmDialog title="Thêm từ" action="Thêm" run={run} onClose={onClose}>
      <label className="staff-field">Các từ, cách nhau bằng dấu cách, dấu phẩy hoặc xuống dòng
        <textarea ref={(el) => el?.setAttribute('autofocus', '')} lang="zh-CN" rows={4} required value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      {wrong.length > 0 && <p className="error"><span>Chưa dùng được:</span> <b translate="no">{wrong.slice(0, 5).join(' ')}{wrong.length > 5 && ' …'}</b></p>}
      <div className="staff-field"><span>Trọng số</span><Segmented label="Trọng số" value={weight} options={weightOptions()} onChange={setWeight} /></div>
      <p>1 là bình thường, ½ dành cho từ mà bài nào cũng có thể nhắc tới, 2 và 3 dành cho từ gần như chỉ gặp ở chủ đề này. Từ đã có sẵn sẽ nhận trọng số mới.</p>
    </ConfirmDialog>
  )
}

function WordDialog({ topic, word, now, others, save, onClose }: DialogProps & { word: string; now: number; others: Topic[] }) {
  const usual = shippedWords(topic.slug).get(word)
  const [weight, setWeight] = useState(String(now))
  const toast = useToast()
  const run = async () => {
    await save(putWords(topic.slug, { words: [{ word, weight: Number(weight) }] }))
    toast({ text: weight === '0' ? 'Đã bỏ từ:' : 'Đã lưu từ:', item: word })
  }
  return (
    <ConfirmDialog title="Sửa trọng số" item={word} action="Lưu" run={run} onClose={onClose}>
      <Segmented label="Trọng số" value={weight} options={weightOptions(0, now, usual ?? 1)} onChange={setWeight} />
      {usual === undefined ? <p>Từ này do quản trị viên thêm.</p> : <p><span>Trọng số có sẵn:</span> <b>{weightLabel(usual)}</b></p>}
      {others.length > 0 && <p><span>Cũng tính điểm cho:</span> <b translate="no">{others.map(nameOf).join(', ')}</b></p>}
    </ConfirmDialog>
  )
}

type Filter = 'all' | 'changed' | 'removed'

function Words({ topic, topics, changes, save }: { topic: Topic; topics: Topic[]; changes: TopicChanges; save: DialogProps['save'] }) {
  const { role } = useAccount()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const [shown, setShown] = useState(PART)
  const [dialog, setDialog] = useState<'add' | { word: string; weight: number } | null>(null)
  const speaksFor = useMemo(() => topicWords(changes), [changes])
  const lists = useMemo(() => {
    const shipped = shippedWords(topic.slug)
    const words = [...wordsOfTopic(topic.slug, changes.words)].map(([word, weight]) => ({ word, weight, changed: weight !== shipped.get(word) }))
    const used = words.filter((w) => w.weight)
    const changed = used.filter((w) => w.changed)
    // What admins did comes first
    return { all: [...changed, ...used.filter((w) => !w.changed)], changed, removed: words.filter((w) => !w.weight) }
  }, [topic.slug, changes.words])

  const wanted = query.trim().toUpperCase()
  const found = lists[filter].filter((w) => w.word.includes(wanted))
  const reset = () => setShown(PART)
  const filters: [Filter, string][] = [['all', 'Đang dùng'], ['changed', 'Đã thêm hoặc sửa'], ['removed', 'Đã bỏ']]
  return (
    <section className="staff-words">
      <div className="head">
        <h2>Từ nhận biết</h2>
        {role === 'admin' && <button className="btn white" onClick={() => setDialog('add')}><Plus size={14} /> Thêm từ</button>}
      </div>
      <p className="muted">Mỗi từ dưới đây cho chủ đề điểm khi xuất hiện trong bài. Con số bên cạnh là trọng số, nếu khác 1.</p>
      <label className="field" lang="zh-CN"><Search size={16} /><input type="search" aria-label="Tìm từ" placeholder="Tìm từ" value={query} onChange={(e) => { setQuery(e.target.value); reset() }} /></label>
      <div className="pills" role="group" aria-label="Lọc từ">
        {filters.map(([value, label]) => (
          <button key={value} aria-pressed={filter === value} onClick={() => { setFilter(value); reset() }}><span>{label}</span> {lists[value].length}</button>
        ))}
      </div>
      {!found.length ? <Nothing icon={SearchX} text="Không có từ nào." /> : (
        <ul className="staff-chips">
          {found.slice(0, shown).map((w) => {
            const inside = <><span lang="zh-CN" translate="no">{w.word}</span>{w.weight !== 1 && w.weight > 0 && <small>{weightLabel(w.weight)}</small>}</>
            return (
              <li key={w.word}>
                {role === 'admin' ? <button className="chip-btn" onClick={() => setDialog(w)}>{inside}</button> : <span className="chip-btn">{inside}</span>}
              </li>
            )
          })}
        </ul>
      )}
      {found.length > shown && <button className="btn outline tall staff-more" onClick={() => setShown(shown + PART * 4)}>Xem thêm</button>}
      {dialog === 'add' ? <AddDialog topic={topic} save={save} onClose={() => setDialog(null)} />
        : dialog && (
          <WordDialog
            topic={topic} word={dialog.word} now={dialog.weight} save={save} onClose={() => setDialog(null)}
            others={topics.filter((t) => t.slug !== topic.slug && t.slug !== topic.mergedInto && speaksFor.get(dialog.word)?.has(t.slug))}
          />
        )}
    </section>
  )
}

/** One topic of the reading passages with its words. */
export default function TopicPage() {
  const { slug } = useParams()
  const { role } = useAccount()
  const { changes, topics, failure, load, save } = useTopics()
  const ai = !!useAi().ai
  const [dialog, setDialog] = useState<'edit' | 'hide' | 'merge' | 'split' | 'restore' | null>(null)
  const topic = topics.find((t) => t.slug === slug)
  const name = topic && nameOf(topic)
  // The name may have been changed, which is known only now
  useEffect(() => showTitle(location.pathname), [name])
  if (!topic) return <ComingSoon title="Không tìm thấy chủ đề" missing />

  const into = topics.find((t) => t.slug === topic.mergedInto)
  const merged = topics.filter((t) => t.mergedInto === topic.slug)
  const change = changes?.topics.find((t) => t.slug === slug)
  const changed = !!change && (change.hidden || !!change.mergedInto || [change.nameVi, change.nameZh, change.emoji, change.color, change.hint].some((x) => x !== null))
    || !!changes?.words.some((w) => w.slug === slug)
  const props = { topic, save, onClose: () => setDialog(null) }
  return (
    <div className="mid">
      <PageHeader back={{ to: '/admin/topics', label: 'Quay lại chủ đề' }} title={<><span aria-hidden="true">{topic.emoji}</span> <span translate="no">{name}</span></>}>
        {changes && role === 'admin' && (
          <>
            <button className="btn outline tall" onClick={() => setDialog('edit')}><Pencil size={14} /> Sửa</button>
            <button className="btn outline tall" onClick={() => setDialog('hide')}>{topic.hidden ? <Eye size={14} /> : <EyeOff size={14} />} <span>{topic.hidden ? 'Hiện lại' : 'Ẩn'}</span></button>
            {into ? <button className="btn outline tall" onClick={() => setDialog('split')}><Split size={14} /> Tách ra</button>
              : !merged.length && <button className="btn outline tall" onClick={() => setDialog('merge')}><Merge size={14} /> Gộp</button>}
            {changed && <button className="btn outline tall" onClick={() => setDialog('restore')}><RotateCcw size={14} /> Khôi phục</button>}
          </>
        )}
      </PageHeader>
      {!changes ? (failure !== null ? <LoadFailed failure={failure} again={load} /> : <i className="skeleton tall" />) : (
        <>
          {topic.hidden && <p className="notice"><EyeOff size={16} /> <span>Chủ đề đang ẩn nên không được gợi ý cho bài đọc.</span></p>}
          {into && <p className="notice"><Merge size={16} /> <span><span>Từ của chủ đề này đang tính điểm cho:</span> <b translate="no">{nameOf(into)}</b></span></p>}
          {merged.length > 0 && <p className="notice"><Info size={16} /> <span><span>Đang nhận từ của các chủ đề gộp vào đây:</span> <b translate="no">{merged.map(nameOf).join(', ')}</b></span></p>}
          <Words key={topic.slug} topic={topic} topics={topics} changes={changes} save={save} />
        </>
      )}
      {dialog === 'edit' ? <EditDialog {...props} ai={ai} />
        : dialog === 'hide' ? <HideDialog {...props} />
        : dialog === 'merge' ? <MergeDialog {...props} topics={topics} />
        : dialog === 'split' && into ? <SplitDialog {...props} into={into} />
        : dialog === 'restore' && <RestoreDialog {...props} ai={ai} />}
    </div>
  )
}
