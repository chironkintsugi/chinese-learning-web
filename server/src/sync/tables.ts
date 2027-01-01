import type { Row } from '@schinese/shared'
import { Prisma } from '../generated/prisma/client.js'

/** Kinds that have a table of their own; the profile and the flags are columns of users. */
export type TableKind = keyof typeof TABLES
type Columns = Record<string, unknown>
/** The part of a Prisma model that is used here, without its types, which differ for every table. */
type Model = {
  findMany(args: object): Promise<any[]>
  createMany(args: object): Promise<unknown>
  deleteMany(args: object): Promise<unknown>
}
type Table<R> = {
  model: (tx: Prisma.TransactionClient) => Model
  /** Key columns besides user_id. */
  id: (row: R, deviceId: string) => Columns
  /** The other columns. */
  rest: (row: R) => Columns
  read: (columns: any) => R
}

export const toDay = (day: string) => new Date(`${day}T00:00:00Z`)
export const fromDay = (day: Date) => day.toISOString().slice(0, 10)
const json = (value: unknown) => value ?? Prisma.DbNull

type Dated = { updatedAt: number; deleted: boolean }
const toDated = ({ updatedAt, deleted }: Dated) => ({ updatedAt: new Date(updatedAt), deletedAt: deleted ? new Date(updatedAt) : null })
const fromDated = (c: { updatedAt: Date; deletedAt: Date | null }): Dated => ({ updatedAt: c.updatedAt.getTime(), deleted: !!c.deletedAt })

/** How the rows of the protocol are kept in the database. Times are converted only here. */
const TABLES = {
  checkins: {
    model: (tx) => tx.checkIn,
    id: (r) => ({ day: toDay(r.day) }), rest: () => ({}),
    read: (c) => ({ day: fromDay(c.day) }),
  } as Table<Row<'checkins'>>,
  minutes: {
    model: (tx) => tx.practiceMinutes,
    id: (r, deviceId) => ({ deviceId, day: toDay(r.day), skill: r.skill }), rest: (r) => ({ minutes: r.minutes }),
    read: (c) => ({ day: fromDay(c.day), skill: c.skill, minutes: c.minutes }),
  } as Table<Row<'minutes'>>,
  scores: {
    model: (tx) => tx.sentenceScore,
    id: (r) => ({ mode: r.mode, lessonId: r.lesson, sentence: r.sentence }), rest: (r) => ({ score: r.score }),
    read: (c) => ({ mode: c.mode, lesson: c.lessonId, sentence: c.sentence, score: c.score }),
  } as Table<Row<'scores'>>,
  cards: {
    model: (tx) => tx.card,
    id: (r) => ({ word: r.word }), rest: (r) => ({ due: new Date(r.due), days: r.days, ease: r.ease, reviewedAt: new Date(r.reviewedAt) }),
    read: (c) => ({ word: c.word, due: c.due.getTime(), days: c.days, ease: c.ease, reviewedAt: c.reviewedAt.getTime() }),
  } as Table<Row<'cards'>>,
  lists: {
    model: (tx) => tx.wordList,
    id: (r) => ({ id: r.id }), rest: (r) => ({ name: r.name, ...toDated(r) }),
    read: (c) => ({ id: c.id, name: c.name, ...fromDated(c) }),
  } as Table<Row<'lists'>>,
  words: {
    model: (tx) => tx.listWord,
    id: (r) => ({ listId: r.list, word: r.word }), rest: (r) => ({ pinyin: r.pinyin, vi: r.vi, addedAt: new Date(r.addedAt), ...toDated(r) }),
    read: (c) => ({ list: c.listId, word: c.word, pinyin: c.pinyin, vi: c.vi, addedAt: c.addedAt.getTime(), ...fromDated(c) }),
  } as Table<Row<'words'>>,
  favorites: {
    model: (tx) => tx.favorite,
    id: (r) => ({ lessonId: r.lesson }), rest: toDated,
    read: (c) => ({ lesson: c.lessonId, ...fromDated(c) }),
  } as Table<Row<'favorites'>>,
  reads: {
    model: (tx) => tx.articleRead,
    id: (r) => ({ articleId: r.article }), rest: toDated,
    read: (c) => ({ article: c.articleId, ...fromDated(c) }),
  } as Table<Row<'reads'>>,
  videos: {
    model: (tx) => tx.video,
    id: (r) => ({ id: r.id }), rest: (r) => ({ title: r.title, lesson: json(r.lesson), ...toDated(r) }),
    read: (c) => ({ id: c.id, title: c.title, lesson: c.lesson, ...fromDated(c) }),
  } as Table<Row<'videos'>>,
  talks: {
    model: (tx) => tx.talk,
    id: (r) => ({ id: r.id }),
    rest: (r) => ({ scenarioId: r.scenarioId, title: r.title, partner: r.partner, at: new Date(r.at), used: r.used, total: r.total, lines: r.lines }),
    read: (c) => ({ id: c.id, scenarioId: c.scenarioId, title: c.title, partner: c.partner, at: c.at.getTime(), used: c.used, total: c.total, lines: c.lines }),
  } as Table<Row<'talks'>>,
  scenarios: {
    model: (tx) => tx.scenario,
    id: (r) => ({ id: r.id }), rest: (r) => ({ data: json(r.data), ...toDated(r) }),
    read: (c) => ({ id: c.id, data: c.data, ...fromDated(c) }),
  } as Table<Row<'scenarios'>>,
  best: {
    model: (tx) => tx.gameBest,
    id: (r) => ({ game: r.game }), rest: (r) => ({ score: r.score }),
    read: (c) => ({ game: c.game, score: c.score }),
  } as Table<Row<'best'>>,
}

export const TABLE_KINDS = Object.keys(TABLES) as TableKind[]

export function tableOf<K extends keyof typeof TABLES>(kind: K) {
  return TABLES[kind] as unknown as Table<Row<K>>
}
