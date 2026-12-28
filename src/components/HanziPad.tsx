import { useEffect, useRef, useState } from 'react'
import { Play, RotateCcw } from 'lucide-react'
import type HanziWriter from 'hanzi-writer'
import { loadStrokes, type Written } from '../strokes'

const SIZE = 280
const COLORS = { strokeColor: '--text', outlineColor: '--g-333', drawingColor: '--ink-60a5fa', highlightColor: '--ink-60a5fa', highlightCompleteColor: '--green-ink' } as const

/** The library needs plain numbers instead of tokens. */
function colorsOf(el: HTMLElement) {
  const read = (token: string) => {
    el.style.color = `var(${token})`
    return getComputedStyle(el).color
  }
  const all = Object.fromEntries(Object.entries(COLORS).map(([k, token]) => [k, read(token)])) as Record<keyof typeof COLORS, string>
  el.style.color = ''
  return all
}

type Props = {
  char: string
  /** Shows the character faintly, to trace it. */
  outline: boolean
  onDone: (w: Written) => void
  /** Offered when nobody can say how the character is written. */
  onSkip?: () => void
}

/** A square to write one character in; every stroke is checked. Give it a key to start over with another character. */
export default function HanziPad({ char, outline, onDone, onSkip }: Props) {
  const holder = useRef<HTMLDivElement>(null)
  const writer = useRef<HanziWriter | null>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'missing' | 'failed'>('loading')
  const [attempt, setAttempt] = useState(0)
  const [strokes, setStrokes] = useState({ done: 0, all: 0 })
  const helped = useRef(false)
  const latest = useRef({ outline, onDone })
  latest.current = { outline, onDone }

  const quiz = useRef((w: HanziWriter, all: number) => {
    setStrokes({ done: 0, all })
    void w.quiz({
      showHintAfterMisses: 3,
      onCorrectStroke: (s) => setStrokes({ done: s.strokeNum + 1, all }),
      onComplete: ({ totalMistakes }) => latest.current.onDone({ mistakes: totalMistakes, strokes: all, helped: helped.current }),
    })
  })

  useEffect(() => {
    let live = true
    const el = holder.current!
    setStatus('loading')
    helped.current = false
    Promise.all([loadStrokes(char), import('hanzi-writer')]).then(([data, { default: Writer }]) => {
      if (!live) return
      if (!data) return setStatus('missing')
      const w = Writer.create(el, char, {
        width: SIZE, height: SIZE, padding: 12, showCharacter: false, showOutline: latest.current.outline, drawingWidth: 14,
        delayBetweenStrokes: 200, charDataLoader: () => data, ...colorsOf(el),
      })
      writer.current = w
      setStatus('ready')
      quiz.current(w, data.strokes.length)
    }).catch(() => live && setStatus('failed'))
    const theme = new MutationObserver(() => {
      for (const [name, color] of Object.entries(colorsOf(el))) void writer.current?.updateColor(name as keyof typeof COLORS, color, { duration: 0 })
    })
    theme.observe(document.documentElement, { attributeFilter: ['data-theme'] })
    return () => {
      live = false
      theme.disconnect()
      writer.current?.cancelQuiz()
      writer.current = null
      el.replaceChildren()
    }
  }, [char, attempt])

  useEffect(() => {
    if (outline) void writer.current?.showOutline({ duration: 0 })
    else void writer.current?.hideOutline({ duration: 0 })
  }, [outline])

  const again = () => writer.current && quiz.current(writer.current, strokes.all)
  const demonstrate = () => {
    const w = writer.current
    if (!w) return
    helped.current = true
    w.cancelQuiz()
    setStrokes({ ...strokes, done: 0 })
    // Cancelled when it is asked for again, or when the learner goes on writing
    void w.animateCharacter({ onComplete: ({ canceled }) => { if (!canceled && writer.current === w) quiz.current(w, strokes.all) } })
  }

  return (
    <div className="pad">
      <div className="pad-sheet" role="img" aria-label="Ô viết chữ" aria-busy={status === 'loading'}>
        <div ref={holder} lang="zh-CN" />
        {status === 'missing' && <p>Chưa có dữ liệu nét của chữ này.</p>}
        {status === 'failed' && <p className="error" role="alert">Không tải được nét chữ. Hãy kiểm tra mạng rồi thử lại.</p>}
      </div>
      <div className="row pad-actions">
        {status === 'failed' ? <button className="btn outline" onClick={() => setAttempt(attempt + 1)}>Thử lại</button>
          : status === 'missing' ? onSkip && <button className="btn outline" onClick={onSkip}>Bỏ qua chữ này</button> : (
            <>
              <button className="btn outline" disabled={status !== 'ready'} onClick={demonstrate}><Play size={14} /> Xem thứ tự nét</button>
              <button className="btn outline" disabled={status !== 'ready'} onClick={again}><RotateCcw size={14} /> Viết lại</button>
              {strokes.all > 0 && <small>{`Nét ${strokes.done}/${strokes.all}`}</small>}
            </>
          )}
      </div>
    </div>
  )
}
