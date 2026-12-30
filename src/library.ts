import { useEffect, useSyncExternalStore } from 'react'
import type { PublishedLesson } from '@schinese/shared'
import { useAccount } from './account'
import { ApiFailure, getLibrary, getSentences } from './api'
import { registerPublished } from './custom'
import type { Lesson } from './lessons'
import { TRANSCRIPTS, type Sentence } from './transcripts'

/**
 * Lessons that staff have published. They stand among those of the app in LESSONS and CATEGORIES; components that read
 * these call useLibrary(), so that they are drawn again when the list changes. The sentences come when a lesson is opened.
 */
const KEY = 'clw:lessons'
/** An open tab asks again when somebody comes back to it after this time. */
const OLD = 10 * 60_000

/** loading: nobody has answered since the page was loaded, so the list may be an old one. */
export type LibraryStatus = 'loading' | 'ready' | 'failed'
let now: { status: LibraryStatus } = { status: 'loading' }
let known = ''
let askedAt = 0
let running: Promise<void> | null = null
const listeners = new Set<() => void>()

function take(items: PublishedLesson[]) {
  const text = JSON.stringify(items)
  if (text === known) return
  registerPublished(items)
  known = text
}
/** What this browser saw last, so that the lessons are there without a connection too. */
function remembered(): PublishedLesson[] {
  try {
    const items = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    const whole = (l: Partial<PublishedLesson> | null) =>
      [l?.id, l?.title, l?.cover, l?.emoji, l?.youtubeId, l?.source, l?.sourceUrl, l?.category].every((x) => typeof x === 'string') && [l?.level, l?.minutes, l?.length, l?.version].every(Number.isInteger)
    return Array.isArray(items) && items.every(whole) ? items : []
  } catch {
    return []
  }
}
take(remembered())

function tell(status: LibraryStatus) {
  now = { status }
  listeners.forEach((f) => f())
}

/** Asks for the list; also after publishing in the admin area. */
export function refreshLibrary(): Promise<void> {
  askedAt = Date.now()
  return running ??= getLibrary().then(({ items }) => {
    take(items)
    try { localStorage.setItem(KEY, known) } catch {}
    tell('ready')
  }, () => tell(now.status === 'ready' ? 'ready' : 'failed')).finally(() => { running = null })
}

const subscribe = (f: () => void) => {
  listeners.add(f)
  return () => { listeners.delete(f) }
}
export const useLibrary = () => useSyncExternalStore(subscribe, () => now)

/** Keeps the list up to date while somebody is signed in. */
export function useLibraryUpdates() {
  const { user, confirmed } = useAccount()
  const userId = confirmed ? user?.id : undefined
  useEffect(() => {
    if (!userId) return
    void refreshLibrary()
    const again = () => { if (!document.hidden && (now.status === 'failed' || Date.now() - askedAt > OLD)) void refreshLibrary() }
    document.addEventListener('visibilitychange', again)
    window.addEventListener('online', again)
    return () => {
      document.removeEventListener('visibilitychange', again)
      window.removeEventListener('online', again)
    }
  }, [userId])
}

/** Sentences of published lessons that were opened since the page was loaded. The browser keeps them longer, see the header of the server's answer. */
const opened = new Map<string, Sentence[]>()
const key = ({ id, version }: Lesson) => `${id} ${version}`
export const openedSentences = (lesson: Lesson) => opened.get(key(lesson))

/** Answers null when the lesson is no longer there. Without a connection, a changed lesson of the app is the one that ships: its sentences have the same places. */
export async function fetchSentences(lesson: Lesson): Promise<Sentence[] | null> {
  try {
    const { version, sentences } = await getSentences(lesson.id, lesson.version!)
    opened.set(key(lesson), sentences)
    if (version !== lesson.version) void refreshLibrary()
    return sentences
  } catch (e) {
    if (!(e instanceof ApiFailure && e.code === 'no_lesson')) {
      if (Object.hasOwn(TRANSCRIPTS, lesson.id)) return TRANSCRIPTS[lesson.id]
      throw e
    }
    await refreshLibrary()
    return null
  }
}
