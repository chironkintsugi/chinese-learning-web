import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Eye, EyeOff } from 'lucide-react'
import { useStore } from '../store'
import type { Sentence } from '../transcripts'
import { matchInput, toneOf, toWords, type Extra } from '../words'
import Toggle from './Toggle'

type Options = { auto: boolean; hideMeaning: boolean; tones: boolean; size: number }
type Props = { lessonId: string; index: number; sentence: Sentence; isLast: boolean; onNext: () => void; onListen: () => void }

function Exercise({ lessonId, index, sentence, isLast, onNext, onListen, options, setOptions }: Props & {
  options: Options; setOptions: (o: Partial<Options>) => void
}) {
  const { saveScore, addPractice } = useStore()
  const [value, setValue] = useState('')
  const [revealed, setRevealed] = useState<number[]>([])
  const input = useRef<HTMLInputElement>(null)
  const finished = useRef(false)
  const openedAt = useRef(performance.now())
  const autoTimer = useRef(0)
  const words = useMemo(() => toWords(sentence), [sentence])
  const chars = useMemo(() => words.filter((w) => w.from >= 0).flatMap((w) => [...w.text]), [words])

  const evaluate = (text: string, shown: number[]) => {
    const { hit, extras } = matchInput(text, sentence)
    const open = hit.map((h, i) => h || shown.includes(i))
    const typed = hit.filter((h, i) => h && !shown.includes(i)).length
    return { open, extras, typed, done: open.every(Boolean), score: Math.round((typed / hit.length) * 100) }
  }
  const state = evaluate(value, revealed)

  const save = (score: number) => {
    finished.current = true
    saveScore('dictation', lessonId, index, score)
    addPractice('dictation', Math.min(180, (performance.now() - openedAt.current) / 1000) / 60)
  }
  const update = (text: string, shown: number[]) => {
    setValue(text)
    setRevealed(shown)
    if (finished.current) return
    const r = evaluate(text, shown)
    if (!r.done) return
    save(r.score)
    if (options.auto && !isLast) autoTimer.current = window.setTimeout(onNext, 1800)
  }
  const reveal = (ids: number[]) => update(value, [...new Set([...revealed, ...ids.filter((i) => !state.open[i])])])
  const revealNext = () => {
    const i = state.open.indexOf(false)
    if (i >= 0) reveal([i])
    input.current?.focus()
  }
  const next = () => {
    if (!finished.current && value.trim()) save(state.score)
    onNext()
  }

  useEffect(() => {
    if (matchMedia('(hover: hover)').matches) input.current?.focus({ preventScroll: true })
    return () => clearTimeout(autoTimer.current)
  }, [])

  const extrasBetween = (from: number, to: number) =>
    state.extras.filter((x) => x.at >= from && x.at < to).map((x: Extra, i) => (
      <span key={`${x.at}-${i}`} className={`typed ${x.pending ? 'pending' : ''}`} lang="zh-CN">{x.text}</span>
    ))

  const actions = useRef({ revealNext, onListen })
  actions.current = { revealNext, onListen }
  useEffect(() => {
    let ctrlAlone = false // Ctrl pressed on its own, not Ctrl+C, Ctrl+V…
    const down = (e: KeyboardEvent) => {
      ctrlAlone = e.key === 'Control'
      if (e.altKey && e.code === 'KeyR') {
        e.preventDefault()
        actions.current.revealNext()
      }
    }
    const up = (e: KeyboardEvent) => {
      if (e.key === 'Control' && ctrlAlone) actions.current.onListen()
      ctrlAlone = false
    }
    const cancel = () => (ctrlAlone = false)
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('pointerdown', cancel)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('pointerdown', cancel)
    }
  }, [])

  return (
    <div className="work dictation" style={{ '--size': `${18 + options.size * 3}px` } as React.CSSProperties}>
      <div className="work-bar">
        <span className="nth">#{index + 1}</span>
        <span className="muted">{state.open.filter(Boolean).length}/{chars.length} ký tự</span>
        <span className="muted keys"><kbd>Enter</kbd> sang câu tiếp <kbd>Ctrl</kbd> nghe lại</span>
        <span className="work-options">
          <span className="sizes">
            <button aria-label="Chữ nhỏ hơn" disabled={options.size <= 0} onClick={() => setOptions({ size: options.size - 1 })}>-A</button>
            <button aria-label="Chữ lớn hơn" disabled={options.size >= 4} onClick={() => setOptions({ size: options.size + 1 })}>+A</button>
          </span>
          <Toggle label="Tự động tiếp" checked={options.auto} onChange={(auto) => setOptions({ auto })} />
          <Toggle label="Ẩn dịch" checked={options.hideMeaning} onChange={(hideMeaning) => setOptions({ hideMeaning })} />
          <Toggle label="Màu thanh điệu" checked={options.tones} onChange={(tones) => setOptions({ tones })} />
        </span>
      </div>

      <input
        ref={input} className={`dictation-input ${state.done ? 'done' : ''}`} value={value}
        placeholder="Gõ pinyin hoặc Hán tự..." aria-label="Gõ câu bạn nghe được"
        autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
        onChange={(e) => update(e.target.value, revealed)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
            e.preventDefault()
            next()
          }
        }}
      />
      <p className="sr-only" role="status">{state.extras.some((x) => !x.pending) && `Chưa đúng: ${state.extras.filter((x) => !x.pending).map((x) => x.text).join(', ')}`}</p>

      <div className="row between muted reveal-row">
        <span><Eye size={14} /> Nhấn để xem</span>
        <button onClick={() => reveal(chars.map((_, i) => i))} disabled={state.done}><EyeOff size={14} /> Hiện tất cả</button>
      </div>
      <div className="word-boxes">
        {words.filter((w) => w.from >= 0).map((w) => {
          const ids = w.pinyin.map((_, i) => w.from + i)
          const open = ids.every((i) => state.open[i])
          return (
            <Fragment key={w.from}>
            {extrasBetween(w.from, w.from + ids.length)}
            <button className={`word-box ${open ? 'open' : ''}`} disabled={open} onClick={() => reveal(ids)}
              aria-label={open ? `${w.text} ${w.pinyin.join(' ')}` : `Xem từ gồm ${ids.length} chữ`}>
              <small>{open && w.pinyin.join(' ')}</small>
              <span lang="zh-CN">
                {[...w.text].map((c, i) => (
                  <span key={i} className={[
                    options.tones && state.open[ids[i]] ? `tone-${toneOf(w.pinyin[i])}` : '',
                    revealed.includes(ids[i]) ? 'peeked' : '',
                  ].join(' ')}>{state.open[ids[i]] ? c : '•'}</span>
                ))}
              </span>
            </button>
            </Fragment>
          )
        })}
        {extrasBetween(chars.length, Infinity)}
      </div>

      {state.done && (
        <div className="answer">
          <strong className={state.score >= 60 ? 'good' : 'low'}>{state.score}%</strong>
          <span lang="zh-CN">{sentence.hanzi}</span>
          {!options.hideMeaning && <p translate="no">{sentence.vi}</p>}
        </div>
      )}

      <div className="row between work-foot">
        <button className="btn big outline" onClick={revealNext} disabled={state.done}><Eye size={16} /> Xem ký tự <kbd>Alt+R</kbd></button>
        <button className="btn big gray" onClick={next}>{isLast ? 'Hoàn thành' : 'Tiếp theo'} <ArrowRight size={16} /> <kbd>↵</kbd></button>
      </div>
    </div>
  )
}

export default function DictationWork(props: Props) {
  const [options, setOptions] = useState<Options>({ auto: false, hideMeaning: false, tones: false, size: 1 })
  return <Exercise key={props.index} {...props} options={options} setOptions={(o) => setOptions((x) => ({ ...x, ...o }))} />
}
