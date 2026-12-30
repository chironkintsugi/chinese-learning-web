import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft, Headphones, Keyboard, Maximize, Mic, Minimize, PanelLeft, Pause, Play, Repeat, RotateCcw,
  Rows2, Rows3, SkipBack, SkipForward, Star, Video, Volume2,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Cover from '../components/Cover'
import DictationWork from '../components/DictationWork'
import LessonFinish from '../components/LessonFinish'
import LessonGone, { NoConnection } from '../components/LessonGone'
import ShadowingWork from '../components/ShadowingWork'
import SpeedPicker from '../components/SpeedPicker'
import SubtitlePanel from '../components/SubtitlePanel'
import { useDeviceSettings } from '../device-settings'
import { LESSONS, type Lesson as LessonData } from '../lessons'
import { fetchSentences, openedSentences, useLibrary } from '../library'
import { usePlayer } from '../player'
import { hskLabel } from '../scenarios'
import { isPassed, useStore, type Mode } from '../store'
import { TRANSCRIPTS, type Sentence } from '../transcripts'
import ComingSoon from './ComingSoon'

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

/** Trying a lesson in the admin area: where its pages are. */
export type Trial = { back: string; address: (mode: Mode) => string }
type Props = { mode: Mode; lesson: LessonData; sentences: Sentence[]; trial?: Trial }

/** `only`: the sentences to go through; without it, the whole lesson. */
function Practice({ mode, lesson, sentences, trial, only, onFinish }: Props & { only?: number[]; onFinish: () => void }) {
  const { id } = lesson
  const address = trial?.address ?? ((m: Mode) => `/${m}/${id}`)
  const store = useStore()
  const scores = store[mode][id] ?? {}
  const saved = store.favorites.includes(id)
  const [index, setIndex] = useState(() => Math.max(0, sentences.findIndex((_, i) => !isPassed(scores[i]))))
  const [span, setSpan] = useState(0)
  const [settings, change] = useDeviceSettings()
  const { speed, audioOnly } = settings
  const layoutKey = mode === 'dictation' ? 'dictationLayout' : 'shadowingLayout'
  const layout = settings[layoutKey]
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
  const following = sentences.findIndex((_, i) => i > index + span && (!only || only.includes(i)))
  const isLast = following < 0
  const next = () => {
    if (!isLast) return select(following)
    player.stop()
    onFinish()
  }
  const { time, duration } = player.clock

  return (
    <div className={`wide pp ${layout} ${audioOnly ? 'audio-only' : ''}`} ref={shell}>
      <header className="pp-head">
        <Link to={trial?.back ?? `/${mode}`} className="icon-btn" aria-label={trial ? 'Về trang soạn bài' : 'Về danh sách bài'}><ArrowLeft size={18} /></Link>
        <span className="pp-hsk">{hskLabel(lesson.hsk)}</span>
        <h1 title={lesson.title}>{lesson.title}</h1>
        {trial ? <span className="chip">Luyện thử, không tính điểm</span> : (
          <button className={`icon-btn ${saved ? 'saved' : ''}`} aria-pressed={saved} aria-label="Lưu bài học" onClick={() => store.toggleFavorite(id)}>
            <Star size={17} fill={saved ? 'currentColor' : 'none'} />
          </button>
        )}
        <nav className="seg" aria-label="Chế độ luyện">
          <Link to={address('shadowing')} aria-current={mode === 'shadowing' ? 'page' : undefined}><Mic size={15} /> Shadowing</Link>
          <Link to={address('dictation')} aria-current={mode === 'dictation' ? 'page' : undefined}><Headphones size={15} /> Dictation</Link>
        </nav>
        <span className="grow" />
        <div className="seg layouts" role="group" aria-label="Bố cục">
          {LAYOUTS.filter((l) => mode === 'dictation' || l.value !== 'focus').map(({ value, label, icon: Icon }) => (
            <button key={value} aria-label={label} title={label} aria-pressed={layout === value} onClick={() => change({ [layoutKey]: value })}><Icon size={16} /></button>
          ))}
        </div>
        <div className="seg" role="group" aria-label="Hiển thị">
          <button aria-pressed={!audioOnly} onClick={() => change({ audioOnly: false })}><Video size={15} /> Video</button>
          <button aria-pressed={audioOnly} onClick={() => change({ audioOnly: true })}><Volume2 size={15} /> Âm thanh</button>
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
                <SpeedPicker value={speed} onChange={(speed) => change({ speed })} />
              </div>
              {player.problem && <p className="error">{player.problem}</p>}
            </div>
          )}
        </div>

        {mode === 'dictation' ? (
          <DictationWork lessonId={id} index={index} sentence={sentences[index]} isLast={isLast} onNext={next} onListen={listen} />
        ) : (
          <ShadowingWork lessonId={id} index={index} sentences={sentences} player={player} speed={speed} onSpeed={(speed) => change({ speed })}
            isLast={isLast} span={span} onSpan={(n) => { player.stop(); setSpan(n) }} onMove={select} onNext={next} />
        )}

        <SubtitlePanel alone={!!trial} lesson={lesson} mode={mode} sentences={sentences} scores={scores} index={index} onSelect={select} onReplay={listen} />
      </div>
    </div>
  )
}

/** Goes through a lesson and shows at the end how it went. */
export function PracticeLesson(props: Props) {
  const [finished, setFinished] = useState(false)
  const [only, setOnly] = useState<number[]>()
  const again = (rest?: number[]) => {
    setOnly(rest)
    setFinished(false)
    window.scrollTo(0, 0)
  }
  const finish = () => {
    setFinished(true)
    window.scrollTo(0, 0)
  }
  if (finished) return <LessonFinish {...props} onAgain={again} />
  return <Practice {...props} only={only} onFinish={finish} />
}

/** A lesson that staff have published. It stays as it was opened, also when a correction arrives meanwhile. */
function Published({ mode, lesson }: { mode: Mode; lesson: LessonData }) {
  const [opened, setOpened] = useState(() => ({ lesson, sentences: openedSentences(lesson) ?? null }))
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const { sentences } = opened
  useEffect(() => {
    if (sentences) return
    let live = true
    setFailed(false)
    fetchSentences(opened.lesson).then((sentences) => {
      if (!live) return
      if (sentences) setOpened({ lesson: opened.lesson, sentences })
      else setFailed(true) // it was taken away a moment ago; with the new list, PracticePage says so instead
    }, () => live && setFailed(true))
    return () => { live = false }
  }, [opened, sentences, attempt])
  if (sentences) return <PracticeLesson mode={mode} lesson={opened.lesson} sentences={sentences} />
  return failed ? <NoConnection retry={() => setAttempt(attempt + 1)} /> : <i className="skeleton tall" />
}

export default function PracticePage({ mode }: { mode: Mode }) {
  const { id = '' } = useParams()
  useLibrary()
  const sentences = Object.hasOwn(TRANSCRIPTS, id) ? TRANSCRIPTS[id] : undefined
  const lesson = LESSONS.find((l) => l.id === id)
  if (!lesson) return <LessonGone id={id} />
  if (lesson.version) return <Published key={`${mode}/${id}`} mode={mode} lesson={lesson} />
  if (!sentences) return <ComingSoon title="Bài này chưa có lời thoại" />
  return <PracticeLesson key={`${mode}/${id}`} mode={mode} lesson={lesson} sentences={sentences} />
}
