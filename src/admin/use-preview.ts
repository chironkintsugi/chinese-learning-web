import { useCallback, useEffect, useRef, useState } from 'react'
import { useSpeaker } from '../speech'
import { seconds, timesFit, type LessonLine } from './lesson-text'

/** What is used of YouTube's player. */
export type VideoPlayer = { getCurrentTime: () => number; getPlayerState: () => number; seekTo: (seconds: number, load: boolean) => void; playVideo: () => void; pauseVideo: () => void }
const PLAYING = 1

/** Plays single sentences while their times are still being changed. Without a video the voice of the device reads them. */
export function usePreview(lines: LessonLine[]) {
  const video = useRef<VideoPlayer | null>(null)
  const latest = useRef(lines)
  latest.current = lines
  /** Where it stops. seen: the video has been before the end, so what it reports is no longer the place it came from. */
  const until = useRef<{ i: number; seen: boolean } | null>(null)
  const [ready, setReady] = useState(false)
  const [running, setRunning] = useState(false)
  const { speaking, speak, stop } = useSpeaker(() => {})

  /** Null when it is gone. */
  const setVideo = useCallback((player: VideoPlayer | null) => {
    video.current = player
    until.current = null
    setReady(!!player)
    setRunning(false)
    if (player) stop()
  }, [stop])

  useEffect(() => {
    if (!ready) return
    const tick = setInterval(() => {
      const on = video.current?.getPlayerState() === PLAYING
      setRunning(on)
      if (!on || !until.current) return
      const end = seconds(latest.current[until.current.i]?.end ?? '')
      if (end === null) until.current = null
      else if (video.current!.getCurrentTime() < end) until.current.seen = true
      else if (until.current.seen) {
        until.current = null
        video.current!.pauseVideo()
      }
    }, 50)
    return () => clearInterval(tick)
  }, [ready])

  /** From the start of the sentence to its end; without times, the video goes on from where it stands. */
  const play = useCallback((i: number) => {
    const line = latest.current[i]
    if (!line) return
    if (!video.current) return speak(line.hanzi, 1)
    const start = seconds(line.start)
    until.current = start !== null && timesFit(line) ? { i, seen: false } : null
    if (start !== null) video.current.seekTo(start, true)
    video.current.playVideo()
  }, [speak])
  /** Stops, or goes on past the end of the sentence. */
  const toggle = useCallback((i: number) => {
    const on = video.current ? video.current.getPlayerState() === PLAYING : speaking
    until.current = null
    if (!video.current) return on ? stop() : play(i)
    if (on) video.current.pauseVideo()
    else video.current.playVideo()
  }, [play, speaking, stop])
  const now = useCallback(() => video.current?.getCurrentTime() ?? null, [])

  return { ready, playing: ready ? running : speaking, setVideo, play, toggle, now }
}
export type Preview = ReturnType<typeof usePreview>
