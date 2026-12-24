import type { Profile as AccountProfile, ProfileChange } from '@schinese/shared'
import { useAccount } from './account'
import { tr } from './i18n'
import { registerLesson, unregisterLesson, type CustomLesson } from './custom'
import { TRANSCRIPTS } from './transcripts'
import type { Scenario } from './scenarios'
import { renameIds } from './renamed-ids'
import { EMPTY_CARD, review, type Card, type Rating } from './srs'
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Skill = 'dictation' | 'shadowing' | 'vocab' | 'speaking'
/** lesson: present when the user attached subtitles, which makes the video a practice lesson. */
export type Video = { id: string; title: string; lesson?: CustomLesson }
export type SavedWord = { id: string; pinyin: string; vi: string }
export type WordList = { id: string; name: string; words: SavedWord[] }
/** From before profiles were part of the account; see shownProfile(). email is no longer used. */
export type Profile = { first: string; last: string; email: string; avatar: string }

/** Best score by sentence index; null = self-assessed as passed. */
export type LessonScores = Record<number, number | null>
type Progress = Record<string, LessonScores>
export type Mode = 'dictation' | 'shadowing'

/** A finished speaking session. used/total: number of hint words used. */
export type Talk = {
  id: string; scenarioId: string; title: string; partner: string; at: number
  used: number; total: number; lines: { me: boolean; text: string }[]
}

type State = {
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
export const PASS_SCORE = 60
export const XP_PER_MINUTE = 2
export const FREE_WORDS = 50
export const FREE_VIDEOS = 3

export const isPassed = (s: number | null | undefined) => s === null || (s !== undefined && s >= PASS_SCORE)

/** Keeps the better of the old and new results. */
function better(old: number | null | undefined, next: number | null) {
  if (old === undefined) return next
  if (old === null || next === null) return isPassed(old) && !(old === null && isPassed(next)) ? old : next
  return Math.max(old, next)
}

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
  return { ...s, profile: sample ? EMPTY.profile : profile }
}

function load(): State {
  let s = EMPTY
  try {
    s = clean(JSON.parse(localStorage.getItem(KEY) ?? '{}'))
  } catch {}
  s.videos.forEach((v) => v.lesson && registerLesson(v.lesson))
  return s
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
 * What to show as the learner's name and picture. The account decides once a profile was saved there; until then
 * the one typed into this browser earlier counts, and then the name from Google.
 */
export function shownProfile(account: AccountProfile | undefined, local: Profile) {
  if (account?.saved) return { first: account.first, last: account.last, avatar: account.avatar }
  const { first, last } = local.first || local.last || !account ? local : account
  return { first, last, avatar: local.avatar }
}

function useStoreValue() {
  const [state, setState] = useState(load)
  const { profile: known, refresh, changeProfile } = useAccount()
  const profile = shownProfile(known, state.profile)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      // Storage is blocked by the browser: the app still works, it just does not remember data.
    }
  }, [state])

  const totalMinutes = Object.values(state.minutes)
    .flatMap((m) => Object.values(m))
    .reduce((a, b) => a + b, 0)

  const isPremium = state.premiumUntil > Date.now()
  const savedIds = new Set(state.lists.flatMap((l) => l.words.map((w) => w.id)))
  const editList = (id: string, f: (l: WordList) => WordList) =>
    setState((s) => ({ ...s, lists: s.lists.map((l) => (l.id === id ? f(l) : l)) }))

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
    addList: (id: string, name: string, words: SavedWord[] = []) => setState((s) => ({ ...s, lists: [...s.lists, { id, name, words }] })),
    renameList: (id: string, name: string) => editList(id, (l) => ({ ...l, name })),
    removeList: (id: string) => setState((s) => ({ ...s, lists: s.lists.filter((l) => l.id !== id) })),
    toggleWord: (id: string, word: SavedWord) =>
      editList(id, (l) => ({ ...l, words: l.words.some((w) => w.id === word.id) ? l.words.filter((w) => w.id !== word.id) : [word, ...l.words] })),
    /** Saves in the account; fails while the server cannot be reached. */
    saveProfile: async (change: ProfileChange) => {
      const account = known ?? (await refresh()).profile
      // The first time everything that is shown goes along, because from then on only the account counts
      await changeProfile(account?.saved ? change : { ...shownProfile(account, state.profile), ...change })
    },
    setPremium: (until: number) => setState((s) => ({ ...s, premiumUntil: until })),
    replaceAll: (data: unknown) => {
      state.videos.forEach((v) => v.lesson && unregisterLesson(v.lesson.id))
      const next = clean(data)
      next.videos.forEach((v) => v.lesson && registerLesson(v.lesson))
      setState(next)
    },
    checkIn: () =>
      setState((s) => {
        const today = dayKey(new Date())
        return s.checkins.includes(today) ? s : { ...s, checkins: [...s.checkins, today] }
      }),
    addVideo: (v: Video) => {
      if (v.lesson) registerLesson(v.lesson)
      setState((s) => ({ ...s, videos: [v, ...s.videos.filter((x) => x.id !== v.id)] }))
    },
    saveScore: (mode: Mode, id: string, sentence: number, score: number | null) =>
      setState((s) => {
        const mine = s[mode][id] ?? {}
        return { ...s, [mode]: { ...s[mode], [id]: { ...mine, [sentence]: better(mine[sentence], score) } } }
      }),
    addPractice: (skill: Skill, minutes: number) =>
      setState((s) => {
        const day = dayKey(new Date())
        const today = s.minutes[day] ?? {}
        return { ...s, minutes: { ...s.minutes, [day]: { ...today, [skill]: (today[skill] ?? 0) + minutes } } }
      }),
    rateWord: (word: string, rating: Rating) =>
      setState((s) => ({ ...s, cards: { ...s.cards, [word]: review(s.cards[word] ?? EMPTY_CARD, rating) } })),
    saveTalk: (t: Talk) => setState((s) => ({ ...s, talks: [t, ...s.talks].slice(0, 50) })),
    addScenario: (x: Scenario) => setState((s) => ({ ...s, scenarios: [x, ...s.scenarios] })),
    removeScenario: (id: string) => setState((s) => ({ ...s, scenarios: s.scenarios.filter((x) => x.id !== id) })),
    saveBest: (game: string, score: number) =>
      setState((s) => (score > (s.best[game] ?? 0) ? { ...s, best: { ...s.best, [game]: score } } : s)),
    hideClozeIntro: () => setState((s) => ({ ...s, skipClozeIntro: true })),
    toggleFavorite: (id: string) =>
      setState((s) => ({
        ...s,
        favorites: s.favorites.includes(id) ? s.favorites.filter((f) => f !== id) : [id, ...s.favorites],
      })),
    removeVideo: (id: string) => {
      const lesson = state.videos.find((v) => v.id === id)?.lesson
      if (lesson) unregisterLesson(lesson.id)
      setState((s) => {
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
