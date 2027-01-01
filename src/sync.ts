import { keyOf, KINDS, MAX_BYTES, MAX_CHANGES, ROWS, type Changes, type Kind, type Row, type SyncResponse } from '@schinese/shared'
import type { Mode, Skill, State, WordList } from './store'

export const SYNC_KEY = 'clw:sync'

/** What this device remembers about syncing, next to the state itself. */
export type Sync = {
  /** Whose data the state is; null: nobody has signed in here yet. */
  userId: string | null
  deviceId: string
  /** Missing until the server has answered once. */
  epoch?: number
  since: number
  /** Minutes practiced on this device, by "day\tskill"; State.minutes is the sum of all devices. */
  own: Record<string, number>
  /** Time of every change the server does not know yet, by "kind\tkey". A pending thing that is not in the state was deleted. */
  pending: Record<string, number>
  /** When the data here was replaced because the account had been erased or restored elsewhere. */
  replacedAt?: number
}
export type Local = { state: State; sync: Sync }

const objects = <T,>(all: T[] | undefined) => (Array.isArray(all) ? all : []).filter((x) => x && typeof x === 'object')
const entries = <T,>(all: Record<string, T> | undefined) => Object.entries(all ?? {}).filter(([, x]) => x !== null && x !== undefined)
const dated = (x: { updatedAt?: number }) => ({ updatedAt: x.updatedAt ?? 0, deleted: false })

/** The state as rows of the protocol. Old saves may hold anything, so the rows are checked before sending. */
const READ: { [K in Kind]: { from: (keyof State)[]; rows: (s: State) => Row<K>[] } } = {
  checkins: { from: ['checkins'], rows: (s) => s.checkins.map((day) => ({ day })) },
  minutes: { from: ['minutes'], rows: (s) => entries(s.minutes).flatMap(([day, m]) => entries(m).map(([skill, minutes]) => ({ day, skill: skill as Skill, minutes: minutes! }))) },
  scores: {
    from: ['dictation', 'shadowing'],
    rows: (s) => (['dictation', 'shadowing'] as Mode[]).flatMap((mode) => entries(s[mode]).flatMap(([lesson, scores]) => (
      Object.entries(scores).map(([sentence, score]) => ({ mode, lesson, sentence: Number(sentence), score }))
    ))),
  },
  cards: { from: ['cards'], rows: (s) => entries(s.cards).map(([word, c]) => ({ word, due: c.due, days: c.days, ease: c.ease, reviewedAt: c.reviewedAt ?? 0 })) },
  lists: { from: ['lists'], rows: (s) => objects(s.lists).map((l) => ({ id: l.id, name: l.name, ...dated(l) })) },
  words: {
    from: ['lists'],
    rows: (s) => objects(s.lists).flatMap((l) => objects(l.words).map((w) => ({ list: l.id, word: w.id, pinyin: w.pinyin, vi: w.vi, addedAt: w.addedAt ?? 0, ...dated(w) }))),
  },
  // Only ids are saved; the time of a change is the one in pending
  favorites: { from: ['favorites'], rows: (s) => s.favorites.map((lesson) => ({ lesson, updatedAt: 0, deleted: false })) },
  reads: { from: ['reads'], rows: (s) => entries(s.reads).map(([article, updatedAt]) => ({ article, updatedAt, deleted: false })) },
  videos: { from: ['videos'], rows: (s) => objects(s.videos).map((v) => ({ id: v.id, title: v.title, lesson: v.lesson ?? null, ...dated(v) })) },
  talks: { from: ['talks'], rows: (s) => objects(s.talks).map((t) => ({ ...t })) },
  scenarios: { from: ['scenarios'], rows: (s) => objects(s.scenarios).map(({ updatedAt, ...data }) => ({ id: data.id, data, ...dated({ updatedAt }) })) },
  best: { from: ['best'], rows: (s) => entries(s.best).map(([game, score]) => ({ game, score })) },
  profile: {
    from: ['profile'],
    rows: ({ profile: { first, last, avatar, updatedAt } }) => (first || last || avatar || updatedAt !== undefined ? [{ first, last, avatar, updatedAt: updatedAt ?? 0 }] : []),
  },
  flags: { from: ['skipClozeIntro'], rows: (s) => (s.skipClozeIntro ? [{ id: 'skipClozeIntro' }] : []) },
}
const index = <K extends Kind>(kind: K, state: State) => new Map(READ[kind].rows(state).map((r) => [keyOf(kind, r), r] as const))

/** What a deletion looks like. The other kinds are never deleted by themselves. */
const DELETED: { [K in Kind]?: (key: string, updatedAt: number, state: State) => Row<K> | undefined } = {
  lists: (id, updatedAt) => ({ id, name: '', updatedAt, deleted: true }),
  // The words of a deleted list need no deletion of their own, and would be missing if the list came back
  words: (key, updatedAt, state) => {
    const [list, word] = key.split('\t')
    return state.lists.some((l) => l.id === list) ? { list, word, pinyin: '', vi: '', addedAt: 0, updatedAt, deleted: true } : undefined
  },
  favorites: (lesson, updatedAt) => ({ lesson, updatedAt, deleted: true }),
  reads: (article, updatedAt) => ({ article, updatedAt, deleted: true }),
  videos: (id, updatedAt) => ({ id, title: '', lesson: null, updatedAt, deleted: true }),
  scenarios: (id, updatedAt) => ({ id, data: null, updatedAt, deleted: true }),
}

/** Finds the current row of a pending change; undefined when there is nothing to tell the server. */
function pendingRows({ state, sync }: Local) {
  const indexes: Partial<Record<Kind, Map<string, Row>>> = {}
  return (id: string): { kind: Kind; row?: Row } => {
    const kind = id.slice(0, id.indexOf('\t')) as Kind
    const key = id.slice(kind.length + 1)
    const row = (indexes[kind] ??= index(kind, state)).get(key)
    if (!row) return { kind, row: DELETED[kind]?.(key, sync.pending[id], state) }
    if (kind === 'minutes') return { kind, row: { ...row, minutes: sync.own[key] ?? 0 } as Row }
    if (kind === 'favorites') return { kind, row: { ...row, updatedAt: sync.pending[id] } as Row }
    return { kind, row }
  }
}

/** crypto.randomUUID() is missing on pages without https, such as a phone opening the development server. */
export function newId() {
  const b = crypto.getRandomValues(new Uint8Array(16))
  b[6] = (b[6] & 15) | 64
  b[8] = (b[8] & 63) | 128
  return [...b].map((x, i) => ([4, 6, 8, 10].includes(i) ? '-' : '') + x.toString(16).padStart(2, '0')).join('')
}

/** For data that was never synced: all of it is new to the server, but older than any dated change. */
export function startSync(state: State, userId: string | null = null): Sync {
  const pending: Sync['pending'] = {}
  for (const kind of KINDS) {
    // Favorites are saved newest first; small numbers keep that order
    [...index(kind, state).keys()].forEach((key, i, all) => { pending[`${kind}\t${key}`] = kind === 'favorites' ? all.length - i : 0 })
  }
  return { userId, deviceId: newId(), since: 0, own: Object.fromEntries([...index('minutes', state)].map(([key, r]) => [key, r.minutes])), pending }
}

/**
 * After the account was erased or restored: goes on with that content instead, as a new device, and gets the rest from
 * the server. Name, picture and a Premium trial are not part of what is erased. epoch is missing if it is not known yet.
 */
export function startOver({ state, sync }: Local, content: State, epoch?: number): Local {
  const next = { ...content, profile: state.profile, premiumUntil: Math.max(state.premiumUntil, content.premiumUntil) }
  return { state: next, sync: { ...startSync(next, sync.userId), epoch, replacedAt: epoch === undefined ? Date.now() : undefined } }
}

/**
 * What to remember when the browser has no room for the newest data, although the server has all of it: the older state
 * that is still saved, as a new device that gets everything again. The old deviceId would report too few minutes.
 */
export function fallBack({ userId, epoch, replacedAt }: Sync): Sync {
  return { userId, deviceId: newId(), epoch, since: 0, own: {}, pending: {}, replacedAt }
}

/**
 * After an update from a version that did not know `reads` and reading time. It left them out of the answers, although it
 * remembers their rev, so everything is asked for once more. If it dropped marks that were still pending, nobody has
 * taken them away.
 */
export function catchUp(sync: Sync): Sync {
  return { ...sync, since: 0, pending: Object.fromEntries(Object.entries(sync.pending).filter(([id]) => !id.startsWith('reads\t'))) }
}

/** Pause in ms after so many failures in a row. Partly random, so that not everybody returns at once after an outage. */
export const retryPause = (failures: number, random = Math.random()) => Math.min(5000 * 2 ** (failures - 1), 300_000) * (0.75 + random / 4)

/** Takes over a changed state and notes what the server has to be told. */
export function track({ state, sync }: Local, next: State, now = Date.now()): Local {
  const pending = { ...sync.pending }
  const own = { ...sync.own }
  for (const kind of KINDS) {
    if (READ[kind].from.every((field) => state[field] === next[field])) continue
    const [before, after] = [index(kind, state), index(kind, next)]
    for (const [key, row] of after) {
      const old = before.get(key)
      if (old && JSON.stringify(old) === JSON.stringify(row)) continue
      if (kind === 'minutes') own[key] = (own[key] ?? 0) + (row as Row<'minutes'>).minutes - ((old as Row<'minutes'> | undefined)?.minutes ?? 0)
      pending[`${kind}\t${key}`] = now
    }
    for (const key of before.keys()) if (!after.has(key)) pending[`${kind}\t${key}`] = now
  }
  return { state: next, sync: { ...sync, own, pending } }
}

/** Picks what goes into the next request. sent holds every change dealt with, for receive(). */
export function prepare(local: Local) {
  const find = pendingRows(local)
  const changes: Record<string, unknown[]> = {}
  const sent = new Map<string, string>()
  let count = 0
  let bytes = 0
  for (const id of Object.keys(local.sync.pending)) {
    const { kind, row } = find(id)
    const text = JSON.stringify(row)
    const checked = row && ROWS[kind].safeParse(row)
    const size = new TextEncoder().encode(text).length + 1
    // What the server cannot keep stays on this device only, or it would hold up everything else
    if (checked?.success && size <= MAX_BYTES) {
      if (count === MAX_CHANGES || bytes + size > MAX_BYTES) break
      count++
      bytes += size
      ;(changes[kind] ??= []).push(checked.data)
    }
    sent.set(id, text)
  }
  return { changes: changes as Changes, sent }
}

/** Takes over an answer. What changed here since the request was sent stays, and is decided by the next one. */
export function receive(local: Local, sent: Map<string, string>, answer: SyncResponse): Local {
  const { state, sync } = local
  const find = pendingRows(local)
  const pending = Object.fromEntries(Object.entries(sync.pending).filter(([id]) => !sent.has(id) || JSON.stringify(find(id).row) !== sent.get(id)))
  const changes = Object.fromEntries(KINDS.map((kind) => [kind, answer.changes[kind]?.filter((r) => kind === 'minutes' || !(`${kind}\t${keyOf(kind, r as never)}` in pending))])) as Changes
  // The server sends what the other devices have together
  changes.minutes = changes.minutes?.map((r) => ({ ...r, minutes: r.minutes + (sync.own[keyOf('minutes', r)] ?? 0) }))
  return {
    state: { ...apply(state, changes), premiumUntil: answer.premiumUntil ?? state.premiumUntil },
    sync: { ...sync, epoch: answer.epoch, since: answer.rev, pending },
  }
}

/** Replaces the entries that arrived and drops the deleted ones; new ones go to the front. */
function place<T>(all: T[], idOf: (x: T) => string, rows: { id: string; item?: T }[]) {
  const arrived = new Map(rows.map((r) => [r.id, r.item]))
  const kept = all.flatMap((x) => {
    const id = idOf(x)
    if (!arrived.has(id)) return [x]
    const item = arrived.get(id)
    arrived.delete(id)
    return item ? [item] : []
  })
  return [...[...arrived.values()].filter((x) => x !== undefined), ...kept]
}
const byTime = <T,>(all: T[], time: (x: T) => number | undefined) => [...all].sort((a, b) => (time(b) ?? 0) - (time(a) ?? 0))

/** Writes rows into the state as they are, without comparing. */
function apply(state: State, rows: Changes): State {
  const s = { ...state }
  if (rows.checkins?.length) s.checkins = [...new Set([...s.checkins, ...rows.checkins.map((r) => r.day)])]
  for (const { day, skill, minutes } of rows.minutes ?? []) s.minutes = { ...s.minutes, [day]: { ...s.minutes[day], [skill]: minutes } }
  if (rows.cards?.length) s.cards = { ...s.cards, ...Object.fromEntries(rows.cards.map(({ word, ...card }) => [word, card])) }
  if (rows.best?.length) s.best = { ...s.best, ...Object.fromEntries(rows.best.map((r) => [r.game, r.score])) }
  if (rows.flags?.length) s.skipClozeIntro = true
  if (rows.profile?.length) s.profile = { ...s.profile, ...rows.profile[0] }

  if (rows.lists?.length) {
    const words = new Map(s.lists.map((l) => [l.id, l.words]))
    const placed = place(s.lists, (l) => l.id, rows.lists.map((r) => ({ id: r.id, item: r.deleted ? undefined : { id: r.id, name: r.name, updatedAt: r.updatedAt, words: words.get(r.id) ?? [] } })))
    // The app adds new lists at the end, and their ids are the time they were made
    const isNew = (l: WordList) => !words.has(l.id)
    s.lists = [...placed.filter((l) => !isNew(l)), ...placed.filter(isNew).sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true }))]
  }
  if (rows.words?.length) {
    const byList = new Map<string, Row<'words'>[]>()
    for (const r of rows.words) byList.set(r.list, [...(byList.get(r.list) ?? []), r])
    s.lists = s.lists.map((l) => {
      const mine = byList.get(l.id)
      if (!mine) return l
      const words = place(l.words, (w) => w.id, mine.map(({ word, deleted, pinyin, vi, addedAt, updatedAt }) => ({ id: word, item: deleted ? undefined : { id: word, pinyin, vi, addedAt, updatedAt } })))
      return { ...l, words: byTime(words, (w) => w.addedAt) }
    })
  }
  if (rows.favorites?.length) s.favorites = place(s.favorites, (id) => id, byTime(rows.favorites, (r) => r.updatedAt).map((r) => ({ id: r.lesson, item: r.deleted ? undefined : r.lesson })))
  if (rows.reads?.length) {
    const gone = new Set(rows.reads.filter((r) => r.deleted).map((r) => r.article))
    const read = rows.reads.filter((r) => !r.deleted).map((r) => [r.article, r.updatedAt])
    s.reads = Object.fromEntries([...Object.entries(s.reads).filter(([id]) => !gone.has(id)), ...read])
  }
  if (rows.videos?.length) {
    s.videos = byTime(place(s.videos, (v) => v.id, rows.videos.map(({ id, title, lesson, updatedAt, deleted }) => ({ id, item: deleted ? undefined : { id, title, ...(lesson && { lesson }), updatedAt } }))), (v) => v.updatedAt)
    const gone = new Set(rows.videos.filter((r) => r.deleted).map((r) => `yt-${r.id}`))
    const without = <T,>(all: Record<string, T>) => Object.fromEntries(Object.entries(all).filter(([id]) => !gone.has(id)))
    if (gone.size) Object.assign(s, { dictation: without(s.dictation), shadowing: without(s.shadowing) })
  }
  if (rows.scores?.length) {
    const all = { dictation: { ...s.dictation }, shadowing: { ...s.shadowing } }
    for (const { mode, lesson, sentence, score } of rows.scores) all[mode][lesson] = { ...all[mode][lesson], [sentence]: score }
    Object.assign(s, all)
  }
  if (rows.talks?.length) s.talks = byTime(place(s.talks, (t) => t.id, rows.talks.map((t) => ({ id: t.id, item: t }))), (t) => t.at).slice(0, 50)
  if (rows.scenarios?.length) s.scenarios = byTime(place(s.scenarios, (x) => x.id, rows.scenarios.map((r) => ({ id: r.id, item: r.data ? { ...r.data, updatedAt: r.updatedAt } : undefined }))), (x) => x.updatedAt)
  return s
}
