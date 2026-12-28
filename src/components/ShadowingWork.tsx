import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, BookOpen, Check, Combine, Eye, EyeOff, Mic, Pause, Play, RotateCcw, SkipBack, Square } from 'lucide-react'
import { useDeviceSettings, type DeviceSettings } from '../device-settings'
import type { Player } from '../player'
import { canRecognize, compare, MAX_SECONDS, useRecorder, useSpeaker, type Take } from '../speech'
import { PASS_SCORE, useStore } from '../store'
import type { Sentence } from '../transcripts'
import { toWords } from '../words'
import SpeedPicker, { type Speed } from './SpeedPicker'
import Toggle from './Toggle'

type Options = Pick<DeviceSettings, 'model' | 'pinyin' | 'meaning' | 'scoring'>
type Props = {
  lessonId: string; index: number; sentences: Sentence[]; player: Player; speed: Speed; onSpeed: (s: Speed) => void
  isLast: boolean; span: number; onSpan: (n: number) => void; onMove: (i: number) => void; onNext: () => void
}

const feedback = (s: number) =>
  s >= 90 ? 'Xuất sắc!' : s >= PASS_SCORE ? 'Tốt lắm, luyện thêm các từ màu đỏ nhé.' : 'Nghe lại câu mẫu rồi thử lần nữa nhé.'

function Exercise({ lessonId, index, sentences, player, speed, onSpeed, isLast, span, onSpan, onMove, onNext, options, toggle }: Props & {
  options: Options; toggle: (k: keyof Options) => void
}) {
  const { saveScore, addPractice } = useStore()
  const group = useMemo(() => sentences.slice(index, index + span + 1), [sentences, index, span])
  const target = useMemo<Sentence>(() => ({
    hanzi: group.map((s) => s.hanzi).join(''),
    pinyin: group.flatMap((s) => s.pinyin),
    vi: group.map((s) => s.vi).join(' '),
  }), [group])
  const words = useMemo(() => toWords(target), [target])
  const [take, setTake] = useState<Take | null>(null)
  const [rated, setRated] = useState(false)
  const [mine, setMine] = useState(false) // playing back the recording
  const audio = useRef<HTMLAudioElement>(null)
  const wordSpeaker = useSpeaker(() => {})
  const maxSpan = Math.min(2, sentences.length - 1 - index)

  const recorder = useRecorder((t) => {
    setTake(t)
    setRated(false)
    addPractice('shadowing', t.seconds / 60)
    if (!t.text) return
    const { marks } = compare(target.hanzi, t.text)
    let from = 0
    group.forEach((s, i) => {
      const part = marks.slice(from, (from += s.pinyin.length))
      saveScore('shadowing', lessonId, index + i, Math.round((part.filter(Boolean).length / part.length) * 100))
    })
  })
  const recording = recorder.status === 'recording'
  const busy = recorder.status !== 'idle'
  const result = take?.text ? compare(target.hanzi, take.text) : null

  useEffect(() => {
    if (take) return () => URL.revokeObjectURL(take.url)
  }, [take])

  const quiet = () => {
    player.stop()
    wordSpeaker.stop()
    audio.current?.pause()
  }
  const listen = () => {
    if (busy || !player.available) return
    if (player.playing) return player.stop()
    quiet()
    player.play(index, index + span)
  }
  const replay = () => {
    if (busy || !player.available) return
    quiet()
    player.play(index, index + span)
  }
  const record = () => {
    if (recording) return recorder.stop()
    if (busy) return
    quiet()
    setTake(null)
    void recorder.start(options.scoring)
  }
  const playMine = () => {
    if (mine) return audio.current!.pause()
    quiet()
    audio.current!.currentTime = 0
    void audio.current!.play()
  }
  const rate = () => {
    group.forEach((_, i) => saveScore('shadowing', lessonId, index + i, null))
    setRated(true)
  }

  const keys = useRef((_: KeyboardEvent) => {})
  keys.current = (e) => {
    const el = e.target as HTMLElement
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || el.closest('input, audio, summary')) return
    if (e.key === ' ' && !el.closest('button, a')) {
      e.preventDefault()
      listen()
    } else if (e.key.toLowerCase() === 'r') record()
    else if (e.key === 'ArrowLeft' && index > 0) onMove(index - 1)
    else if (e.key === 'ArrowRight' && !isLast) onNext()
  }
  useEffect(() => {
    const h = (e: KeyboardEvent) => keys.current(e)
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [])

  const eye = (k: 'model' | 'pinyin' | 'meaning', label: string) => (
    <button aria-pressed={options[k]} onClick={() => toggle(k)}>{options[k] ? <Eye size={14} /> : <EyeOff size={14} />} {label}</button>
  )

  return (
    <div className="work shadow">
      <div className="work-bar">
        <span className="nth">#{index + 1}</span>
        <span className="muted">{words.filter((w) => w.from >= 0).length} từ</span>
        {maxSpan > 0 && (
          <button className="chip-btn" title="Luyện liền nhiều câu trong một lần ghi âm" onClick={() => onSpan(span >= maxSpan ? 0 : span + 1)} disabled={busy}>
            <Combine size={14} /> Ghép câu kế tiếp <span className="muted">({span}/{maxSpan})</span>
          </button>
        )}
        {canRecognize && <span className="work-options"><Toggle label="Chấm điểm" checked={options.scoring} onChange={() => toggle('scoring')} /></span>}
      </div>

      <div className="model">
        <div className="eyes">{eye('model', 'Câu mẫu')}{eye('pinyin', 'Pinyin')}{eye('meaning', 'Dịch nghĩa')}</div>
        <p className="model-text" lang="zh-CN">
          {words.map((w, i) => w.from < 0 ? <span key={i} className="punct">{w.text}</span> : (
            <button key={i} onClick={() => { quiet(); wordSpeaker.speak(w.text, 0.8) }} disabled={busy} aria-label={`Nghe từ ${w.text}`}>
              <small>{options.pinyin && w.pinyin.join(' ')}</small>
              {options.model ? w.text : [...w.text].map((_, j) => <i key={j} className="box" />)}
            </button>
          ))}
        </p>
        {options.meaning && <p className="model-meaning" translate="no">{target.vi}</p>}
        <small className="tip"><BookOpen size={13} /> Nhấn vào từ để nghe phát âm</small>
      </div>

      <button className={`record-panel ${recording ? 'on' : ''}`} onClick={record} disabled={busy && !recording}>
        <span className="mic">{recording ? <Square size={20} fill="currentColor" /> : <Mic size={24} />}</span>
        <span>
          <b>{recording ? 'Đang ghi âm, nhấn để dừng' : recorder.status === 'starting' ? 'Đang mở micro…' : recorder.status === 'processing' ? 'Đang chấm điểm…' : take ? 'Nhấn để ghi âm lại' : 'Nhấn để bắt đầu ghi âm'}</b>
          <small>(Tối đa {MAX_SECONDS} giây)</small>
        </span>
      </button>

      <div className="shadow-result" role="status">
        {recorder.error ? <p className="error">{recorder.error}</p>
          : result ? (
            <>
              <strong key={take!.url} className={result.score >= PASS_SCORE ? 'good' : 'low'}>{result.score}%</strong>
              <p>{feedback(result.score)} <small>Máy nghe được: <span lang="zh-CN">{take!.text}</span></small></p>
            </>
          ) : take?.text === '' ? <p>Không nghe rõ giọng bạn. Hãy nói to hơn hoặc lại gần micro.</p>
          : take ? rated ? <p>Đã ghi nhận câu này.</p> : <p>Nghe lại bản ghi rồi tự so với câu mẫu nhé.</p>
          : <p>Nghe và lặp lại câu trên</p>}
        {take && (
          <span className="take-actions">
            <button className="btn outline" onClick={playMine}>{mine ? <Pause size={14} /> : <Play size={14} />} Bản ghi của bạn</button>
            {take.text === null && !rated && <button className="btn green" onClick={rate}><Check size={14} /> Tôi nói tốt rồi</button>}
          </span>
        )}
      </div>
      {take && <audio ref={audio} src={take.url} onPlay={() => setMine(true)} onPause={() => setMine(false)} onEnded={() => setMine(false)} />}

      <div className="word-boxes heard">
        {words.filter((w) => w.from >= 0).map((w) => (
          <span key={w.from} className="word-box" lang="zh-CN">
            <span>{[...w.text].map((c, i) => result
              ? <span key={i} className={result.marks[w.from + i] ? 'good' : 'bad'}>{c}</span>
              : <span key={i}>•</span>)}</span>
          </span>
        ))}
      </div>

      {player.problem && <p className="error">{player.problem}</p>}
      <div className="transport">
        <button className="icon-btn" aria-label="Câu trước" disabled={index === 0} onClick={() => onMove(index - 1)}><SkipBack size={18} /></button>
        <button className="icon-btn" aria-label="Nghe lại từ đầu câu" disabled={busy || !player.available} onClick={replay}><RotateCcw size={17} /></button>
        <button className="play square" aria-label={player.playing ? 'Dừng' : 'Nghe mẫu'} disabled={busy || !player.available} onClick={listen}>
          {player.playing ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <SpeedPicker value={speed} onChange={onSpeed} />
      </div>

      <div className="row end work-foot">
        <button className="btn big gray" onClick={onNext}>{isLast ? 'Hoàn thành' : 'Tiếp theo'} <ArrowRight size={16} /></button>
      </div>
      <p className="privacy">
        Bản ghi chỉ nằm trên máy bạn và mất khi chuyển câu.
        {options.scoring ? ' Khi bật chấm điểm, trình duyệt có thể gửi giọng nói tới dịch vụ nhận diện của hãng (Chrome dùng Google).'
          : !canRecognize && ' Trình duyệt này không hỗ trợ chấm điểm tự động; hãy dùng Chrome hoặc Edge nếu cần.'}
      </p>
    </div>
  )
}

export default function ShadowingWork(props: Props) {
  const [saved, change] = useDeviceSettings()
  const options = { ...saved, scoring: saved.scoring && canRecognize }
  return (
    <Exercise key={`${props.index}-${props.span}`} {...props} options={options}
      toggle={(k) => change({ [k]: !options[k] })} />
  )
}
