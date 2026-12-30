import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Info } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { LessonItem } from '@schinese/shared'
import { youtubeId } from '../custom'
import { loadYouTube } from '../player'
import { getLessonsWith, useAsk } from './api'
import type { VideoPlayer } from './use-preview'

/** The codes of YouTube's player. */
const reason = (code: number) => (code === 101 || code === 150 ? 'Chủ video không cho phát video này ở trang khác.'
  : code === 100 ? 'Không có video này, hoặc video để riêng tư.' : 'Chưa mở được video. Kiểm tra mạng và link rồi thử lại.')

/** Plays the video here, which is how to find out whether learners could watch it. */
type PreviewProps = { id: string; onProblem: (code: number) => void; onPlayer: (player: VideoPlayer | null) => void }
function Preview({ id, onProblem, onPlayer }: PreviewProps) {
  const holder = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const host = holder.current!
    const el = document.createElement('div')
    host.append(el)
    let live = true
    let player: (VideoPlayer & { destroy?: () => void }) | undefined
    loadYouTube().then((YT) => {
      if (live) player = new YT.Player(el, { width: '100%', height: '100%', videoId: id, playerVars: { playsinline: 1, rel: 0 }, events: {
        onReady: () => live && onPlayer(player!), onError: (e: { data: number }) => live && onProblem(e.data),
      } })
    }, () => live && onProblem(0))
    return () => {
      live = false
      onPlayer(null)
      player?.destroy?.()
      host.textContent = ''
    }
  }, [id, onProblem, onPlayer])
  return <div className="staff-video" ref={holder} />
}

/** Other lessons that use the video already. */
function useOthers(video: string | null, lesson: string) {
  const ask = useAsk()
  const [found, setFound] = useState<{ video: string; items: LessonItem[] } | null>(null)
  useEffect(() => {
    if (!video) return
    let live = true
    ask(getLessonsWith(video)).then(({ items }) => { if (live) setFound({ video, items }) }, () => {}) // only a hint
    return () => { live = false }
  }, [ask, video])
  return found?.video === video ? found.items.filter((l) => l.id !== lesson) : []
}

type Props = {
  lesson: string; link: string; readOnly: boolean; onChange: (link: string) => void
  onPlayer: (player: VideoPlayer | null) => void
  /** Stand beside the video, and stay in sight with it. */
  tools: ReactNode
}
/** The link to the video; without one, the voice of the device reads the sentences. */
export default function VideoPart({ lesson, link, readOnly, onChange, onPlayer, tools }: Props) {
  const id = youtubeId(link.trim())
  const [failed, setFailed] = useState<{ id: string; code: number } | null>(null)
  const onProblem = useRef((code: number) => { if (latest.current) setFailed({ id: latest.current, code }) })
  const latest = useRef(id)
  latest.current = id
  const others = useOthers(id, lesson)
  const wrong = !!link.trim() && !id
  const problem = failed && failed.id === id ? reason(failed.code) : ''
  return (
    <>
      <fieldset disabled={readOnly}>
        <label className="staff-field">Link YouTube (không bắt buộc)
          <input type="url" inputMode="url" aria-invalid={wrong} placeholder="https://www.youtube.com/watch?v=…" value={link} onChange={(e) => onChange(e.target.value)} />
        </label>
      </fieldset>
      {wrong && <p className="error">Link YouTube chưa đúng. Ví dụ: https://youtu.be/xxxxxxxxxxx</p>}
      {!link.trim() && <p className="muted small-text">Không có video thì giọng của máy đọc từng câu.</p>}
      {problem && (
        <div className="notice" role="alert"><Info size={16} /> <span className="grow"><span>{problem}</span> <span>Bài vẫn luyện được với giọng của máy.</span></span>
          {!readOnly && <button type="button" className="btn outline" onClick={() => onChange('')}>Bỏ video</button>}
        </div>
      )}
      {others.length > 0 && (
        <p className="notice"><Info size={16} /> <span><span>Video này đã có trong bài:</span> {others.slice(0, 3).map((l, i) => (
          <span key={l.id}>{i > 0 && ', '}<Link className="link" to={`/admin/lessons/${l.id}`}>{l.title ? <span translate="no">{l.title}</span> : 'Bài chưa có tiêu đề'}</Link></span>
        ))}</span></p>
      )}
      {(id || tools) && (
        <div className={tools ? 'staff-cut' : ''}>
          {id && !problem && <Preview key={id} id={id} onProblem={onProblem.current} onPlayer={onPlayer} />}
          {tools}
        </div>
      )}
    </>
  )
}
