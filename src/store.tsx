import { better, isPassed, type Profile as AccountProfile, type ProfileChange } from '@schinese/shared'
import { useAccount } from './account'
import { ApiFailure, deleteData, postSync } from './api'
import { tr } from './i18n'
import { lengthOf, registerLesson, unregisterLesson, type CustomLesson } from './custom'
import type { Scenario } from './scenarios'
import { renameIds } from './renamed-ids'
import { EMPTY_CARD, review, type Card, type Rating } from './srs'
import { catchUp, fallBack, prepare, receive, retryPause, startOver, startSync, SYNC_KEY, track, type Local, type Sync } from './sync'
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'

export { isPassed }
export { PASS_SCORE } from '@schinese/shared'

export type Skill = 'dictation' | 'shadowing' | 'vocab' | 'speaking' | 'reading'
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
  reads: Record<string, number> // when an article was marked as read, by its id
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
  checkins: [], minutes: {}, lists: [], videos: [], favorites: [], reads: {}, dictation: {}, shadowing: {}, cards: {}, talks: [], scenarios: [], best: {}, skipClozeIntro: false,
  profile: { first: '', last: '', email: '', avatar: '' }, premiumUntil: 0,
}
export const XP_PER_CHECKIN = 10
export const XP_PER_LEVEL = 100
export const XP_PER_MINUTE = 2
export const FREE_WORDS = 50
export const FREE_VIDEOS = 3

/** How many of the first `length` sentences are passed. */
export const passedOf = (scores: LessonScores | undefined, length: number) => Array.from({ length }, (_, i) => isPassed(scores?.[i])).filter(Boolean).length

export function practiceStats(all: Progress) {
  const lessons = Object.entries(all).filter(([id]) => lengthOf(id))
  const completed = lessons.filter(([id, s]) => passedOf(s, lengthOf(id)) === lengthOf(id)).length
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

/** Every version since then saves `reads`, so data without it was written by an older one. */
const isOld = (data: unknown) => !(data as Partial<State> | null)?.reads

function load(): { state: State; old: boolean } {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(KEY) ?? '{}')
    return { state: clean(data), old: isOld(data) }
  } catch {
    return { state: EMPTY, old: true }
  }
}

function loadLocal(): Local {
  const { state, old } = load()
  try {
    const sync: Sync = JSON.parse(localStorage.getItem(SYNC_KEY)!)
    if (typeof sync.deviceId === 'string' && typeof sync.since === 'number' && sync.own && sync.pending) return { state, sync: old ? catchUp(sync) : sync }
  } catch {}
  return { state, sync: startSync(state) }
}

/**
 * Tabs that were opened before the update share this storage and would drop what they do not know. They reload when
 * the key is removed, as after signing out, and it is back at once.
 */
function reloadOldTabs() {
  try {
    const sync = localStorage.getItem(SYNC_KEY)
    if (!sync || !load().old) return
    localStorage.removeItem(SYNC_KEY)
    localStorage.setItem(SYNC_KEY, sync)
  } catch {}
}

/** Unsent changes of somebody who used this browser before; sent when they sign in here again. */
const unsentKey = (userId: string) => `clw:unsent:${userId}`

/** The data of one person never goes into the account of another. What belongs to nobody yet goes to whoever signs in. */
function switchUser(old: Local, userId: string): Local {
  const unsent = Object.keys(old.sync.pending).length > 0
  const taken: Local = { ...old, sync: { ...old.sync, userId } }
  // Changes set aside for this person wait until the browser is empty
  if (!old.sync.userId && unsent) return taken
  try {
    if (unsent) {
      // Makes room first: there may not be enough for a second copy
      for (const key of [KEY, SYNC_KEY]) localStorage.removeItem(key)
      localStorage.setItem(unsentKey(old.sync.userId!), JSON.stringify(old))
    }
    const mine = JSON.parse(localStorage.getItem(unsentKey(userId)) ?? 'null')
    localStorage.removeItem(unsentKey(userId))
    if (mine) return { state: clean(mine.state), sync: isOld(mine.state) ? catchUp(mine.sync) : mine.sync }
  } catch {}
  return old.sync.userId ? { state: EMPTY, sync: startSync(EMPTY, userId) } : taken
}

/** Both parts or neither: a state newer than its pending changes would never be sent. False: the browser has no room or refuses. */
function save({ state, sync }: Local) {
  let before: string | null = null
  try {
    before = localStorage.getItem(KEY)
    localStorage.setItem(KEY, JSON.stringify(state))
    localStorage.setItem(SYNC_KEY, JSON.stringify(sync))
    return true
  } catch {}
  try {
    if (before === null) localStorage.removeItem(KEY)
    else localStorage.setItem(KEY, before)
    if (sync.userId && !Object.keys(sync.pending).length) localStorage.setItem(SYNC_KEY, JSON.stringify(fallBack(sync)))
  } catch {}
  return false
}

/** Makes the lessons of added videos known to the lesson library, and those of removed ones unknown. */
function registerVideos(before: Video[], after: Video[]) {
  if (before === after) return
  for (const { lesson } of before) if (lesson && !after.some((v) => v.lesson === lesson)) unregisterLesson(lesson.id)
  for (const { lesson } of after) if (lesson && !before.some((v) => v.lesson === lesson)) registerLesson(lesson)
}

/** Days that count for the streak: practiced or checked in. */
export const activeDays = ({ checkins, minutes }: Pick<State, 'checkins' | 'minutes'>) =>
  new Set([...checkins, ...Object.keys(minutes).filter((day) => Object.values(minutes[day]).some((m) => m > 0))])

/** Longest streak so far. */
export function longestStreak(days: Set<string>) {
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

/** Current streak; if nothing was done today yet, the streak up to yesterday still counts. */
export function countStreak(days: Set<string>, now = new Date()) {
  let day = now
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

/** For undoing: puts something back where it was, unless it is there again already. */
const putBack = <T extends { id: string }>(all: T[], x: T, at: number) => (all.some((y) => y.id === x.id) ? all : [...all.slice(0, at), x, ...all.slice(at)])

const savedNow = (w: SavedWord): SavedWord => ({ ...w, addedAt: Date.now(), updatedAt: Date.now() })

function useStoreValue() {
  const { user, profile: known, confirmed, refresh, logout } = useAccount()
  const [local, setLocal] = useState(() => {
    reloadOldTabs()
    const loaded = loadLocal()
    registerVideos([], loaded.state.videos)
    return loaded
  })
  const { state, sync } = local
  const profile = shownProfile(known, state.profile)

  /** Always the newest, also for requests that began before the last render. */
  const latest = useRef(local)
  const left = useRef(false)
  const [saved, setSaved] = useState(true)
  const commit = useCallback((next: Local) => {
    if (left.current) return // signed out: nothing may be saved here any more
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
    if (left.current) return // a late run must not write back what signing out has removed
    setSaved(save({ state, sync }))
  }, [state, sync])

  const userId = user?.id
  useLayoutEffect(() => {
    if (userId && latest.current.sync.userId !== userId) commit(switchUser(latest.current, userId))
  }, [userId, commit])

  // Another tab has saved something: go on from there instead of overwriting it
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== SYNC_KEY) return
      if (!e.newValue) return location.reload() // signed out there
      const next = loadLocal()
      if (!next.sync.userId) return
      if (next.sync.userId === latest.current.sync.userId) commit(next)
      else location.reload() // somebody else has signed in there
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [commit])

  /** Failed attempts in a row; null: nothing has been synced yet since the page was loaded or somebody signed in. */
  const [failures, setFailures] = useState<number | null>(null)
  const fail = useCallback(() => setFailures((n) => (n ?? 0) + 1), [])
  const running = useRef<Promise<void> | null>(null)
  /** Sends what is pending and brings what other devices changed. If it fails, everything waits for the next attempt. */
  const syncNow = useCallback(() => {
    const run = async () => {
      for (;;) {
        const { changes, sent } = prepare(latest.current)
        const { userId, deviceId, epoch, since } = latest.current.sync
        if (!userId || left.current) return
        const answer = await postSync({ userId, deviceId, epoch, since, changes }).catch((e) => {
          if (e instanceof ApiFailure && e.code === 'stale_epoch') return null
          throw e
        })
        const now = latest.current
        if (now.sync.userId !== userId) continue // somebody else has signed in: now it is their turn
        // Erased or restored here meanwhile: the answer is about the old data, so ask again
        if (now.sync.deviceId !== deviceId) continue
        // Erased or restored on another device
        commit(answer ? receive(now, sent, answer) : startOver(now, EMPTY))
        if (answer && !Object.keys(latest.current.sync.pending).length) return
      }
    }
    return running.current ??= run().then(() => setFailures(0), (e) => {
      if (!(e instanceof ApiFailure && ['unauthorized', 'other_account'].includes(e.code))) return fail()
      // The session has ended or belongs to somebody else: find out who is signed in
      const { userId } = latest.current.sync
      refresh().then(({ user }) => (user?.id === userId ? fail() : setFailures(null)), fail)
    }).finally(() => { running.current = null })
  }, [commit, refresh, fail])

  /** Replaces the data of the account and of every device. Changes nothing if the server cannot be reached. */
  const replaceAll = async (content: State) => {
    const { userId } = latest.current.sync
    if (!userId) return
    const { epoch } = await deleteData(userId)
    if (latest.current.sync.userId !== userId) return
    commit(startOver(latest.current, content, epoch))
    void syncNow()
  }

  const asking = useRef<Promise<void> | null>(null)
  /** Only after the server has said who is signed in; its answer changes confirmed, which leads here again. */
  const trySync = useCallback(() => {
    if (confirmed) return syncNow()
    return asking.current ??= refresh().then(() => {}, fail).finally(() => { asking.current = null })
  }, [confirmed, refresh, syncNow, fail])

  // At startup and after signing in. Without an account nothing asks the server, so the start page also works while it is stopped
  useEffect(() => {
    if (userId) void trySync()
  }, [userId, trySync])

  const { pending } = sync
  const unsent = Object.keys(pending).length > 0
  useEffect(() => {
    if (!userId || failures || !unsent) return // after a failure the next effect decides when
    const timer = setTimeout(trySync, SYNC_DELAY)
    return () => clearTimeout(timer)
  }, [userId, failures, unsent, pending, trySync])

  useEffect(() => {
    if (!userId || !failures) return
    const timer = setTimeout(trySync, retryPause(failures))
    return () => clearTimeout(timer)
  }, [userId, failures, trySync])

  useEffect(() => {
    if (!userId) return
    const onHide = () => { if (document.hidden && Object.keys(latest.current.sync.pending).length) void trySync() }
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
  const active = activeDays(state)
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
    /** What the profile page says about syncing. saved: false when the browser could not store the newest data. */
    syncing: { status: failures ? 'failed' : unsent || failures === null ? 'waiting' : 'done', saved, replacedAt: sync.replacedAt } as const,
    trySync,
    /** Whether the server has yet to be told about articles that were marked as read or not. */
    readsUnsent: Object.keys(pending).some((id) => id.startsWith('reads\t')),
    /** This device has never got an answer about the account, so its numbers may be missing something. */
    unknown: !userId || sync.epoch !== undefined ? null : failures ? 'failed' : 'loading',
    /** This browser still holds the data of somebody whose session has ended; signing out would have removed it. */
    sessionEnded: !user && !!sync.userId,
    savedIds,
    canSave: (word: string) => isPremium || savedIds.has(word) || savedIds.size < FREE_WORDS,
    canAddVideo: isPremium || state.videos.length < FREE_VIDEOS,
    active,
    streak: countStreak(active),
    longest: longestStreak(active),
    totalMinutes,
    xp: state.checkins.length * XP_PER_CHECKIN + Object.values(state.minutes).reduce((n, m) => n + practiceXp(m), 0),
    addList: (id: string, name: string, words: SavedWord[] = []) =>
      change((s) => ({ ...s, lists: [...s.lists, { id, name, updatedAt: Date.now(), words: words.map(savedNow) }] })),
    renameList: (id: string, name: string) => editList(id, (l) => ({ ...l, name, updatedAt: Date.now() })),
    removeList: (id: string) => change((s) => ({ ...s, lists: s.lists.filter((l) => l.id !== id) })),
    toggleWord: (id: string, word: SavedWord) =>
      editList(id, (l) => ({ ...l, words: l.words.some((w) => w.id === word.id) ? l.words.filter((w) => w.id !== word.id) : [savedNow(word), ...l.words] })),
    // Undoing. The new time wins over the deletion, which other devices may know already
    restoreList: (l: WordList, at: number) =>
      change((s) => ({ ...s, lists: putBack(s.lists, { ...l, updatedAt: Date.now(), words: l.words.map((w) => ({ ...w, updatedAt: Date.now() })) }, at) })),
    restoreWord: (id: string, word: SavedWord, at: number) => editList(id, (l) => ({ ...l, words: putBack(l.words, { ...word, updatedAt: Date.now() }, at) })),
    restoreScenario: (x: Scenario, at: number) => change((s) => ({ ...s, scenarios: putBack(s.scenarios, { ...x, updatedAt: Date.now() }, at) })),
    /** Works offline, unless this device has never seen the profile of the account: then it would overwrite it. */
    saveProfile: async (typed: ProfileChange) => {
      const account = known || state.profile.updatedAt !== undefined ? known : (await refresh()).profile
      change((s) => ({ ...s, profile: { ...s.profile, ...shownProfile(account, s.profile), ...typed, updatedAt: Date.now() } }))
    },
    setPremium: (until: number) => change((s) => ({ ...s, premiumUntil: until })),
    restore: (data: unknown) => replaceAll(clean(data)),
    erase: () => replaceAll(EMPTY),
    /** Leaves nothing of the account in this browser, which others may use too. False: some changes could not be sent, and loseUnsent does not allow to give them up. */
    signOut: async (everywhere: boolean, loseUnsent: boolean) => {
      const unsent = () => Object.keys(latest.current.sync.pending).length > 0
      if (unsent()) await syncNow()
      if (unsent() && !loseUnsent) return false
      await logout(everywhere, () => {
        left.current = true
        try {
          // The last one tells other tabs
          for (const key of [KEY, SYNC_KEY]) localStorage.removeItem(key)
        } catch {}
      })
      return true
    },
    checkIn: () =>
      change((s) => {
        const today = dayKey(new Date())
        return s.checkins.includes(today) ? s : { ...s, checkins: [...s.checkins, today] }
      }),
    /** A video that is already there keeps its lesson, unless a new one is given. */
    addVideo: (v: Video) =>
      change((s) => ({ ...s, videos: [{ ...s.videos.find((x) => x.id === v.id), ...v, updatedAt: Date.now() }, ...s.videos.filter((x) => x.id !== v.id)] })),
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
      change((s) => {
        const next = review(s.cards[word] ?? EMPTY_CARD, rating)
        return next === s.cards[word] ? s : { ...s, cards: { ...s.cards, [word]: next } }
      }),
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
    markRead: (id: string, read: boolean) =>
      change((s) => {
        if (read === id in s.reads) return s
        const { [id]: _, ...others } = s.reads
        return { ...s, reads: read ? { ...others, [id]: Date.now() } : others }
      }),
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

/**
 * For trying a lesson that is not published: the pages below it work as usual, but nothing gets into the learner's
 * data. Scores last as long as the page.
 */
export function TrialStore({ children }: { children: ReactNode }) {
  const store = useStore()
  const [scores, setScores] = useState<Record<Mode, Progress>>({ dictation: {}, shadowing: {} })
  const saveScore = (mode: Mode, id: string, sentence: number, score: number | null) =>
    setScores((all) => ({ ...all, [mode]: { ...all[mode], [id]: { ...all[mode][id], [sentence]: better(all[mode][id]?.[sentence], score) } } }))
  return <Ctx.Provider value={{ ...store, ...scores, saveScore, addPractice: () => {} }}>{children}</Ctx.Provider>
}

export function useStore() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useStore must be used inside StoreProvider')
  return v
}

export const formatMinutes = (m: number) => `${Math.floor(m / 60)}h ${Math.floor(m % 60)}m`
