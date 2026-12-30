import { useDeferredValue, useMemo, useState } from 'react'
import { CircleCheck, CircleHelp, Hammer, SlidersHorizontal } from 'lucide-react'
import { classify, Classifier, CLASSIFIER, topicWords, type Topic, type TopicChanges } from '@schinese/shared'
import { useAccount } from '../account'
import { explainFailure } from '../api'
import PageHeader from '../components/PageHeader'
import { locale } from '../i18n'
import { useToast } from '../toast'
import { putClassifier } from './api'
import LoadFailed from './LoadFailed'
import TopicTile from './TopicTile'
import { nameOf, useTopics } from './use-topics'

/** Chinese characters of an article, see docs/specs/admin.md. */
const LONGEST = 10_000
/** Of each topic so many words are named. */
const WORDS = 12

type Key = keyof Classifier
type Field = { key: Key; label: string; text: string; step: number }
const GROUPS: { title: string; fields: Field[] }[] = [
  {
    title: 'Cách tính điểm',
    fields: [
      { key: 'title', label: 'Từ trong tiêu đề', text: 'Tính như bao nhiêu lần xuất hiện trong bài.', step: 0.5 },
      { key: 'repeat', label: 'Từ lặp lại', text: 'Mỗi lần lặp thêm chừng này phần điểm của lần trước; 0 là không thêm.', step: 0.1 },
      { key: 'shared', label: 'Từ thuộc nhiều chủ đề', text: 'Thuộc hai chủ đề thì mỗi bên chỉ còn chừng này phần điểm, càng nhiều chủ đề càng ít.', step: 0.1 },
      { key: 'balance', label: 'Kìm chủ đề bài nào cũng nhắc tới', text: 'Ví dụ gia đình hoặc cảm xúc; 0 là không kìm.', step: 0.1 },
    ],
  },
  {
    title: 'Khi nào là chắc chắn',
    fields: [
      { key: 'minWords', label: 'Số từ khác nhau', text: 'Chủ đề đầu tiên cần ít nhất chừng này từ khác nhau.', step: 1 },
      { key: 'lead', label: 'Khoảng cách với chủ đề thứ hai', text: 'Điểm phải gấp ít nhất chừng này lần.', step: 0.1 },
    ],
  },
]
const KEYS = Object.keys(CLASSIFIER) as Key[]
const show = (n: number, digits = 1) => n.toLocaleString(locale, { maximumFractionDigits: digits })
/** Rounded down, so that it never looks like enough when it is not. */
const floor = (n: number) => Math.floor(n * 100) / 100

/** Sorts a text in this browser with the numbers as they are typed. */
function TryBox({ changes, topics, numbers }: { changes: TopicChanges; topics: Topic[]; numbers: Classifier }) {
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const input = useDeferredValue(useMemo(() => ({ title, text }), [title, text]))
  const words = useMemo(() => topicWords(changes), [changes])
  const length = (input.text.match(/\p{Script=Han}/gu) ?? []).length
  const result = useMemo(() => (length > LONGEST ? null : classify(input, words, numbers)), [input, length, words, numbers])
  const [first, second] = result?.suggestions ?? []
  return (
    <section className="staff-try">
      <div className="head"><h2>Thử một bài</h2></div>
      <p className="muted">Việc xếp chủ đề chạy ngay trong trình duyệt: bài thử không được gửi đi hay lưu lại.</p>
      <label className="staff-field">Tiêu đề (không bắt buộc)<input lang="zh-CN" maxLength={200} value={title} onChange={(e) => setTitle(e.target.value)} /></label>
      <label className="staff-field">Bài tiếng Trung<textarea lang="zh-CN" rows={7} value={text} onChange={(e) => setText(e.target.value)} /></label>
      <div role="status" className="staff-verdict">
        {!result ? <p className="error">{`Bài có ${show(length)} chữ Hán, tối đa ${show(LONGEST)}.`}</p>
          : !input.title.trim() && !input.text.trim() ? <p className="muted">Dán một bài vào để xem kết quả.</p>
          : !first ? <p><CircleHelp size={16} /> <span>Không có từ nào quen thuộc nên không gợi ý được chủ đề.</span></p>
          : result.certain ? <p><CircleCheck size={16} className="staff-certain" /> <span><b>Chắc chắn:</b> <b translate="no">{nameOf(topics.find((t) => t.slug === first.slug)!)}</b></span></p>
          : (
            <>
              <p><CircleHelp size={16} /> <b>Chưa chắc, cần người chọn chủ đề</b></p>
              {first.words.length < numbers.minWords && <p className="muted">{`Chủ đề đầu tiên mới có ${first.words.length} từ khác nhau, cần ít nhất ${numbers.minWords}.`}</p>}
              {second && first.points < numbers.lead * second.points && <p className="muted">{`Điểm chỉ gấp ${show(floor(first.points / second.points), 2)} lần chủ đề thứ hai, cần ít nhất ${show(numbers.lead, 2)} lần.`}</p>}
            </>
          )}
      </div>
      {!!first && (
        <ol className="staff-list" aria-label="Chủ đề được gợi ý">
          {result!.suggestions.map((s) => {
            const topic = topics.find((t) => t.slug === s.slug)!
            return (
              <li key={s.slug}>
                <TopicTile {...topic} />
                <b className="grow" translate="no">{nameOf(topic)}</b>
                <b>{`${show(s.points)} điểm`}</b>
                <p className="staff-evidence">
                  {s.words.slice(0, WORDS).map((w) => <span key={w.word} className="chip" translate="no"><span lang="zh-CN">{w.word}</span> {show(w.points)}</span>)}
                  {s.words.length > WORDS && <small>{`và ${s.words.length - WORDS} từ khác`}</small>}
                </p>
              </li>
            )
          })}
        </ol>
      )}
    </section>
  )
}

/** The numbers behind the sorting into topics, with a box to try them. */
export default function ClassifierPage() {
  const { role } = useAccount()
  const { changes, topics, failure, load, save } = useTopics()
  /** Only fields that were typed into. */
  const [draft, setDraft] = useState<Partial<Record<Key, string>>>({})
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState<unknown>(null)
  const toast = useToast()

  const saved = useMemo(() => ({ ...CLASSIFIER, ...changes?.classifier }), [changes])
  const valid = (key: Key) => draft[key] === undefined || (!!draft[key].trim() && Classifier.shape[key].safeParse(Number(draft[key])).success)
  // What cannot be used yet, such as an empty field, leaves the saved number in force
  const numbers = useMemo(() => {
    const typed = KEYS.map((k) => [k, draft[k]?.trim() ? Classifier.shape[k].safeParse(Number(draft[k])).data ?? saved[k] : saved[k]])
    return Object.fromEntries(typed) as Classifier
  }, [draft, saved])
  const ready = KEYS.every(valid)
  const dirty = !ready || KEYS.some((k) => numbers[k] !== saved[k])
  const usual = ready && KEYS.every((k) => numbers[k] === CLASSIFIER[k])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (busy) return
    setBusy(true)
    setProblem(null)
    try {
      await save(putClassifier(numbers))
      setDraft({})
      toast({ text: 'Đã lưu bộ phân loại' })
    } catch (e) {
      setProblem(e)
    }
    setBusy(false)
  }
  return (
    <div className="mid">
      <PageHeader icon={SlidersHorizontal} title="Bộ phân loại" sub="Đếm từ trong bài để gợi ý chủ đề." />
      {!changes ? (failure !== null ? <LoadFailed failure={failure} again={load} /> : <i className="skeleton tall" />) : (
        <>
          <p className="notice"><Hammer size={16} /> <span>Phần bài đọc đang được xây dựng, nên hiện mới thử được ở đây.</span></p>
          <TryBox changes={changes} topics={topics} numbers={numbers} />
          <form className="staff-numbers" onSubmit={submit} noValidate>
            {GROUPS.map((g) => (
              <section key={g.title}>
                <div className="head"><h2>{g.title}</h2></div>
                <ul className="staff-list">
                  {g.fields.map(({ key, label, text, step }) => {
                    const { minValue, maxValue } = Classifier.shape[key]
                    const about = <><b>{label}</b><small>{text}</small></>
                    if (role !== 'admin') return <li key={key}><div className="grow">{about}</div><span className="staff-role">{show(saved[key], 2)}</span></li>
                    return (
                      <li key={key}>
                        <label className="grow" htmlFor={`number-${key}`}>{about}</label>
                        <input
                          id={`number-${key}`} type="number" inputMode="decimal" min={minValue!} max={maxValue!} step={step} disabled={busy}
                          value={draft[key] ?? String(saved[key])} aria-invalid={!valid(key)} onChange={(e) => setDraft({ ...draft, [key]: e.target.value })}
                        />
                        {!valid(key) && <p className="error" role="alert">{`Nhập số từ ${show(minValue!)} đến ${show(maxValue!)}.`}</p>}
                      </li>
                    )
                  })}
                </ul>
              </section>
            ))}
            {problem !== null && <p className="error" role="alert">{explainFailure(problem)}</p>}
            {role === 'admin' && (
              <div className="row staff-bar">
                <button type="button" className="btn outline tall" disabled={busy || usual} onClick={() => setDraft(Object.fromEntries(KEYS.map((k) => [k, String(CLASSIFIER[k])])))}>Số mặc định</button>
                <span className="grow" />
                <button type="button" className="btn outline tall" disabled={busy || !dirty} onClick={() => setDraft({})}>Huỷ</button>
                <button className="btn white tall" disabled={busy || !dirty || !ready} aria-busy={busy}>Lưu</button>
              </div>
            )}
          </form>
        </>
      )}
    </div>
  )
}
