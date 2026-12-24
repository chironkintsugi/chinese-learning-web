import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft, Headphones, Keyboard, Maximize, Mic, Minimize, PanelLeft, Pause, Play, Repeat, RotateCcw,
  Rows2, Rows3, SkipBack, SkipForward, Star, Video, Volume2,
} from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Cover from '../components/Cover'
import DictationWork from '../components/DictationWork'
import ShadowingWork from '../components/ShadowingWork'
import SpeedPicker, { type Speed } from '../components/SpeedPicker'
import SubtitlePanel from '../components/SubtitlePanel'
import { LESSONS } from '../lessons'
import { usePlayer } from '../player'
import { isPassed, useStore, type Mode } from '../store'
import { TRANSCRIPTS, type Sentence } from '../transcripts'
import ComingSoon from './ComingSoon'

type Layout = 'side' | 'stack' | 'focus'
const LAYOUTS = [
  { value: 'side', label: 'Video bên trái', icon: PanelLeft },
  { value: 'stack', label: 'Video phía trên', icon: Rows2 },
  { value: 'focus', label: 'Một cột', icon: Rows3 },
] as const

const SHORTCUTS: Record<Mode, [string, string][]> = {
  dictation: [['Enter', 'Sang câu tiếp'], ['Ctrl', 'Nghe lại câu'], ['Alt + R', 'Xem chữ tiếp theo']],
  shadowing: [['Space', 'Nghe / dừng câu mẫu'], ['R', 'Ghi âm / dừng'], ['← →', 'Chuyển câu']],
}

const clockText = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`

function Practice({ mode, id, sentences }: { mode: Mode; id: string; sentences: Sentence[] }) {
  const lesson = LESSONS.find((l) => l.id === id)!
  const store = useStore()
  const navigate = useNavigate()
  const scores = store[mode][id] ?? {}
  const saved = store.favorites.includes(id)
  const [index, setIndex] = useState(() => Math.max(0, sentences.findIndex((_, i) => !isPassed(scores[i]))))
  const [span, setSpan] = useState(0)
  const [layout, setLayout] = useState<Layout>(mode === 'dictation' ? 'stack' : 'side')
  const [audioOnly, setAudioOnly] = useState(false)
  const [speed, setSpeed] = useState<Speed>('1')
  const [loop, setLoop] = useState(false)
  const [full, setFull] = useState(false)
  const shell = useRef<HTMLDivElement>(null)
  const player = usePlayer(lesson, sentences, Number(speed), loop, (s) => mode === 'shadowing' && store.addPractice(mode, s / 60))

  useEffect(() => {
    const h = () => setFull(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', h)
    return () => document.removeEventListener('fullscreenchange', h)
  }, [])

  const listen = () => player.available && player.play(index, index + span)
  const select = (i: number) => {
    player.stop()
    setSpan(0)
    setIndex(i)
    if (player.available) player.play(i)
  }
  const next = () => {
    const i = index + span + 1
    if (i < sentences.length) select(i)
    else {
      player.stop()
      navigate(`/${mode}`)
    }
  }
  const { time, duration } = player.clock

  return (
    <div className={`wide pp ${layout} ${audioOnly ? 'audio-only' : ''}`} ref={shell}>
      <header className="pp-head">
        <Link to={`/${mode}`} className="icon-btn" aria-label="Về danh sách bài"><ArrowLeft size={18} /></Link>
        <span className="pp-hsk">HSK{lesson.hsk}</span>
        <h1 title={lesson.title}>{lesson.title}</h1>
        <button className={`icon-btn ${saved ? 'saved' : ''}`} aria-pressed={saved} aria-label="Lưu bài học" onClick={() => store.toggleFavorite(id)}>
          <Star size={17} fill={saved ? 'currentColor' : 'none'} />
        </button>
        <nav className="seg" aria-label="Chế độ luyện">
          <Link to={`/shadowing/${id}`} aria-current={mode === 'shadowing' ? 'page' : undefined}><Mic size={15} /> Shadowing</Link>
          <Link to={`/dictation/${id}`} aria-current={mode === 'dictation' ? 'page' : undefined}><Headphones size={15} /> Dictation</Link>
        </nav>
        <span className="grow" />
        <div className="seg layouts" role="group" aria-label="Bố cục">
          {LAYOUTS.filter((l) => mode === 'dictation' || l.value !== 'focus').map(({ value, label, icon: Icon }) => (
            <button key={value} aria-label={label} title={label} aria-pressed={layout === value} onClick={() => setLayout(value)}><Icon size={16} /></button>
          ))}
        </div>
        <div className="seg" role="group" aria-label="Hiển thị">
          <button aria-pressed={!audioOnly} onClick={() => setAudioOnly(false)}><Video size={15} /> Video</button>
          <button aria-pressed={audioOnly} onClick={() => setAudioOnly(true)}><Volume2 size={15} /> Âm thanh</button>
        </div>
        {document.fullscreenEnabled && (
          <button className="icon-btn" aria-label={full ? 'Thoát toàn màn hình' : 'Toàn màn hình'}
            onClick={() => void (full ? document.exitFullscreen() : shell.current!.requestFullscreen())}>
            {full ? <Minimize size={17} /> : <Maximize size={17} />}
          </button>
        )}
        <details className="shortcuts">
          <summary className="icon-btn" aria-label="Phím tắt"><Keyboard size={17} /></summary>
          <dl>{SHORTCUTS[mode].map(([k, v]) => <div key={k}><dt><kbd>{k}</kbd></dt><dd>{v}</dd></div>)}</dl>
        </details>
      </header>

      <div className="pp-body">
        <div className="pp-stage">
          <div className="screen">
            {player.isVideo ? <div className="yt" ref={player.holder} /> : (
              <>
                <Cover {...lesson} />
                <button className="screen-play" aria-label={player.playing ? 'Dừng' : 'Phát câu này'} disabled={!player.available}
                  onClick={() => (player.playing ? player.stop() : listen())}>
                  {player.playing ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
                </button>
              </>
            )}
          </div>
          {mode === 'dictation' && (
            <div className="deck">
              <progress max={player.isVideo ? duration || 1 : sentences.length} value={player.isVideo ? time : index + 1} aria-label="Vị trí trong bài" />
              <div className="deck-row">
                <span className="deck-time">{player.isVideo ? `${clockText(time)} / ${clockText(duration)}` : `Câu ${index + 1} / ${sentences.length}`}</span>
                <div className="transport">
                  <button className="icon-btn" aria-label="Câu trước" disabled={index === 0} onClick={() => select(index - 1)}><SkipBack size={17} /></button>
                  <button className="icon-btn" aria-label="Nghe lại câu" disabled={!player.available} onClick={listen}><RotateCcw size={16} /></button>
                  <button className="play" aria-label={player.playing ? 'Dừng' : 'Phát câu'} disabled={!player.available} onClick={() => (player.playing ? player.stop() : listen())}>
                    {player.playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
                  </button>
                  <button className={`icon-btn ${loop ? 'saved' : ''}`} aria-label="Lặp lại câu" aria-pressed={loop} onClick={() => setLoop(!loop)}><Repeat size={16} /></button>
                  <button className="icon-btn" aria-label="Câu sau" disabled={index === sentences.length - 1} onClick={() => select(index + 1)}><SkipForward size={17} /></button>
                </div>
                <SpeedPicker value={speed} onChange={setSpeed} />
              </div>
              {player.problem && <p className="error">{player.problem}</p>}
            </div>
          )}
        </div>

        {mode === 'dictation' ? (
          <DictationWork lessonId={id} index={index} sentence={sentences[index]} isLast={index === sentences.length - 1} onNext={next} onListen={listen} />
        ) : (
          <ShadowingWork lessonId={id} index={index} sentences={sentences} player={player} speed={speed} onSpeed={setSpeed}
            span={span} onSpan={(n) => { player.stop(); setSpan(n) }} onMove={select} onNext={next} />
        )}

        <SubtitlePanel lesson={lesson} mode={mode} sentences={sentences} scores={scores} index={index} onSelect={select} onReplay={listen} />
      </div>
    </div>
  )
}

export default function PracticePage({ mode }: { mode: Mode }) {
  const { id = '' } = useParams()
  const sentences = Object.hasOwn(TRANSCRIPTS, id) ? TRANSCRIPTS[id] : undefined
  if (!sentences) return <ComingSoon title="Bài này chưa có lời thoại" />
  return <Practice key={`${mode}/${id}`} mode={mode} id={id} sentences={sentences} />
}
