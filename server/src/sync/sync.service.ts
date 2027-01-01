import { Injectable } from '@nestjs/common'
import { fingerprint, keyOf, merge, type Changes, type Row, type EraseData, type Erased, type SyncRequest, type SyncResponse } from '@schinese/shared'
import { AppError } from '../common/app-error.js'
import type { Prisma } from '../generated/prisma/client.js'
import { PrismaService } from '../prisma/prisma.service.js'
import { fromDay, TABLE_KINDS, tableOf, toDay, type TableKind } from './tables.js'

const DAY = 24 * 3_600_000
/** The app shows no more than this. */
const TALKS = 50
/** Columns of users that sync. */
const OWN = { rev: true, ownRev: true, epoch: true, premiumUntil: true, first: true, last: true, avatar: true, profileUpdatedAt: true, skipClozeIntro: true } satisfies Prisma.UserSelect
type Own = Prisma.UserGetPayload<{ select: typeof OWN }>
/** One request while it is worked on. now: nothing may have changed later than this. */
type Step = { tx: Prisma.TransactionClient; userId: string; deviceId: string; rev: bigint; now: number }
type Dated = { deleted: boolean }

/** Somebody else has signed in with this browser, and an old tab still acts for the first person. */
const checkOwner = (id: string, userId: string) => {
  if (userId !== id) throw new AppError(409, 'other_account', 'The session belongs to another account')
}

@Injectable()
export class SyncService {
  constructor(private readonly prisma: PrismaService) {}

  sync(id: string, { userId, deviceId, epoch, since, changes }: SyncRequest): Promise<SyncResponse> {
    checkOwner(id, userId)
    return this.prisma.$transaction(async (tx) => {
      // Locks the user first: syncs of one person run one after the other, so that no smaller rev can appear later
      const [me] = await tx.user.updateManyAndReturn({ where: { id }, data: { rev: { increment: 1 } }, select: OWN })
      if (!me) throw new AppError(401, 'unauthorized', 'Sign in first')
      if (epoch !== undefined && epoch !== me.epoch) throw new AppError(409, 'stale_epoch', 'The data was erased or restored meanwhile')
      const step: Step = { tx, userId: id, deviceId, rev: me.rev, now: Date.now() }
      await this.save(step, changes)
      const own = await this.saveOwn(step, me, changes)
      return {
        epoch: me.epoch, rev: Number(me.rev), premiumUntil: me.premiumUntil?.getTime() ?? null,
        changes: { ...(await this.changedSince(step, since)), ...(own.ownRev > since && ownRows(own)) },
      }
    }, { timeout: 20_000, maxWait: 10_000 })
  }

  /** Removes everything that was learned. The new epoch keeps devices from bringing it back; name, picture and Premium stay. */
  erase(id: string, { userId }: EraseData): Promise<Erased> {
    checkOwner(id, userId)
    return this.prisma.$transaction(async (tx) => {
      // Locks the user first, like a sync does
      const [me] = await tx.user.updateManyAndReturn({
        where: { id }, data: { epoch: { increment: 1 }, rev: { increment: 1 }, skipClozeIntro: false }, select: { epoch: true },
      })
      if (!me) throw new AppError(401, 'unauthorized', 'Sign in first')
      for (const kind of TABLE_KINDS) await tableOf(kind).model(tx).deleteMany({ where: { userId: id } })
      return me
    }, { timeout: 20_000, maxWait: 10_000 })
  }

  private async save(step: Step, changes: Changes) {
    const { tx, userId, rev, now } = step
    // A clock ahead by more than a time zone: ignored instead of refused, or one such day would block that device for ever
    const lastDay = fromDay(new Date(now + DAY))
    await this.merge(step, 'checkins', changes.checkins?.filter((r) => r.day <= lastDay))
    await this.merge(step, 'minutes', changes.minutes?.filter((r) => r.day <= lastDay))
    await this.merge(step, 'cards', changes.cards?.map((r) => ({ ...r, reviewedAt: Math.min(r.reviewedAt, now) })))
    await this.merge(step, 'favorites', changes.favorites)
    await this.merge(step, 'reads', changes.reads)
    await this.merge(step, 'scenarios', changes.scenarios)
    await this.merge(step, 'talks', changes.talks)
    await this.merge(step, 'best', changes.best)

    // Whoever deleted a list or video has dropped its words or scores. If it stays after all, they are sent once more.
    const lists = await this.merge(step, 'lists', changes.lists)
    await this.merge(step, 'words', changes.words)
    if (lists.kept.length) await tx.listWord.updateMany({ where: { userId, listId: { in: lists.kept.map((r) => r.id) } }, data: { rev } })

    const videos = await this.merge(step, 'videos', changes.videos)
    const lessons = (rows: { id: string }[]) => ({ userId, lessonId: { in: rows.map((r) => `yt-${r.id}`) } })
    if (videos.gone.length) await tx.sentenceScore.deleteMany({ where: lessons(videos.gone) })
    if (videos.kept.length) await tx.sentenceScore.updateMany({ where: lessons(videos.kept), data: { rev } })
    // Scores that another device still had for a deleted video
    const own = [...new Set(changes.scores?.map((r) => r.lesson).filter((id) => id.startsWith('yt-')).map((id) => id.slice(3)))]
    const deleted = own.length ? await tx.video.findMany({ where: { userId, id: { in: own }, deletedAt: { not: null } }, select: { id: true } }) : []
    const dropped = new Set(deleted.map((v) => `yt-${v.id}`))
    await this.merge(step, 'scores', changes.scores?.filter((r) => !dropped.has(r.lesson)))
  }

  /**
   * Merges rows into their table. A row that loses is not stored, but the stored one gets the new rev, so that the
   * sender learns about it. gone: deleted by this request; kept: not deleted, although this or an earlier request did.
   */
  private async merge<K extends TableKind>({ tx, userId, deviceId, rev, now }: Step, kind: K, sent: Row<K>[] = []) {
    const table = tableOf(kind)
    const model = table.model(tx)
    const rows = new Map<string, Row<K>>()
    for (const given of sent) {
      const row = 'updatedAt' in given ? { ...given, updatedAt: Math.min(given.updatedAt, now) } : given
      const key = keyOf(kind, row)
      const twice = rows.get(key)
      rows.set(key, twice ? merge(kind, twice, row) : row)
    }
    if (!rows.size) return { gone: [], kept: [] }
    const where = (some: Row<K>[]) => ({ userId, OR: some.map((r) => table.id(r, deviceId)) })
    const stored = new Map((await model.findMany({ where: where([...rows.values()]) })).map((c) => {
      const row = table.read(c)
      return [keyOf(kind, row), row] as const
    }))
    const changed = [...rows].flatMap(([key, row]): { before?: Row<K>; row: Row<K>; after: Row<K> }[] => {
      const before = stored.get(key)
      if (!before) return [{ row, after: row }]
      return fingerprint(before) === fingerprint(row) ? [] : [{ before, row, after: merge(kind, before, row) }]
    })
    const replaced = changed.flatMap((c) => c.before ?? [])
    if (replaced.length) await model.deleteMany({ where: where(replaced) })
    if (changed.length) await model.createMany({ data: changed.map(({ after }) => ({ userId, ...table.id(after, deviceId), ...table.rest(after), rev })) })
    const isDeleted = (row?: object) => !!(row as Dated | undefined)?.deleted
    return {
      gone: changed.filter((c) => isDeleted(c.after) && !isDeleted(c.before)).map((c) => c.after),
      kept: changed.filter((c) => !isDeleted(c.after) && (isDeleted(c.before) || isDeleted(c.row))).map((c) => c.after),
    }
  }

  /** Merges the profile and the flags, which are columns of users. */
  private async saveOwn({ tx, userId, rev, now }: Step, me: Own, { profile, flags }: Changes): Promise<Own> {
    const before = ownRows(me).profile?.[0]
    const sent = profile?.length ? profile.map((r) => ({ ...r, updatedAt: Math.min(r.updatedAt, now) })).reduce((a, b) => merge('profile', a, b)) : undefined
    const skipClozeIntro = me.skipClozeIntro || !!flags?.length
    const same = !sent || (before && fingerprint(before) === fingerprint(sent))
    if (same && skipClozeIntro === me.skipClozeIntro) return me
    const { updatedAt, ...after } = before && sent ? merge('profile', before, sent) : sent ?? before ?? { updatedAt: undefined }
    return tx.user.update({
      where: { id: userId }, select: OWN,
      data: { ...after, profileUpdatedAt: updatedAt === undefined ? undefined : new Date(updatedAt), skipClozeIntro, ownRev: rev },
    })
  }

  private async changedSince(step: Step, since: number): Promise<Changes> {
    const read = async <K extends TableKind>(kind: K, more: object = {}): Promise<Row<K>[]> => {
      const table = tableOf(kind)
      return (await table.model(step.tx).findMany({ where: { userId: step.userId, rev: { gt: since } }, ...more })).map(table.read)
    }
    return {
      checkins: await read('checkins'), minutes: await this.minutesSince(step, since), scores: await read('scores'), cards: await read('cards'),
      lists: await read('lists'), words: await read('words'), favorites: await read('favorites'), reads: await read('reads'), videos: await read('videos'),
      talks: await read('talks', { orderBy: { at: 'desc' }, take: TALKS }), scenarios: await read('scenarios'), best: await read('best'),
    }
  }

  /** For every changed day and skill what all other devices have together; the sender adds its own. */
  private async minutesSince({ tx, userId, deviceId }: Step, since: number): Promise<Row<'minutes'>[]> {
    const changed = await tx.practiceMinutes.findMany({ where: { userId, rev: { gt: since }, deviceId: { not: deviceId } }, distinct: ['day', 'skill'], select: { day: true, skill: true } })
    if (!changed.length) return []
    const days = [...new Set(changed.map((c) => fromDay(c.day)))].map(toDay)
    const sums = await tx.practiceMinutes.groupBy({ by: ['day', 'skill'], where: { userId, deviceId: { not: deviceId }, day: { in: days } }, _sum: { minutes: true } })
    return sums.map((s) => ({ day: fromDay(s.day), skill: s.skill as Row<'minutes'>['skill'], minutes: s._sum.minutes ?? 0 }))
  }
}

function ownRows({ first, last, avatar, profileUpdatedAt, skipClozeIntro }: Own): Pick<Changes, 'profile' | 'flags'> {
  return {
    ...(profileUpdatedAt && { profile: [{ first, last, avatar, updatedAt: profileUpdatedAt.getTime() }] }),
    ...(skipClozeIntro && { flags: [{ id: 'skipClozeIntro' as const }] }),
  }
}
