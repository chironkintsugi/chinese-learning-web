import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowLeftRight, Circle, CircleCheck, CreditCard, Keyboard, Maximize2, PartyPopper, PenLine, Shuffle, Sparkles, TextCursorInput, Volume2, type LucideIcon } from 'lucide-react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import Modal from '../components/Modal'
import Nothing from '../components/Nothing'
import StrokeCredit from '../components/StrokeCredit'
import WithWords from '../components/WithWords'
import WordCard, { type CardMode } from '../components/WordCard'
import { prepareVoice, useMandarinVoice } from '../speech'
import { isDue, type Card, type Rating } from '../srs'
import { useStore } from '../store'
import { hanziOf } from '../strokes'
import { allWords, findSet, learnedIds, wordsOf, type Word } from '../vocab'
import ComingSoon from './ComingSoon'

type Mode = CardMode | 'mixed'
const SESSION = 20

const MODES: { key: Mode; label: string; text: string; icon: LucideIcon }[] = [
  { key: 'flashcard', label: 'Thẻ flashcard', text: 'Lật thẻ cổ điển với nhắc lại cách quãng', icon: CreditCard },
  { key: 'type', label: 'Gõ từ', text: 'Gõ pinyin của từ từ trí nhớ', icon: Keyboard },
  { key: 'listen', label: 'Nghe', text: 'Nghe và nhớ lại từ', icon: Volume2 },
  { key: 'reverse', label: 'Đảo ngược', text: 'Xem bản dịch, nhớ lại từ tiếng Trung', icon: ArrowLeftRight },
  { key: 'cloze', label: 'Điền vào chỗ trống', text: 'Điền từ còn thiếu vào chỗ trống', icon: TextCursorInput },
  { key: 'write', label: 'Viết chữ', text: 'Viết chữ Hán theo đúng thứ tự nét', icon: PenLine },
  { key: 'mixed', label: 'Hỗn hợp', text: 'Chế độ ngẫu nhiên để tối đa thách thức', icon: Shuffle },
]

/** Due words first, then new ones; if everything is learned and nothing is due, review the soonest words early. */
function buildQueue(words: Word[], cards: Record<string, Card>): Word[] {
  const due = words.filter((w) => isDue(cards[w.id])).sort((a, b) => cards[a.id].due - cards[b.id].due)
  const list = [...due, ...words.filter((w) => !cards[w.id])]
  return (list.length ? list : words.filter((w) => cards[w.id]).sort((a, b) => cards[a.id].due - cards[b.id].due)).slice(0, SESSION)
}

function ClozeIntro({ onStart, onClose }: { onStart: (never: boolean) => void; onClose: () => void }) {
  const [never, setNever] = useState(false)
  return (
    <Modal label="Luyện điền từ" onClose={onClose} className="cloze-intro">
      <span className="round-icon"><Sparkles size={22} /></span>
      <h2>Luyện điền từ</h2>
      <p className="muted center">Mỗi từ có một câu ví dụ bị che đi đúng từ đó. Hãy điền lại cho đủ câu.</p>
      <ol className="steps">
        <li>Đọc câu và nhập từ còn thiếu.</li>
        <li>Hiện đáp án nếu bạn bí — vẫn được tính là luyện tập.</li>
        <li>Đánh giá của bạn sẽ cập nhật lịch ôn tập cách quãng.</li>
      </ol>
      <label className="check"><input type="checkbox" checked={never} onChange={(e) => setNever(e.target.checked)} /> Không hiện lại</label>
      <div className="row end">
        <button className="btn outline tall" onClick={onClose}>Huỷ</button>
        <button className="btn white tall" onClick={() => onStart(never)}>Bắt đầu luyện</button>
      </div>
    </Modal>
  )
}

function Session({ words, back }: { words: Word[]; back: string }) {
  const { cards, rateWord, addPractice, skipClozeIntro, hideClozeIntro } = useStore()
  const [params] = useSearchParams()
  const [mode, setMode] = useState<Mode>(() => MODES.find((m) => m.key === params.get('mode'))?.key ?? 'flashcard')
  const [started, setStarted] = useState(false)
  const [asking, setAsking] = useState(false) // the Fill in the blank intro box
  const [queue, setQueue] = useState<Word[]>([])
  const [at, setAt] = useState(0)
  const [ratings, setRatings] = useState<Rating[]>([])
  const picks = useRef<CardMode[]>([])
  const since = useRef(0)
  const root = useRef<HTMLDivElement>(null)
  const hasVoice = useMandarinVoice()

  useEffect(() => { since.current = performance.now() }, [at, started])

  useEffect(prepareVoice, [])

  const start = () => {
    prepareVoice()
    setQueue(buildQueue(words, cards))
    setAt(0)
    setRatings([])
    picks.current = []
    setStarted(true)
  }
  const begin = () => (mode === 'cloze' && !skipClozeIntro ? setAsking(true) : start())
  const switchTo = (m: Mode) => {
    if (m === 'cloze' && mode !== 'cloze' && !skipClozeIntro) return setAsking(true)
    setMode(m)
  }
  const intro = asking && (
    <ClozeIntro onClose={() => setAsking(false)} onStart={(never) => {
      if (never) hideClozeIntro()
      setAsking(false)
      setMode('cloze')
      if (!started) start()
    }} />
  )
  const rate = (r: Rating) => {
    const word = queue[at]
    rateWord(word.id, r)
    addPractice('vocab', Math.min(60, (performance.now() - since.current) / 1000) / 60)
    if (r === 1) setQueue((q) => [...q, word]) // forgotten: comes back at the end of the session
    setRatings((x) => [...x, r])
    setAt(at + 1)
  }

  if (!started) {
    return (
      <div className="choose">
        <h1>Chọn chế độ luyện tập</h1>
        <p className="muted">Chọn cách bạn muốn luyện từ</p>
        <div className="modes" role="radiogroup" aria-label="Chế độ luyện tập">
          {MODES.map(({ key, label, text, icon: Icon }) => (
            <label key={key} className="mode">
              <input type="radio" name="mode" className="sr-only" checked={mode === key} onChange={() => setMode(key)} />
              <span className="tile gray"><Icon size={22} /></span>
              <span className="grow"><b>{label}</b><small>{text}</small></span>
              <Circle size={18} />
            </label>
          ))}
        </div>
        <button className="btn white big start" onClick={begin}>Bắt đầu luyện tập</button>
        {intro}
      </div>
    )
  }

  if (at >= queue.length) {
    const good = ratings.filter((r) => r >= 3).length
    const more = buildQueue(words, cards).some((w) => !cards[w.id] || isDue(cards[w.id]))
    return (
      <div className="choose finish">
        <span className="round-icon"><PartyPopper size={24} /></span>
        <h1>Hoàn thành buổi luyện!</h1>
        <p className="muted">Bạn đã luyện {new Set(queue.map((w) => w.id)).size} từ</p>
        <ul className="finish-stats">
          <li><b className="good">{good}</b><small>lượt nhớ tốt</small></li>
          <li><b className="low">{ratings.filter((r) => r === 2).length}</b><small>lượt thấy khó</small></li>
          <li><b className="bad">{ratings.filter((r) => r === 1).length}</b><small>lượt chưa nhớ</small></li>
        </ul>
        <div className="row center-row">
          <Link className="btn outline tall" to={back}>Về danh sách</Link>
          <button className="btn white tall" onClick={start}>{more ? 'Luyện tiếp' : 'Luyện lại'}</button>
        </div>
      </div>
    )
  }

  const word = queue[at]
  if (mode === 'mixed' && !picks.current[at]) {
    // Without writing, which takes much longer than the others
    const pool: CardMode[] = ['flashcard', 'type', 'listen', 'reverse', 'cloze'].filter((m) => m !== 'listen' || hasVoice !== false) as CardMode[]
    picks.current[at] = pool[Math.floor(Math.random() * pool.length)]
  }
  const wanted = mode === 'mixed' ? picks.current[at] : mode
  // Words saved by the user may have no example sentence, or no Chinese character
  const cardMode = (wanted === 'cloze' && !word.example) || (wanted === 'write' && !hanziOf(word.id).length) ? 'type' : wanted

  return (
    <div className="drill" ref={root}>
      <div className="drill-top">
        <Link className="icon-btn" to={back} aria-label="Thoát"><ArrowLeft size={16} /></Link>
        <h1>{at + 1} / {queue.length}</h1>
        <button className="icon-btn" aria-label="Toàn màn hình" onClick={() => void (document.fullscreenElement ? document.exitFullscreen() : root.current!.requestFullscreen?.())}><Maximize2 size={15} /></button>
      </div>
      <div className="drill-tabs" role="group" aria-label="Chế độ">
        {MODES.map(({ key, label, icon: Icon }) => (
          <button key={key} aria-pressed={mode === key} onClick={() => switchTo(key)}><Icon size={16} /><span>{label}</span></button>
        ))}
      </div>
      <progress max={queue.length} value={at} aria-label="Tiến độ buổi luyện" />
      {hasVoice === false && <p className="error">Máy chưa có giọng đọc tiếng Trung nên không phát được âm thanh. Hãy dùng Edge hoặc cài giọng tiếng Trung cho Windows.</p>}
      <WordCard key={`${at}-${cardMode}`} word={word} mode={cardMode} card={cards[word.id]} onRate={rate} />
      {cardMode === 'write' && <StrokeCredit />}
      {intro}
    </div>
  )
}

export default function VocabPractice() {
  const { key } = useParams()
  const { cards, lists } = useStore()
  // Freeze the review list when the page opens so a word just rated does not disappear mid-session
  const [due] = useState(() => learnedIds(cards, lists).filter((id) => isDue(cards[id])).map((id) => ({ id })))
  // A due word may have been removed from its list during the session
  const fromAll = (words: { id: string }[]) => {
    const all = allWords(lists)
    return words.flatMap((w) => all.get(w.id) ?? [])
  }
  if (key === 'review') {
    if (due.length) return <WithWords className="choose" words={due}>{() => <Session words={fromAll(due)} back="/vocabulary" />}</WithWords>
    return <Nothing icon={CircleCheck} text="Không có từ nào cần ôn hôm nay."><Link className="btn outline tall" to="/vocabulary">Về Luyện từ vựng</Link></Nothing>
  }
  const list = key?.startsWith('list-') ? lists.find((l) => `list-${l.id}` === key) : undefined
  if (list?.words.length) return <WithWords className="choose" words={list.words}>{() => <Session key={key} words={fromAll(list.words)} back={`/word-lists/${list.id}`} />}</WithWords>
  const set = findSet(key)
  if (!set) return <ComingSoon title="Không tìm thấy bộ từ" missing />
  return <WithWords className="choose" words={set.words}>{() => <Session key={key} words={wordsOf(set.words)} back={`/vocabulary/${set.level.slug}`} />}</WithWords>
}
