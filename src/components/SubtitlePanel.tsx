import { useEffect, useRef, useState } from 'react'
import { Captions, Check, ChevronRight, RotateCcw, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { lengthOf, nearestLessons } from '../custom'
import { useDeviceSettings } from '../device-settings'
import type { Lesson } from '../lessons'
import { hskText } from '../scenarios'
import { isHanzi } from '../speech'
import { isPassed, type LessonScores, type Mode } from '../store'
import type { Sentence } from '../transcripts'
import Cover from './Cover'
import LessonSource from './LessonSource'
import Toggle from './Toggle'

type Props = {
  lesson: Lesson; mode: Mode; sentences: Sentence[]; scores: LessonScores; index: number
  onSelect: (i: number) => void; onReplay: () => void
  /** Without suggesting other lessons. */
  alone?: boolean
}

function Boxes({ text }: { text: string }) {
  return <>{[...text].map((c, i) => (isHanzi(c) ? <i key={i} className="box" /> : <span key={i}>{c}</span>))}</>
}

export default function SubtitlePanel({ lesson, mode, sentences, scores, index, onSelect, onReplay, alone }: Props) {
  const [tab, setTab] = useState<'subs' | 'more'>('subs')
  const [{ subtitles: show }, change] = useDeviceSettings()
  const panel = useRef<HTMLDivElement>(null)
  const passed = sentences.filter((_, i) => isPassed(scores[i])).length
  const percent = Math.round((passed / sentences.length) * 100)

  // Scroll only inside the subtitle panel, not the whole page.
  useEffect(() => {
    const p = panel.current!
    const li = p.querySelector<HTMLElement>('[aria-current]')
    if (!li || p.scrollHeight <= p.clientHeight) return
    const top = li.getBoundingClientRect().top - p.getBoundingClientRect().top
    if (top < 150 || top + li.offsetHeight > p.clientHeight) p.scrollTop += top - 170
  }, [index, tab])

  const masked = (i: number) => (mode === 'shadowing' ? !show : i === index || scores[i] === undefined)

  return (
    <aside className="subs" ref={panel}>
      <div className="subs-top">
        <div className="tabs" role="group" aria-label="Nội dung bên cạnh">
          <button aria-pressed={tab === 'subs'} onClick={() => setTab('subs')}><Captions size={16} /> Phụ đề</button>
          {!alone && <button aria-pressed={tab === 'more'} onClick={() => setTab('more')}><Sparkles size={16} /> Gợi ý bài học</button>}
        </div>
        {tab === 'subs' && (
          <>
            <div className="row between"><span>{passed}/{sentences.length}</span><Toggle label="Hiện" checked={show} onChange={(subtitles) => change({ subtitles })} /></div>
            <div className="row between"><span>Tiến độ</span><b>{percent}%</b></div>
            <progress max={100} value={percent} aria-label="Tiến độ bài học" />
          </>
        )}
      </div>

      {tab === 'subs' ? (
        <ol className="lines">
          {sentences.map((s, i) => {
            const current = i === index
            const score = scores[i]
            return (
              <li key={i} aria-current={current ? 'step' : undefined}>
                <button className="line" onClick={() => onSelect(i)} aria-label={`Câu ${i + 1}`}>
                  <span className={`dot ${isPassed(score) ? 'passed' : ''}`}>{isPassed(score) && <Check size={12} strokeWidth={3} />}</span>
                  <span className="line-main">
                    <span className="line-meta">
                      <b>#{i + 1}</b> <small>{s.pinyin.length} 字</small>
                      {current && <em>Đang học</em>}
                      {typeof score === 'number' && <small className={isPassed(score) ? 'good' : 'low'}>{score}%</small>}
                    </span>
                    {(show || mode === 'shadowing') && (
                      <span className="line-text" lang="zh-CN">{masked(i) ? <Boxes text={s.hanzi} /> : s.hanzi}</span>
                    )}
                  </span>
                </button>
                {current && (
                  <span className="line-actions">
                    <button className="icon-btn" aria-label="Nghe lại câu này" onClick={onReplay}><RotateCcw size={15} /></button>
                    <button className="icon-btn" aria-label="Sang câu sau" disabled={i === sentences.length - 1} onClick={() => onSelect(i + 1)}><ChevronRight size={18} /></button>
                  </span>
                )}
              </li>
            )
          })}
        </ol>
      ) : (
        <ul className="more-lessons">
          {nearestLessons(lesson).slice(0, 5).map((l) => (
            <li key={l.id}>
              <Link to={`/${mode}/${l.id}`}>
                <Cover {...l} />
                <span><strong>{l.title}</strong><small>{hskText(l.hsk)} · {lengthOf(l.id)} câu</small></span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {tab === 'subs' && <LessonSource {...lesson} />}
    </aside>
  )
}
