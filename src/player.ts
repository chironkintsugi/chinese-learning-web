import { useCallback, useEffect, useRef, useState } from 'react'
import type { Lesson } from './lessons'
import { useMandarinVoice, useSpeaker } from './speech'
import type { Sentence } from './transcripts'

let api: Promise<any> | null = null
export function loadYouTube() {
  api ??= new Promise((resolve, reject) => {
    const w = window as any
    w.onYouTubeIframeAPIReady = () => resolve(w.YT)
    const s = document.createElement('script')
    s.src = 'https://www.youtube.com/iframe_api'
    s.onerror = () => {
      api = null
      reject(new Error('youtube'))
    }
    document.head.append(s)
  })
  return api
}

/**
 * Plays sentence by sentence. Lessons with a youtubeId and full timestamps play the matching video segment;
 * the rest use the browser's speech synthesis, and so does a video that cannot be played.
 */
export function usePlayer(lesson: Lesson, sentences: Sentence[], rate: number, loop: boolean, onPlayed: (seconds: number) => void) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const timed = !!lesson.youtubeId && sentences.every((s) => s.start !== undefined && s.end !== undefined && s.end > s.start)
  const isVideo = timed && status !== 'error'
  const holder = useRef<HTMLDivElement>(null)
  const yt = useRef<any>(null)
  const range = useRef<{ from: number; to: number } | null>(null)
  const timer = useRef(0)
  const latest = useRef({ rate, loop, onPlayed })
  latest.current = { rate, loop, onPlayed }

  const [running, setRunning] = useState(false)
  const [clock, setClock] = useState({ time: 0, duration: 0 })
  const hasVoice = useMandarinVoice()

  const again = useRef(() => {})
  const { speaking, speak, stop: stopSpeaking } = useSpeaker((seconds) => {
    latest.current.onPlayed(seconds)
    if (latest.current.loop) timer.current = window.setTimeout(() => again.current(), 600)
  })

  const play = useCallback((from: number, to = from) => {
    clearTimeout(timer.current)
    again.current = () => play(from, to)
    if (isVideo) {
      if (!yt.current) return
      range.current = { from, to }
      yt.current.setPlaybackRate(latest.current.rate)
      yt.current.seekTo(sentences[from].start, true)
      yt.current.playVideo()
    } else speak(sentences.slice(from, to + 1).map((s) => s.hanzi).join(''), latest.current.rate)
  }, [isVideo, sentences, speak])

  const stop = useCallback(() => {
    clearTimeout(timer.current)
    range.current = null
    yt.current?.pauseVideo()
    stopSpeaking()
  }, [stopSpeaking])

  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => { yt.current?.setPlaybackRate(rate) }, [rate])

  useEffect(() => {
    if (!isVideo) return
    let disposed = false
    let player: any
    const el = document.createElement('div')
    const host = holder.current!
    host.append(el)
    loadYouTube().then((YT) => {
      if (disposed) return
      player = new YT.Player(el, {
        width: '100%', height: '100%', videoId: lesson.youtubeId,
        playerVars: { playsinline: 1, rel: 0 },
        events: {
          onReady: () => {
            if (disposed) return
            yt.current = player
            setStatus('ready')
          },
          onStateChange: (e: { data: number }) => !disposed && setRunning(e.data === 1),
          onError: () => !disposed && setStatus('error'),
        },
      })
    }, () => !disposed && setStatus('error'))

    const tick = setInterval(() => {
      const p = yt.current
      if (!p) return
      const time = p.getCurrentTime()
      setClock({ time, duration: p.getDuration() })
      const r = range.current
      if (!r || p.getPlayerState() !== 1 || time < sentences[r.to].end!) return
      const length = sentences[r.to].end! - sentences[r.from].start!
      latest.current.onPlayed(length / latest.current.rate)
      if (latest.current.loop) p.seekTo(sentences[r.from].start, true)
      else {
        range.current = null
        p.pauseVideo()
      }
    }, 100)

    return () => {
      disposed = true
      clearInterval(tick)
      yt.current = null
      player?.destroy?.()
      host.textContent = ''
    }
  }, [isVideo, lesson.youtubeId, sentences])

  return {
    isVideo, holder, play, stop, clock,
    playing: isVideo ? running : speaking,
    available: isVideo ? status === 'ready' : hasVoice !== false,
    problem: isVideo ? ''
      : timed && hasVoice !== false ? 'Không phát được video YouTube này, nên câu được đọc bằng giọng của máy.'
      : timed ? 'Không phát được video YouTube này, và máy chưa có giọng đọc tiếng Trung để đọc thay.'
      : hasVoice === false ? 'Máy chưa có giọng đọc tiếng Trung. Hãy mở bằng Chrome hoặc Edge, hoặc cài gói giọng nói tiếng Trung.' : '',
  }
}
export type Player = ReturnType<typeof usePlayer>
