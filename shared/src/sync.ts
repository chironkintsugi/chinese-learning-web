import { z } from 'zod'
import { Avatar, Name } from './profile.ts'
import { better } from './score.ts'

/** What one request may hold. The client sends more in several requests. */
export const MAX_CHANGES = 1000
/** Of the JSON of all changes in one request, in bytes; the server accepts 1 MB altogether. */
export const MAX_BYTES = 900_000

// PostgreSQL stores neither NUL nor half of a surrogate pair
const storable = (s: string) => !s.includes('\0') && !/\p{Surrogate}/u.test(s)
const text = (max: number) => z.string().max(max).refine(storable)
/** Tabs separate the parts of a key, see keyOf(). */
const Id = text(100).min(1).refine((s) => !s.includes('\t'))
/** Epoch milliseconds, up to the year 9999. */
const Time = z.number().int().min(0).max(253_402_300_799_999)
/** The learner's local day. */
const Day = z.iso.date().refine((d) => d >= '2000-01-01')
/** Changed at that client time; 0 = from before changes were dated. A deletion is a change too, and keeps no content. */
const dated = { updatedAt: Time, deleted: z.boolean() }

const Sentence = z.object({
  hanzi: text(2000), pinyin: z.array(text(40)).max(2000), vi: text(4000), start: z.number().optional(), end: z.number().optional(),
})
const Lesson = z.object({
  id: Id, hsk: z.number(), minutes: z.number(), hanzi: text(2000), emoji: text(40), title: text(1000), youtubeId: text(100).optional(), hue: z.number(),
  sentences: z.array(Sentence).max(10_000),
})
const Scenario = z.object({
  id: Id, title: text(1000), context: text(10_000), hsk: z.number(), emoji: text(40), hue: z.number(), partner: text(1000), role: text(1000),
  turns: z.array(z.object({ say: text(5000), vi: text(5000), hints: z.array(z.tuple([text(1000), text(1000)])).max(100), sample: text(5000) })).max(500),
  close: z.tuple([text(5000), text(5000)]), custom: z.boolean().optional(),
})

/** Kinds of practice that count time. */
const Skill = z.enum(['dictation', 'shadowing', 'vocab', 'speaking', 'reading'])

/** One row per thing that can change by itself, see "What syncs" in docs/specs/accounts-and-sync.md. */
export const ROWS = {
  checkins: z.object({ day: Day }),
  /** From a client: the total of that device. From the server: the sum of all other devices. */
  minutes: z.object({ day: Day, skill: Skill, minutes: z.number().min(0).max(100_000) }),
  scores: z.object({ mode: z.enum(['dictation', 'shadowing']), lesson: Id, sentence: z.number().int().min(0).max(100_000), score: z.number().int().min(0).max(100).nullable() }),
  cards: z.object({ word: Id, due: Time, days: z.number().int().min(0).max(100_000), ease: z.number().min(0).max(100_000), reviewedAt: Time }),
  lists: z.object({ id: Id, name: text(1000), ...dated }),
  words: z.object({ list: Id, word: Id, pinyin: text(1000), vi: text(10_000), addedAt: Time, ...dated }),
  favorites: z.object({ lesson: Id, ...dated }),
  /** Articles marked as read; deleted: the mark was taken away. */
  reads: z.object({ article: z.uuid().toLowerCase(), ...dated }),
  videos: z.object({ id: Id, title: text(1000), lesson: Lesson.nullable(), ...dated }),
  talks: z.object({
    id: Id, scenarioId: Id, title: text(1000), partner: text(1000), at: Time, used: z.number().int().min(0).max(100_000), total: z.number().int().min(0).max(100_000),
    lines: z.array(z.object({ me: z.boolean(), text: text(5000) })).max(1000),
  }),
  /** data is null only when deleted. */
  scenarios: z.object({ id: Id, data: Scenario.nullable(), ...dated }).refine((r) => r.deleted || r.data),
  best: z.object({ game: Id, score: z.number().int().min(0).max(1_000_000_000) }),
  profile: z.object({ first: Name.refine(storable), last: Name.refine(storable), avatar: Avatar, updatedAt: Time }),
  /** Things that stay on once they were on. */
  flags: z.object({ id: z.enum(['skipClozeIntro']) }),
}
export type Kind = keyof typeof ROWS
export type Row<K extends Kind = Kind> = z.infer<(typeof ROWS)[K]>
export type Changes = { [K in Kind]?: Row<K>[] }
export const KINDS = Object.keys(ROWS) as Kind[]

/** What makes two rows of one kind the same thing. */
const KEYS: { [K in Kind]: (r: Row<K>) => (string | number)[] } = {
  checkins: (r) => [r.day],
  minutes: (r) => [r.day, r.skill],
  scores: (r) => [r.mode, r.lesson, r.sentence],
  cards: (r) => [r.word],
  lists: (r) => [r.id],
  words: (r) => [r.list, r.word],
  favorites: (r) => [r.lesson],
  reads: (r) => [r.article],
  videos: (r) => [r.id],
  talks: (r) => [r.id],
  scenarios: (r) => [r.id],
  best: (r) => [r.game],
  profile: () => [],
  flags: (r) => [r.id],
}
export const keyOf = <K extends Kind>(kind: K, row: Row<K>) => KEYS[kind](row).join('\t')

/** The same text for the same content, whatever the order of the fields; jsonb changes that order. */
export const fingerprint = (row: unknown) => JSON.stringify(row, (_, v) => (
  v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => (a < b ? -1 : 1))) : v
))

/** The row with the higher rank. A draw is settled by the content, so that the order of a and b never matters. */
const higher = <T>(a: T, b: T, rank: (r: T) => number[]) => {
  const [x, y] = [rank(a), rank(b)]
  const i = x.findIndex((n, j) => n !== y[j])
  return (i < 0 ? fingerprint(a) >= fingerprint(b) : x[i] > y[i]) ? a : b
}
const newest = <T extends { updatedAt: number }>(a: T, b: T) => higher(a, b, (r) => [r.updatedAt])

const MERGE: { [K in Kind]: (a: Row<K>, b: Row<K>) => Row<K> } = {
  checkins: (a) => a,
  minutes: (a, b) => higher(a, b, (r) => [r.minutes]),
  scores: (a, b) => (better(a.score, b.score) === a.score ? a : b),
  // Without a time, the review that leads further is probably the later one
  cards: (a, b) => higher(a, b, (r) => [r.reviewedAt, r.due, r.days, r.ease]),
  lists: newest,
  words: newest,
  favorites: newest,
  reads: newest,
  videos: newest,
  talks: (a, b) => higher(a, b, (r) => [r.at]),
  scenarios: newest,
  best: (a, b) => higher(a, b, (r) => [r.score]),
  profile: newest,
  flags: (a) => a,
}
/** Which of two rows with the same key stays. Doing it twice or in another order gives the same result. */
export const merge = <K extends Kind>(kind: K, a: Row<K>, b: Row<K>): Row<K> => MERGE[kind](a, b)

const lists = <T extends z.ZodType>(wrap: (row: (typeof ROWS)[Kind]) => T) =>
  Object.fromEntries(KINDS.map((k) => [k, wrap(ROWS[k])])) as Record<Kind, T>

export const SyncRequest = z.object({
  /** Whose data this is. The server refuses it if the session belongs to somebody else by now. */
  userId: z.uuid(),
  deviceId: z.uuid(),
  /** Missing until the server has answered this device once. */
  epoch: z.number().int().min(0).optional(),
  /** rev of the last answer; 0 asks for everything. */
  since: z.number().int().min(0).max(Number.MAX_SAFE_INTEGER),
  changes: z.object(lists((row) => z.array(row).max(MAX_CHANGES).optional()))
    .refine((c) => Object.values(c).reduce((n, rows) => n + (rows?.length ?? 0), 0) <= MAX_CHANGES, 'Too many changes') as unknown as z.ZodType<Changes>,
})
export type SyncRequest = z.infer<typeof SyncRequest>

const isNewSkill = (row: unknown) => {
  const skill = (row as { skill?: unknown } | null)?.skill
  return typeof skill === 'string' && !Skill.safeParse(skill).success
}
/** A tab from before an update leaves out the kinds of practice that it does not know, instead of refusing the whole answer. */
const KnownMinutes = z.array(z.unknown()).transform((rows) => rows.filter((r) => !isNewSkill(r))).pipe(z.array(ROWS.minutes))

export const SyncResponse = z.object({
  epoch: z.number().int(),
  rev: z.number().int(),
  /** Bought time, null if there never was any. Only the server decides it. */
  premiumUntil: z.number().nullable(),
  /** Everything of this user that changed after since, by whatever device. */
  changes: z.object({ ...lists((row) => z.array(row).optional()), minutes: KnownMinutes.optional() }) as unknown as z.ZodType<Changes>,
})
export type SyncResponse = z.infer<typeof SyncResponse>

/** userId as in SyncRequest: an old tab must not erase the data of somebody else. */
export const EraseData = z.object({ userId: z.uuid() })
export type EraseData = z.infer<typeof EraseData>
/** Devices that still have a smaller epoch start over. */
export const Erased = z.object({ epoch: z.number().int() })
export type Erased = z.infer<typeof Erased>
