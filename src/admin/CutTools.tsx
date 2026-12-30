import { useEffect, useState } from 'react'
import { ArrowRightFromLine, ArrowRightToLine, Combine, Pause, Play, Redo2, SeparatorVertical, Undo2, Volume2 } from 'lucide-react'
import { locale } from '../i18n'
import { STEP } from './cutting'
import { clock } from './lesson-text'
import type { Cutting } from './use-cutting'
import type { Preview } from './use-preview'

/** Where the video stands. */
function Now({ now }: { now: Preview['now'] }) {
  const [time, setTime] = useState(0)
  useEffect(() => {
    const tick = setInterval(() => setTime(Math.floor((now() ?? 0) * 10) / 10), 100)
    return () => clearInterval(tick)
  }, [now])
  return <span className="staff-now" role="timer" aria-label="Video đang ở">{clock(time)}</span>
}

type Props = { cut: Cutting; preview: Preview; count: number; readOnly: boolean; fixed: boolean; hasVideo: boolean }
/** Stays in reach while the sentences scroll, and works on the one that was chosen last. */
export default function CutTools({ cut, preview, count, readOnly, fixed, hasVideo }: Props) {
  const { at } = cut
  const step = STEP.toLocaleString(locale)
  const time = (which: 'start' | 'end') => {
    const start = which === 'start'
    const keys = start ? 'Alt+' : 'Alt+Shift+'
    return (
      <div className="row">
        <button type="button" className="btn outline" aria-label={start ? 'Bắt đầu sớm hơn 0,1 giây' : 'Kết thúc sớm hơn 0,1 giây'} aria-keyshortcuts={`${keys},`} onClick={() => cut.move(which, -1)}>−{step}</button>
        <button type="button" className="btn outline grow" disabled={!preview.ready} aria-keyshortcuts={start ? 'Alt+[' : 'Alt+]'} onClick={() => cut.here(which)}>
          {start ? <ArrowRightFromLine size={14} /> : <ArrowRightToLine size={14} />} <span>{start ? 'Bắt đầu ở đây' : 'Kết thúc ở đây'}</span> <kbd translate="no">{start ? 'Alt+[' : 'Alt+]'}</kbd>
        </button>
        <button type="button" className="btn outline" aria-label={start ? 'Bắt đầu muộn hơn 0,1 giây' : 'Kết thúc muộn hơn 0,1 giây'} aria-keyshortcuts={`${keys}.`} onClick={() => cut.move(which, 1)}>+{step}</button>
      </div>
    )
  }
  return (
    <div className="staff-tools" role="group" aria-label="Công cụ cho câu đang chọn">
      <div className="row">
        <b>{`Câu ${at + 1} / ${count}`}</b>
        {hasVideo && <Now now={preview.now} />}
        {!readOnly && (
          <span className="staff-back">
            <button type="button" className="icon-btn" aria-label="Hoàn tác" title="Hoàn tác (Ctrl+Z)" disabled={!cut.canUndo} onClick={cut.undo}><Undo2 size={16} /></button>
            <button type="button" className="icon-btn" aria-label="Làm lại" title="Làm lại (Ctrl+Y)" disabled={!cut.canRedo} onClick={cut.redo}><Redo2 size={16} /></button>
          </span>
        )}
      </div>
      <div className="row">
        <button type="button" className="btn outline grow" aria-keyshortcuts="Alt+L" onClick={() => preview.play(at)}><Volume2 size={14} /> <span>Nghe câu</span> <kbd translate="no">Alt+L</kbd></button>
        <button type="button" className="btn outline grow" aria-keyshortcuts="Alt+K" onClick={() => preview.toggle(at)}>{preview.playing ? <Pause size={14} /> : <Play size={14} />} <span>{preview.playing ? 'Dừng' : 'Phát tiếp'}</span> <kbd translate="no">Alt+K</kbd></button>
      </div>
      {!readOnly && hasVideo && <>{time('start')}{time('end')}</>}
      {!readOnly && (
        <div className="row">
          <button type="button" className="btn outline grow" disabled={fixed || at >= count - 1} aria-keyshortcuts="Alt+J" onClick={cut.join}><Combine size={14} /> <span>Nối với câu sau</span> <kbd translate="no">Alt+J</kbd></button>
          <button type="button" className="btn outline grow" disabled={fixed} onClick={cut.split}><SeparatorVertical size={14} /> <span>Tách tại con trỏ</span> <kbd translate="no">Enter</kbd></button>
        </div>
      )}
      {cut.problem && <p className="error" role="alert">{cut.problem}</p>}
    </div>
  )
}
