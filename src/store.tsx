import { better, isPassed, type Profile as AccountProfile, type ProfileChange } from '@schinese/shared'
import { useAccount } from './account'
import { ApiFailure, postSync } from './api'
import { tr } from './i18n'
import { registerLesson, unregisterLesson, type CustomLesson } from './custom'
import { TRANSCRIPTS } from './transcripts'
import type { Scenario } from './scenarios'
import { renameIds } from './renamed-ids'
import { EMPTY_CARD, review, type Card, type Rating } from './srs'
import { addBackup, forgetLocal, prepare, receive, startSync, SYNC_KEY, track, type Local, type Sync } from './sync'
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'

export { isPassed }
export { PASS_SCORE } from '@schinese/shared'

export type Skill = 'dictation' | 'shadowing' | 'vocab' | 'speaking'
/** lesson: present when the user attached subtitles, which makes the video a practice lesson. */
export type Video = { id: string; title: string; lesson?: CustomLesson; updatedAt?: number }
/** updatedAt and addedAt decide between devices, see docs/specs/accounts-and-sync.md. Old data has none. */
export type SavedWord = { id: string; pinyin: string; vi: string; addedAt?: number; updatedAt?: number }
export type WordList = { id: string; name: string; words: SavedWord[]; updatedAt?: number }
/** Without updatedAt it is from before profiles were part of the account; see shownProfile(). email is no longer used. */
export type Profile = { first: string; last: string; email: string; avatar: string; updatedAt?: number }

/** Best score by sentence index; null = self-assessed as passed. */
export type LessonScores = Record<number, number | null>
type Progress = Record<string, LessonScores>
export type Mode = 'dictation' | 'shadowing'

/** A finished speaking session. used/total: number of hint words used. */
export type Talk = {
  id: string; scenarioId: string; title: string; partner: string; at: number
  used: number; total: number; lines: { me: boolean; text: string }[]
}

export type State = {
  checkins: string[] // yyyy-mm-dd
  minutes: Record<string, Partial<Record<Skill, number>>> // by day
  lists: WordList[]
  videos: Video[]
  favorites: string[] // lesson ids
  dictation: Progress
  shadowing: Progress
  cards: Record<string, Card> // review schedule by word
  talks: Talk[]
  scenarios: Scenario[] // user-created scenarios
  best: Record<string, number> // high score of each game
  skipClozeIntro: boolean
  profile: Profile
  premiumUntil: number // 0: free plan
}

export const KEY = 'chinese-learning-web:v1'
const EMPTY: State = {
  checkins: [], minutes: {}, lists: [], videos: [], favorites: [], dictation: {}, shadowing: {}, cards: {}, talks: [], scenarios: [], best: {}, skipClozeIntro: false,
  profile: { first: '', last: '', email: '', avatar: '' }, premiumUntil: 0,
}
export const XP_PER_CHECKIN = 10
export const XP_PER_LEVEL = 100
export const XP_PER_MINUTE = 2
export const FREE_WORDS = 50
export const FREE_VIDEOS = 3

export function practiceStats(all: Progress) {
  const lessons = Object.entries(all).filter(([id]) => id in TRANSCRIPTS)
  const completed = lessons.filter(([id, s]) => TRANSCRIPTS[id].every((_, i) => isPassed(s[i]))).length
  const scores = lessons.flatMap(([, s]) => Object.values(s)).filter((s) => s !== null)
  return {
    completed,
    active: lessons.length - completed,
    average: scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0,
  }
}

/** XP for one day of practice: rounded per skill to match the charts. */
export const practiceXp = (m: Partial<Record<Skill, number>>) =>
  Object.values(m).reduce((n, v) => n + Math.round(v * XP_PER_MINUTE), 0)

export const dayKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export const addDays = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)

/** Old entries have no times. Small numbers keep their order, newest first, and lose against every real time. */
const inOrder = <T extends object>(all: T[], field: keyof T): T[] =>
  all.map((x, i) => (x && x[field] === undefined ? { ...x, [field]: all.length - i } : x))

/** Accepts only fields of the right type, so old data or a broken import cannot crash the app. */
function clean(data: unknown): State {
  const out = { ...EMPTY } as Record<string, unknown>
  const from = (data ?? {}) as Record<string, unknown>
  for (const [k, v] of Object.entries(EMPTY)) {
    const x = from[k]
    if (x !== null && x !== undefined && typeof x === typeof v && Array.isArray(x) === Array.isArray(v)) out[k] = x
  }
  const s = renameIds(out as State)
  const profile = { ...EMPTY.profile, ...s.profile }
  // Older versions gave everybody this sample name; untouched, it is nobody's
  const sample = profile.first === 'Richard' && profile.last === 'Nguyen' && !profile.email && !profile.avatar
  return {
    ...s, profile: sample ? EMPTY.profile : profile,
    videos: inOrder(s.videos, 'updatedAt'), scenarios: inOrder(s.scenarios, 'updatedAt'),
    lists: s.lists.map((l) => (Array.isArray(l?.words) ? { ...l, words: inOrder(l.words, 'addedAt') } : l)),
  }
}

function load(): State {
  let s = EMPTY
  try {
    s = clean(JSON.parse(localStorage.getItem(KEY) ?? '{}'))
  } catch {}
  return s
}

function loadLocal(): Local {
  const state = load()
  try {
    const sync: Sync = JSON.parse(localStorage.getItem(SYNC_KEY)!)
    if (typeof sync.deviceId === 'string' && typeof sync.since === 'number' && sync.own && sync.pending) return { state, sync }
  } catch {}
  return { state, sync: startSync(state) }
}

/** Unsent changes of somebody who used this browser before; sent when they sign in here again. */
const unsentKey = (userId: string) => `clw:unsent:${userId}`

/** The data of one person never goes into the account of another. */
function switchUser(old: Local, userId: string): Local {
  try {
    if (Object.keys(old.sync.pending).length) localStorage.setItem(unsentKey(old.sync.userId!), JSON.stringify(old))
    const mine = JSON.parse(localStorage.getItem(unsentKey(userId)) ?? 'null')
    localStorage.removeItem(unsentKey(userId))
    if (mine) return { state: clean(mine.state), sync: mine.sync }
  } catch {}
  return { state: EMPTY, sync: startSync(EMPTY, userId) }
}

/** Makes the lessons of added videos known to the lesson library, and those of removed ones unknown. */
function registerVideos(before: Video[], after: Video[]) {
  if (before === after) return
  for (const { lesson } of before) if (lesson && !after.some((v) => v.lesson === lesson)) unregisterLesson(lesson.id)
  for (const { lesson } of after) if (lesson && !before.some((v) => v.lesson === lesson)) registerLesson(lesson)
}

/** Longest check-in streak so far. */
function longestStreak(checkins: string[]) {
  const days = new Set(checkins)
  let best = 0
  for (const day of days) {
    const [y, m, d] = day.split('-').map(Number)
    let date = new Date(y, m - 1, d)
    if (days.has(dayKey(addDays(date, -1)))) continue
    let n = 0
    for (; days.has(dayKey(date)); date = addDays(date, 1)) n++
    best = Math.max(best, n)
  }
  return best
}

/** Current streak; if today is not checked in yet, the streak up to yesterday still counts. */
function countStreak(checkins: string[]) {
  const days = new Set(checkins)
  let day = new Date()
  if (!days.has(dayKey(day))) day = addDays(day, -1)
  let n = 0
  while (days.has(dayKey(day))) {
    n++
    day = addDays(day, -1)
  }
  return n
}

/**
 * What to show as the learner's name and picture. The synced profile decides. Before the first sync it is the one saved
 * in the account, then the one typed into this browser earlier, and then the name from Google.
 */
export function shownProfile(account: AccountProfile | undefined, local: Profile) {
  if (local.updatedAt !== undefined) return { first: local.first, last: local.last, avatar: local.avatar }
  if (account?.saved) return { first: account.first, last: account.last, avatar: account.avatar }
  const { first, last } = local.first || local.last || !account ? local : account
  return { first, last, avatar: local.avatar }
}

/** Between the last change and sending it. */
const SYNC_DELAY = 2000

const savedNow = (w: SavedWord): SavedWord => ({ ...w, addedAt: Date.now(), updatedAt: Date.now() })

function useStoreValue() {
  const { user, profile: known, confirmed, refresh } = useAccount()
  const [local, setLocal] = useState(() => {
    const loaded = loadLocal()
    registerVideos([], loaded.state.videos)
    return loaded
  })
  const { state, sync } = local
  const profile = shownProfile(known, state.profile)

  /** Always the newest, also for requests that began before the last render. */
  const latest = useRef(local)
  const commit = useCallback((next: Local) => {
    registerVideos(latest.current.state.videos, next.state.videos)
    latest.current = next
    setLocal(next)
  }, [])
  /** For every change the learner makes. */
  const change = (f: (s: State) => State) => {
    const next = f(latest.current.state)
    if (next !== latest.current.state) commit(track(latest.current, next))
  }

  useEffect(() => {
    try {
      // Together and in this order: if only the first fits, the next sync just brings some things once more
      localStorage.setItem(KEY, JSON.stringify(state))
      localStorage.setItem(SYNC_KEY, JSON.stringify(sync))
    } catch {
      // Storage is blocked by the browser: the app still works, it just does not remember data.
    }
  }, [state, sync])

  const userId = user?.id
  useLayoutEffect(() => {
    const { state, sync } = latest.current
    if (!userId || sync.userId === userId) return
    commit(sync.userId ? switchUser(latest.current, userId) : { state, sync: { ...sync, userId } })
  }, [userId, commit])

  // Another tab has saved something: go on from there instead of overwriting it
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== SYNC_KEY || !e.newValue) return
      const next = loadLocal()
      if (!next.sync.userId) return
      if (next.sync.userId === latest.current.sync.userId) commit(next)
      else location.reload() // somebody else has signed in there
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [commit])

  const busy = useRef(false)
  /** Sends what is pending and brings what other devices changed. If it fails, everything waits for the next occasion. */
  const syncNow = useCallback(async () => {
    if (busy.current) return
    busy.current = true
    try {
      do {
        const { changes, sent } = prepare(latest.current)
        const { userId, deviceId, epoch, since } = latest.current.sync
        if (!userId) return
        const answer = await postSync({ userId, deviceId, epoch, since, changes })
        const now = latest.current
        if (now.sync.userId !== userId) return
        // Erased meanwhile: what was just sent must not come back
        commit(now.sync.deviceId === deviceId ? receive(now, sent, answer) : { ...now, sync: { ...now.sync, epoch: answer.epoch, since: answer.rev } })
      } while (Object.keys(latest.current.sync.pending).length)
    } catch (e) {
      // The session has ended or belongs to somebody else: find out who is signed in
      if (e instanceof ApiFailure && ['unauthorized', 'other_account'].includes(e.code)) refresh().catch(() => {})
    } finally {
      busy.current = false
    }
  }, [commit, refresh])

  /** Only after the server has said who is signed in; asking it leads here again. */
  const trySync = useCallback(() => {
    if (confirmed) void syncNow()
    else refresh().catch(() => {})
  }, [confirmed, refresh, syncNow])

  useEffect(() => {
    if (userId && confirmed) void syncNow()
  }, [userId, confirmed, syncNow])

  const { pending } = sync
  useEffect(() => {
    if (!userId || !Object.keys(pending).length) return
    const timer = setTimeout(trySync, SYNC_DELAY)
    return () => clearTimeout(timer)
  }, [userId, pending, trySync])

  useEffect(() => {
    if (!userId) return
    const onHide = () => document.hidden && Object.keys(latest.current.sync.pending).length && trySync()
    document.addEventListener('visibilitychange', onHide)
    window.addEventListener('online', trySync)
    return () => {
      document.removeEventListener('visibilitychange', onHide)
      window.removeEventListener('online', trySync)
    }
  }, [userId, trySync])

  const totalMinutes = Object.values(state.minutes)
    .flatMap((m) => Object.values(m))
    .reduce((a, b) => a + b, 0)

  const isPremium = state.premiumUntil > Date.now()
  const savedIds = new Set(state.lists.flatMap((l) => l.words.map((w) => w.id)))
  const editList = (id: string, f: (l: WordList) => WordList) =>
    change((s) => ({ ...s, lists: s.lists.map((l) => (l.id === id ? f(l) : l)) }))

  const ownName = `${profile.first} ${profile.last}`.trim()

  return {
    ...state,
    profile,
    /** Empty until the learner enters one. */
    ownName,
    name: ownName || tr('Bạn'),
    isPremium,
    savedIds,
    canSave: (word: string) => isPremium || savedIds.has(word) || savedIds.size < FREE_WORDS,
    canAddVideo: isPremium || state.videos.length < FREE_VIDEOS,
    streak: countStreak(state.checkins),
    longest: longestStreak(state.checkins),
    totalMinutes,
    xp: state.checkins.length * XP_PER_CHECKIN + Object.values(state.minutes).reduce((n, m) => n + practiceXp(m), 0),
    addList: (id: string, name: string, words: SavedWord[] = []) =>
      change((s) => ({ ...s, lists: [...s.lists, { id, name, updatedAt: Date.now(), words: words.map(savedNow) }] })),
    renameList: (id: string, name: string) => editList(id, (l) => ({ ...l, name, updatedAt: Date.now() })),
    removeList: (id: string) => change((s) => ({ ...s, lists: s.lists.filter((l) => l.id !== id) })),
    toggleWord: (id: string, word: SavedWord) =>
      editList(id, (l) => ({ ...l, words: l.words.some((w) => w.id === word.id) ? l.words.filter((w) => w.id !== word.id) : [savedNow(word), ...l.words] })),
    /** Works offline, unless this device has never seen the profile of the account: then it would overwrite it. */
    saveProfile: async (typed: ProfileChange) => {
      const account = known || state.profile.updatedAt !== undefined ? known : (await refresh()).profile
      change((s) => ({ ...s, profile: { ...s.profile, ...shownProfile(account, s.profile), ...typed, updatedAt: Date.now() } }))
    },
    setPremium: (until: number) => change((s) => ({ ...s, premiumUntil: until })),
    /** Adds a backup to what is there. */
    restore: (data: unknown) => change((s) => addBackup(s, clean(data))),
    /** Empties this device only; the account and other devices keep everything. */
    erase: () => {
      const { state, sync } = latest.current
      commit({ state: { ...EMPTY, profile: state.profile }, sync: forgetLocal(sync) })
    },
    checkIn: () =>
      change((s) => {
        const today = dayKey(new Date())
        return s.checkins.includes(today) ? s : { ...s, checkins: [...s.checkins, today] }
      }),
    addVideo: (v: Video) => {
      change((s) => ({ ...s, videos: [{ ...v, updatedAt: Date.now() }, ...s.videos.filter((x) => x.id !== v.id)] }))
    },
    saveScore: (mode: Mode, id: string, sentence: number, score: number | null) =>
      change((s) => {
        const mine = s[mode][id] ?? {}
        return { ...s, [mode]: { ...s[mode], [id]: { ...mine, [sentence]: better(mine[sentence], score) } } }
      }),
    addPractice: (skill: Skill, minutes: number) =>
      change((s) => {
        const day = dayKey(new Date())
        const today = s.minutes[day] ?? {}
        return { ...s, minutes: { ...s.minutes, [day]: { ...today, [skill]: (today[skill] ?? 0) + minutes } } }
      }),
    rateWord: (word: string, rating: Rating) =>
      change((s) => ({ ...s, cards: { ...s.cards, [word]: review(s.cards[word] ?? EMPTY_CARD, rating) } })),
    saveTalk: (t: Talk) => change((s) => ({ ...s, talks: [t, ...s.talks].slice(0, 50) })),
    addScenario: (x: Scenario) => change((s) => ({ ...s, scenarios: [{ ...x, updatedAt: Date.now() }, ...s.scenarios] })),
    removeScenario: (id: string) => change((s) => ({ ...s, scenarios: s.scenarios.filter((x) => x.id !== id) })),
    saveBest: (game: string, score: number) =>
      change((s) => (score > (s.best[game] ?? 0) ? { ...s, best: { ...s.best, [game]: score } } : s)),
    hideClozeIntro: () => change((s) => ({ ...s, skipClozeIntro: true })),
    toggleFavorite: (id: string) =>
      change((s) => ({
        ...s,
        favorites: s.favorites.includes(id) ? s.favorites.filter((f) => f !== id) : [id, ...s.favorites],
      })),
    removeVideo: (id: string) => {
      const lesson = state.videos.find((v) => v.id === id)?.lesson
      change((s) => {
        const { [lesson?.id ?? '']: _d, ...dictation } = s.dictation
        const { [lesson?.id ?? '']: _s, ...shadowing } = s.shadowing
        return { ...s, dictation, shadowing, videos: s.videos.filter((v) => v.id !== id), favorites: s.favorites.filter((f) => f !== lesson?.id) }
      })
    },
  }
}

const Ctx = createContext<ReturnType<typeof useStoreValue> | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  return <Ctx.Provider value={useStoreValue()}>{children}</Ctx.Provider>
}

export function useStore() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useStore must be used inside StoreProvider')
  return v
}

export const formatMinutes = (m: number) => `${Math.floor(m / 60)}h ${Math.floor(m % 60)}m`
