import { useCallback, useEffect, useRef, useState } from 'react'

/* ---------- Model speech ---------- */

const isMandarin = (v: SpeechSynthesisVoice) => /^(zh|cmn)([-_](CN|Hans))?/i.test(v.lang) && !/HK|TW|yue/i.test(v.lang)

export type Gender = 'female' | 'male'
const MALE = /kangkang|yunxi|yunyang|yunjian|yunxia|yunfeng|yunhao|yunye|yunze|yunjie/i

function mandarinVoice(gender?: Gender) {
  const all = speechSynthesis.getVoices().filter(isMandarin)
  const wanted = gender ? all.filter((v) => MALE.test(v.name) === (gender === 'male')) : []
  const voices = wanted.length ? wanted : all
  return voices.find((v) => /natural|google/i.test(v.name)) ?? voices[0]
}

/** true/false once we know whether the device has a Chinese voice; null while loading. */
export function useMandarinVoice() {
  const [has, setHas] = useState<boolean | null>(null)
  useEffect(() => {
    if (!('speechSynthesis' in window)) return setHas(false)
    const check = () => {
      if (speechSynthesis.getVoices().length) setHas(!!mandarinVoice())
    }
    check()
    speechSynthesis.addEventListener('voiceschanged', check)
    const timer = setTimeout(() => setHas((h) => h ?? !!mandarinVoice()), 2500)
    return () => {
      speechSynthesis.removeEventListener('voiceschanged', check)
      clearTimeout(timer)
    }
  }, [])
  return has
}

/** onDone receives the number of seconds played. */
export function useSpeaker(onDone: (seconds: number) => void) {
  const [speaking, setSpeaking] = useState(false)
  const current = useRef<SpeechSynthesisUtterance | null>(null) // keep a reference so Chrome does not garbage-collect it too early
  const done = useRef(onDone)
  done.current = onDone

  const stop = useCallback(() => {
    current.current = null
    if ('speechSynthesis' in window) speechSynthesis.cancel()
    setSpeaking(false)
  }, [])

  const speak = useCallback((text: string, rate: number, gender?: Gender) => {
    if (!('speechSynthesis' in window)) return
    speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'zh-CN'
    u.rate = rate
    u.voice = mandarinVoice(gender) ?? null
    // No male voice on this device: lower the pitch of the available one
    if (gender === 'male' && !MALE.test(u.voice?.name ?? '')) u.pitch = 0.6
    let started = 0
    u.onstart = () => (started = performance.now())
    u.onend = u.onerror = () => {
      if (current.current !== u) return
      current.current = null
      setSpeaking(false)
      if (started) done.current((performance.now() - started) / 1000)
    }
    current.current = u
    setSpeaking(true)
    speechSynthesis.speak(u)
  }, [])

  useEffect(() => stop, [stop])
  return { speaking, speak, stop }
}

/* ---------- Recording + recognition ---------- */

type Recognition = {
  lang: string
  continuous: boolean
  interimResults: boolean
  start(): void
  stop(): void
  abort(): void
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: ((e: { error: string }) => void) | null
  onend: (() => void) | null
}
const RecognitionClass: (new () => Recognition) | undefined =
  (window as any).SpeechRecognition ?? (window as any).webkitSpeechRecognition

export const canRecognize = !!RecognitionClass

/** text: null means recognition was not possible (off, unsupported or service error). */
export type Take = { url: string; text: string | null; seconds: number }
export const MAX_SECONDS = 30

export function useRecorder(onTake: (t: Take) => void) {
  const [status, setStatus] = useState<'idle' | 'starting' | 'recording' | 'processing'>('idle')
  const [error, setError] = useState('')
  const stopRef = useRef<() => void>(() => {})
  const disposeRef = useRef<() => void>(() => {})
  const take = useRef(onTake)
  take.current = onTake

  useEffect(() => () => disposeRef.current(), [])

  const start = useCallback(async (recognize: boolean) => {
    let disposed = false
    let release = () => {}
    disposeRef.current = () => {
      disposed = true
      release()
    }
    setError('')
    setStatus('starting')

    let stream: MediaStream
    try {
      if (!navigator.mediaDevices || !window.MediaRecorder) throw new DOMException('', 'NotSupportedError')
      stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    } catch (e) {
      if (disposed) return
      const name = (e as DOMException).name
      setStatus('idle')
      setError(
        name === 'NotAllowedError' ? 'Bạn chưa cho phép dùng micro. Bấm biểu tượng cạnh thanh địa chỉ để cấp quyền rồi thử lại.'
        : name === 'NotFoundError' ? 'Không tìm thấy micro. Hãy cắm micro hoặc tai nghe rồi thử lại.'
        : 'Trình duyệt không mở được micro.',
      )
      return
    }
    const closeMic = () => stream.getTracks().forEach((t) => t.stop())
    if (disposed) return closeMic()

    const recorder = new MediaRecorder(stream)
    const chunks: Blob[] = []
    let text: string | null = null
    let recognition: Recognition | null = null
    let recognitionEnded = Promise.resolve()

    if (recognize && RecognitionClass) {
      const r = new RecognitionClass()
      recognition = r
      r.lang = 'zh-CN'
      r.continuous = true
      r.interimResults = true
      text = ''
      r.onresult = (e) => (text = Array.from(e.results, (x) => x[0].transcript).join(''))
      r.onerror = (e) => {
        if (e.error !== 'no-speech' && e.error !== 'aborted') text = text || null
      }
      recognitionEnded = new Promise((resolve) => (r.onend = () => resolve()))
      try {
        r.start()
      } catch {
        recognition = null
        text = null
        recognitionEnded = Promise.resolve()
      }
    }

    const startedAt = performance.now()
    let seconds = 0
    const stop = () => {
      if (recorder.state !== 'recording') return
      seconds = (performance.now() - startedAt) / 1000
      clearTimeout(limit)
      setStatus('processing')
      recorder.stop()
      recognition?.stop()
    }
    const limit = setTimeout(stop, MAX_SECONDS * 1000)
    stopRef.current = stop
    release = () => {
      clearTimeout(limit)
      recognition?.abort()
      if (recorder.state !== 'inactive') recorder.stop()
      closeMic()
    }

    recorder.ondataavailable = (e) => chunks.push(e.data)
    recorder.onstop = async () => {
      closeMic()
      await Promise.race([recognitionEnded, new Promise((r) => setTimeout(r, 3000))])
      if (disposed) return
      setStatus('idle')
      take.current({ url: URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType })), text, seconds })
    }
    recorder.start()
    setStatus('recording')
  }, [])

  return { status, error, start, stop: () => stopRef.current() }
}

/* ---------- Scoring ---------- */

export const isHanzi = (c: string) => /\p{Script=Han}/u.test(c)

// Homophones that recognizers often mix up: not counted as mispronounced.
const SAME: Record<string, string> = { 她: '他', 它: '他', 得: '的', 地: '的', 哪: '那', 做: '作', 您: '你' }
const DIGITS = '零一二三四五六七八九'

function numberToHanzi(n: number): string {
  if (n < 10) return DIGITS[n]
  if (n < 100) return (n < 20 ? '' : DIGITS[Math.floor(n / 10)]) + '十' + (n % 10 ? DIGITS[n % 10] : '')
  return [...String(n)].map((d) => DIGITS[+d]).join('')
}

const normalize = (s: string) =>
  [...s.replace(/\d+/g, (d) => numberToHanzi(+d))].filter(isHanzi).map((c) => SAME[c] ?? c)

/** Compares the model sentence with the recognized one by longest common subsequence; returns right/wrong for each Chinese character. */
export function compare(target: string, heard: string) {
  const a = normalize(target)
  const b = normalize(heard)
  const L = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0))
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1])

  const marks = a.map(() => false)
  for (let i = 0, j = 0; i < a.length && j < b.length; ) {
    if (a[i] === b[j]) {
      marks[i++] = true
      j++
    } else if (L[i + 1][j] >= L[i][j + 1]) i++
    else j++
  }
  return { marks, score: a.length ? Math.round((L[0][0] / a.length) * 100) : 0 }
}
