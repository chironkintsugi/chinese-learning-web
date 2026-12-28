import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, BookOpen, Check, Keyboard, Languages, Lightbulb, LogOut, MapPin, Mic, Rocket, SendHorizontal, Sparkles, Square, Target, Type, UserRound, Volume2 } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Cover from '../components/Cover'
import Modal from '../components/Modal'
import SaveWord from '../components/SaveWord'
import { useTokens } from '../pinyin'
import { hskLabel, SCENARIOS, type Hint, type Scenario } from '../scenarios'
import { canRecognize, isHanzi, useMaleVoice, useMandarinVoice, useRecorder, useSpeaker, type Gender } from '../speech'
import { useStore } from '../store'
import { useToast } from '../toast'
import { useWords } from '../use-words'
import { WORDS } from '../vocab'
import ComingSoon from './ComingSoon'

const VOICES: { id: Gender; name: string; text: string }[] = [
  { id: 'female', name: 'Mei', text: 'Nữ' },
  { id: 'male', name: 'Wei', text: 'Nam' },
]
const SPEEDS = [
  { rate: 0.65, label: 'Chậm' },
  { rate: 0.85, label: 'Vừa' },
  { rate: 1.05, label: 'Nhanh' },
]

type Line = { me: boolean; text: string; vi?: string; hints?: Hint[]; sample?: string }
type Say = (text: string) => void

function Bubble({ line, name, glossary, say }: { line: Line; name: string; glossary: Map<string, string>; say: Say }) {
  const tokens = useTokens(line.text)
  const [pinyin, setPinyin] = useState(false)
  const [meaning, setMeaning] = useState(false)
  const [sample, setSample] = useState(false)
  const [picked, setPicked] = useState<number | null>(null)
  const word = picked === null ? null : tokens[picked]
  const { ready, failed } = useWords(word ? [{ id: word.text }] : [])
  const vi = word && (WORDS.get(word.text)?.vi ?? glossary.get(word.text))

  return (
    <div className={`msg ${line.me ? 'mine' : ''}`}>
      {!line.me && <span className="face" lang="zh-CN">{name[0]}</span>}
      <div className="msg-main">
        <small className="msg-name" lang="zh-CN">{line.me ? 'Bạn' : name}</small>
        <p className="bubble" lang="zh-CN">
          {tokens.map((t, i) => [...t.text].some(isHanzi) ? (
            <button key={i} aria-pressed={picked === i} onClick={() => { setPicked(picked === i ? null : i); say(t.text) }}>
              {pinyin && <small>{t.pinyin}</small>}{t.text}
            </button>
          ) : <span key={i}>{t.text}</span>)}
        </p>
        {word && (
          <p className="lookup" role="status"><b lang="zh-CN">{word.text}</b> <span className="pinyin-text">{word.pinyin}</span> {vi ? <span translate="no">{vi}</span> : <span className="muted">{failed ? 'Không tải được nghĩa của từ' : ready ? 'Chưa có nghĩa trong bộ từ' : 'Đang tải nghĩa…'}</span>} <SaveWord word={{ id: word.text, pinyin: word.pinyin, vi: vi ?? '' }} /></p>
        )}
        {meaning && line.vi && <p className="translation" translate="no">{line.vi}</p>}
        {line.me && line.hints && line.hints.length > 0 && (
          <p className="used">
            {line.hints.map(([h]) => line.text.includes(h)
              ? <span key={h} className="good" lang="zh-CN"><Check size={11} /> {h}</span>
              : <span key={h} className="muted" lang="zh-CN">{h}</span>)}
          </p>
        )}
        {!line.me && <small className="tip"><BookOpen size={12} /> Nhấn vào từ để tra nghĩa</small>}
        <div className="msg-actions">
          <button aria-pressed={pinyin} onClick={() => setPinyin(!pinyin)}><Type size={12} /> Phiên âm</button>
          {line.vi && <button aria-pressed={meaning} onClick={() => setMeaning(!meaning)}><Languages size={12} /> Dịch</button>}
          {!line.me && <button onClick={() => say(line.text)}><Volume2 size={12} /> Nghe lại</button>}
          {line.sample && <button aria-pressed={sample} onClick={() => setSample(!sample)}><Lightbulb size={12} /> Câu mẫu</button>}
        </div>
        {sample && <p className="translation"><span lang="zh-CN">{line.sample}</span> <button className="inline-sound" aria-label="Nghe câu mẫu" onClick={() => say(line.sample!)}><Volume2 size={13} /></button></p>}
      </div>
    </div>
  )
}

function Conversation({ scenario: s }: { scenario: Scenario }) {
  const { saveTalk, addPractice } = useStore()
  const navigate = useNavigate()
  const toast = useToast()
  const [intro, setIntro] = useState(true)
  const [gender, setGender] = useState<Gender>('female')
  const [rate, setRate] = useState(SPEEDS[1].rate)
  const [lines, setLines] = useState<Line[]>([])
  const [waiting, setWaiting] = useState(false) // the partner is about to reply
  const [ended, setEnded] = useState(false)
  const [typing, setTyping] = useState(!canRecognize)
  const [text, setText] = useState('')
  const [notice, setNotice] = useState('')
  const hasVoice = useMandarinVoice()
  const hasMale = useMaleVoice()
  const speaker = useSpeaker(() => {})
  const timer = useRef(0)
  const startedAt = useRef(0)
  const bottom = useRef<HTMLDivElement>(null)
  const [glossary] = useState(() => new Map(s.turns.flatMap((t) => t.hints).filter(([, vi]) => vi)))

  const answers = lines.filter((l) => l.me)
  const turn = s.turns[answers.length]
  const total = s.turns.slice(0, answers.length).reduce((n, t) => n + t.hints.length, 0)
  const used = answers.reduce((n, l) => n + (l.hints ?? []).filter(([h]) => l.text.includes(h)).length, 0)
  const say: Say = (t) => speaker.speak(t, rate, gender)

  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => { bottom.current?.scrollIntoView({ block: 'end' }) }, [lines, waiting, ended])

  const begin = () => {
    setIntro(false)
    startedAt.current = Date.now()
    setLines([{ me: false, text: s.turns[0].say, vi: s.turns[0].vi }])
    say(s.turns[0].say)
  }
  const keep = (all: Line[]) => {
    const mine = all.filter((l) => l.me)
    addPractice('speaking', Math.min(60, (Date.now() - startedAt.current) / 60_000))
    saveTalk({
      id: String(Date.now()), scenarioId: s.id, title: s.title, partner: s.partner, at: Date.now(),
      used: mine.reduce((n, l) => n + l.hints!.filter(([h]) => l.text.includes(h)).length, 0),
      total: mine.reduce((n, l) => n + l.hints!.length, 0),
      lines: all.map(({ me, text }) => ({ me, text })),
    })
  }
  const finish = (all: Line[]) => {
    setEnded(true)
    keep(all)
  }
  // Leaving in the middle, whichever way, does not throw away what was said
  const onLeave = useRef(() => {})
  onLeave.current = () => {
    if (ended || !answers.length) return
    keep(lines)
    toast({ text: 'Đã lưu buổi nói vào lịch sử' })
  }
  useEffect(() => () => onLeave.current(), [])
  const answer = (raw: string) => {
    const said = raw.trim()
    if (![...said].some(isHanzi)) return setNotice('Hãy trả lời bằng tiếng Trung (chữ Hán) nhé.')
    setNotice('')
    setText('')
    const next = [...lines, { me: true, text: said, hints: turn.hints, sample: turn.sample }]
    setLines(next)
    setWaiting(true)
    timer.current = window.setTimeout(() => {
      const after = s.turns[answers.length + 1]
      const [reply, vi] = after ? [after.say, after.vi] : s.close
      const all = [...next, { me: false, text: reply, vi }]
      setWaiting(false)
      setLines(all)
      say(reply)
      if (!after) finish(all)
    }, 700)
  }
  const recorder = useRecorder((t) => {
    URL.revokeObjectURL(t.url)
    if (t.text === null) {
      setTyping(true)
      setNotice('Dịch vụ nhận diện giọng nói không hoạt động. Bạn có thể gõ câu trả lời.')
    } else if (!t.text) setNotice('Không nghe rõ giọng bạn. Hãy nói to hơn hoặc lại gần micro.')
    else answer(t.text)
  })
  const recording = recorder.status === 'recording'
  const talk = () => {
    if (recording) return recorder.stop()
    speaker.stop()
    setNotice('')
    void recorder.start(true)
  }
  const leave = () => {
    speaker.stop()
    clearTimeout(timer.current)
    setWaiting(false)
    if (answers.length) finish(lines)
    else navigate('/speaking')
  }
  const again = () => {
    speaker.stop()
    setEnded(false)
    begin()
  }
  const voice = VOICES.find((v) => v.id === gender)!

  return (
    <div className="wide talk">
      <header className="talk-head">
        <Link className="icon-btn" to="/speaking" aria-label="Quay lại"><ArrowLeft size={16} /></Link>
        <span className="face on" lang="zh-CN">{s.partner[0]}</span>
        <div className="grow"><h1 lang="zh-CN">{s.partner}</h1><small><span className="tag-hsk">{hskLabel(s.hsk)}</span> {s.title}</small></div>
        {hasMale && <button className="btn outline" title="Đổi giọng đọc" aria-label={`Giọng ${voice.name}, nhấn để đổi`} onClick={() => setGender(gender === 'female' ? 'male' : 'female')}><Volume2 size={15} /> <small>CN</small> {voice.name}</button>}
        <button className="btn outline" onClick={leave} disabled={ended || recorder.status !== 'idle'}><LogOut size={15} /> Kết thúc</button>
      </header>

      <div className="talk-scroll">
        <div className="script-card"><h2>Kịch bản</h2><b>{s.title}</b><p>{s.context}</p></div>
        {lines.map((l, i) => <Bubble key={i} line={l} name={s.partner} glossary={glossary} say={say} />)}
        {waiting && <div className="msg"><span className="face" lang="zh-CN">{s.partner[0]}</span><p className="bubble dots" aria-label="Đang trả lời"><i /><i /><i /></p></div>}
        <div ref={bottom} />
      </div>

      <footer className="talk-foot">
        {ended ? (
          <div className="talk-end" role="status">
            <h2>{answers.length < s.turns.length ? 'Đã kết thúc buổi luyện' : 'Hoàn thành hội thoại! 🎉'}</h2>
            <p>{answers.length}/{s.turns.length} lượt nói{total > 0 && <> · dùng <b>{used}/{total}</b> từ gợi ý</>}</p>
            <div className="row center-row"><Link className="btn outline tall" to="/speaking">Kịch bản khác</Link><button className="btn white tall" onClick={again}>Luyện lại</button></div>
          </div>
        ) : !intro && (
          <>
            {turn && turn.hints.length > 0 && (
              <div className="hints">
                <b><Lightbulb size={14} /> Thử dùng các từ sau:</b>
                <div>{turn.hints.map(([h, vi]) => <button key={h} lang="zh-CN" title={vi} onClick={() => say(h)} disabled={recording}>{h}{vi && <small lang="vi" translate="no">{vi}</small>}</button>)}</div>
              </div>
            )}
            {(notice || recorder.error) && <p className="error" role="alert">{recorder.error || notice}</p>}
            {hasVoice === false && <p className="error">Máy chưa có giọng đọc tiếng Trung nên bạn chỉ thấy chữ.</p>}
            {typing ? (
              <form className="talk-type" onSubmit={(e) => { e.preventDefault(); if (!waiting) answer(text) }}>
                <input autoFocus lang="zh-CN" value={text} onChange={(e) => setText(e.target.value)} aria-label="Câu trả lời" placeholder="Gõ câu trả lời bằng chữ Hán…" />
                <button className="btn white tall" disabled={waiting || !text.trim()} aria-label="Gửi"><SendHorizontal size={16} /></button>
              </form>
            ) : (
              <div className="talk-mic">
                <button className={recording ? 'on' : ''} onClick={talk} disabled={waiting || recorder.status === 'starting' || recorder.status === 'processing'} aria-label={recording ? 'Dừng nói' : 'Nhấn để nói'}>
                  {recording ? <Square size={22} fill="currentColor" /> : <Mic size={24} />}
                </button>
                <small>{recording ? 'Đang nghe, nhấn để gửi' : recorder.status === 'processing' ? 'Đang nhận diện…' : 'Nhấn để nói'}</small>
              </div>
            )}
            {canRecognize && !recording && <button className="switch-input" onClick={() => setTyping(!typing)}>{typing ? <><Mic size={13} /> Dùng micro</> : <><Keyboard size={13} /> Gõ thay vì nói</>}</button>}
          </>
        )}
      </footer>

      {intro && (
        <Modal label={s.title} onClose={() => navigate('/speaking')} className="scene" closeButton={false}>
          <div className="scene-top">
            <Cover hue={s.hue} emoji={s.emoji} />
            <span className="round-icon white"><Sparkles size={22} /></span>
            <div className="grow"><small>Kịch bản hội thoại</small><h2>{s.title}</h2></div>
            <span className="tag-hsk">{hskLabel(s.hsk)}</span>
          </div>
          <div className="scene-body">
            <section><h3><MapPin size={14} /> Bối cảnh</h3><p>{s.context}</p></section>
            <section className="with-face"><span className="face" lang="zh-CN">{s.partner[0]}</span><div><h3><UserRound size={14} /> Đối tác hội thoại</h3><b lang="zh-CN">{s.partner}</b><small>{s.role}</small></div></section>
            <section className="turn"><h3><Target size={14} /> Lượt của bạn</h3><p>Lắng nghe, sau đó nhấn vào micro để trả lời. Hãy thử dùng các từ gợi ý để cuộc hội thoại trôi chảy tự nhiên.</p></section>
          </div>
          <div className="scene-options">
            {hasMale && <><h3>Giọng</h3>
            <div className="picks" role="group" aria-label="Giọng">{VOICES.map((v) => <button key={v.id} aria-pressed={gender === v.id} onClick={() => { setGender(v.id); speaker.speak('你好', rate, v.id) }}><small>CN</small> {v.name} <small>{v.text}</small></button>)}</div></>}
            <h3>Tốc độ</h3>
            <div className="picks even" role="group" aria-label="Tốc độ">{SPEEDS.map((x) => <button key={x.rate} aria-pressed={rate === x.rate} onClick={() => setRate(x.rate)}>{x.label}</button>)}</div>
          </div>
          <div className="scene-foot">
            <button className="btn pill white" autoFocus onClick={begin}><Rocket size={16} /> Đã hiểu, bắt đầu nào!</button>
            {canRecognize && <small>Khi bạn nói, trình duyệt có thể gửi giọng nói tới dịch vụ nhận diện của hãng (Chrome dùng Google).</small>}
          </div>
        </Modal>
      )}
    </div>
  )
}

export default function Talk() {
  const { id } = useParams()
  const { scenarios } = useStore()
  const scenario = [...SCENARIOS, ...scenarios].find((s) => s.id === id)
  if (!scenario) return <ComingSoon title="Không tìm thấy kịch bản" missing />
  return <Conversation key={scenario.id} scenario={scenario} />
}
