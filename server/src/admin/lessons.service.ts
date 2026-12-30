import { isDeepStrictEqual } from 'node:util'
import { Injectable } from '@nestjs/common'
import { BUILT_IN_LESSONS, canRestore, keepsPlaces, LessonCard, LessonItem, minutesOf, missingInLesson, Role, SaveLesson, StaffLesson, type Action, type LessonList, type LessonQuery, type LessonSentence } from '@schinese/shared'
import { z } from 'zod'
import { AppError } from '../common/app-error.js'
import type { Prisma } from '../generated/prisma/client.js'
import { PrismaService } from '../prisma/prisma.service.js'
import { AuditService } from './audit.service.js'
import { COLLEAGUE, cursorOf, goesOn, olderThan, otherThan, PEOPLE } from './writing.js'

/** The sentences of a lesson that ships with the app, none for one that says "Sắp có"; undefined for all others. */
const shippedAs = (id: string) => (Object.hasOwn(BUILT_IN_LESSONS, id) ? BUILT_IN_LESSONS[id] : undefined)
/**
 * A restored lesson can be changed again under the same id. Browsers keep sentences by version, so its versions go on
 * from the time instead of starting at 1: people save less than once a second.
 */
const firstVersion = (id: string) => (shippedAs(id) ? Math.floor((Date.now() - Date.UTC(2026, 0)) / 1000) : 1)

type Row = Prisma.LessonGetPayload<{ include: typeof PEOPLE }>
const toLesson = (r: Row) => StaffLesson.parse({
  ...r, createdAt: r.createdAt.toISOString(), updatedAt: r.updatedAt.toISOString(), publishedAt: r.publishedAt?.toISOString() ?? null,
  publishedHanzi: (r.publishedSentences as LessonSentence[] | null)?.map((s) => s.hanzi) ?? null,
})

@Injectable()
export class LessonsService {
  constructor(private readonly prisma: PrismaService, private readonly audit: AuditService) {}

  async list(userId: string, { show, video, cursor, limit }: LessonQuery): Promise<LessonList> {
    const rows = await this.prisma.lesson.findMany({
      where: { ...(show === 'mine' && { authorId: userId }), ...(show === 'waiting' && { submittedVersion: { not: null } }), ...(show === 'built-in' && { id: { in: Object.keys(BUILT_IN_LESSONS) } }), ...(video && { youtubeId: video }), ...olderThan(cursor) },
      orderBy: [{ updatedAt: 'desc' }, { id: 'desc' }], take: limit + 1,
      select: {
        id: true, title: true, cover: true, emoji: true, category: true, youtubeId: true, level: true, length: true, author: COLLEAGUE, updatedAt: true,
        version: true, submittedVersion: true, publishedVersion: true, hidden: true,
      },
    })
    return { items: rows.slice(0, limit).map((r) => LessonItem.parse({ ...r, updatedAt: r.updatedAt.toISOString() })), nextCursor: cursorOf(rows, limit) }
  }

  /** undefined: it ships with the app, and nobody has changed it. */
  async get(id: string) {
    const row = await this.prisma.lesson.findUnique({ where: { id }, include: PEOPLE })
    if (!row && !shippedAs(id)) throw this.unknown()
    return row ? toLesson(row) : undefined
  }

  /** Sending the same again changes nothing, so a browser may repeat a request whose answer got lost. */
  async save(actorId: string, id: string, { version, ...content }: SaveLesson) {
    return this.prisma.$transaction(async (tx) => {
      const { role, before } = await this.open(tx, actorId, id)
      if (before && isDeepStrictEqual({ ...content, version: before.version }, SaveLesson.parse(before))) return before
      const shipped = shippedAs(id)
      if (!before && !shipped && !z.uuid().safeParse(id).success) throw this.unknown()
      if (before ? before.version !== version : version) throw before ? this.outdated() : this.unknown()
      // Otherwise it would change under the eyes of whoever is reading it to publish it
      if (before && before.submittedVersion !== null && role !== 'admin') throw new AppError(409, 'lesson_waiting', 'Take the lesson back before changing it')
      const hanzi = content.sentences.map((s) => s.hanzi)
      if ([before?.publishedHanzi, shipped].some((known) => known?.length && !keepsPlaces(known, hanzi))) {
        throw new AppError(409, 'sentences_fixed', 'Learners have scores for the sentences of this lesson')
      }

      const updatedAt = new Date()
      const data = { ...content, length: content.sentences.length, editorId: actorId, updatedAt }
      if (!before) {
        const { count } = await tx.lesson.createMany({ data: { ...data, id, version: firstVersion(id), authorId: actorId, createdAt: updatedAt }, skipDuplicates: true })
        // The same new lesson arrived twice at once
        if (!count) throw this.outdated()
        await this.audit.write(tx, actorId, shipped ? 'lesson.changed' : 'lesson.added', null, { lesson: id })
      } else {
        await tx.lesson.update({ where: { id }, data: { ...data, version: { increment: 1 }, ...(before.submittedVersion !== null && { submittedVersion: before.version + 1 }) } })
        if (!goesOn(before, actorId, updatedAt)) await this.audit.write(tx, actorId, 'lesson.changed', otherThan(actorId, before.author?.id), { lesson: id })
      }
      return toLesson(await tx.lesson.findUniqueOrThrow({ where: { id }, include: PEOPLE }))
    })
  }

  /** Asks an admin to publish this version. */
  async submit(actorId: string, id: string, version: number) {
    return this.step(actorId, id, 'lesson.submitted', (now) => {
      this.sameAndWhole(now, version)
      return now.submittedVersion === version || now.publishedVersion === version ? null : { submittedVersion: version }
    })
  }

  async withdraw(actorId: string, id: string) {
    return this.step(actorId, id, 'lesson.withdrawn', (now) => (now.submittedVersion === null ? null : { submittedVersion: null }))
  }

  /** Learners get this version. A hidden lesson becomes visible again. */
  async publish(actorId: string, id: string, version: number) {
    return this.step(actorId, id, 'lesson.published', (now) => {
      this.sameAndWhole(now, version)
      if (now.publishedVersion === version && !now.hidden) return null
      return {
        published: LessonCard.parse({ ...now, minutes: minutesOf(now.sentences), length: now.sentences.length }), publishedSentences: now.sentences,
        publishedVersion: version, publishedAt: now.publishedAt ?? new Date(), submittedVersion: null, hidden: false,
      }
    })
  }

  async hide(actorId: string, id: string, hidden: boolean) {
    return this.step(actorId, id, hidden ? 'lesson.hidden' : 'lesson.shown', (now) => {
      if (now.publishedVersion === null) throw new AppError(409, 'lesson_unpublished', 'Learners have never seen this lesson')
      return now.hidden === hidden ? null : { hidden }
    })
  }

  /**
   * Only what learners have never seen; the rest is hidden, because their scores belong to it. A changed lesson of the
   * app gives way to what the app ships, which has the same sentences at the same places.
   */
  async remove(actorId: string, id: string) {
    await this.prisma.$transaction(async (tx) => {
      const { before } = await this.open(tx, actorId, id)
      if (!before) throw this.unknown()
      const shipped = shippedAs(id)
      if (!canRestore(before, shipped ?? [])) throw new AppError(409, 'lesson_published', 'Hide a lesson that learners know')
      await tx.lesson.delete({ where: { id } })
      await this.audit.write(tx, actorId, shipped ? 'lesson.restored' : 'lesson.deleted', otherThan(actorId, before.author?.id), { lesson: id })
    })
  }

  /** Reads the lesson for somebody who may change it. Two people who do so at the same moment wait here for each other. */
  private async open(tx: Prisma.TransactionClient, actorId: string, id: string) {
    const actor = await tx.user.findUnique({ where: { id: actorId }, select: { role: true } })
    const role = Role.safeParse(actor?.role).data
    if (!role) throw new AppError(404, 'not_found', 'Not found')
    await tx.$queryRaw`SELECT 1 FROM lessons WHERE id = ${id} FOR UPDATE`
    const row = await tx.lesson.findUnique({ where: { id }, include: PEOPLE })
    const before = row && toLesson(row)
    if (before && role !== 'admin' && before.author?.id !== actorId) throw new AppError(403, 'not_author', 'Editors change only their own lessons')
    return { role, before }
  }

  /** One step on the way to learners. next answers null when nothing is left to do, as after a request that was sent twice. */
  private async step(actorId: string, id: string, action: Action, next: (now: StaffLesson) => Prisma.LessonUpdateInput | null) {
    return this.prisma.$transaction(async (tx) => {
      const { before } = await this.open(tx, actorId, id)
      if (!before) throw this.unknown()
      const data = next(before)
      if (!data) return before
      await this.audit.write(tx, actorId, action, otherThan(actorId, before.author?.id), { lesson: id })
      return toLesson(await tx.lesson.update({ where: { id }, data, include: PEOPLE }))
    })
  }

  private sameAndWhole(now: StaffLesson, version: number) {
    if (now.version !== version) throw this.outdated()
    if (missingInLesson(now).length) throw new AppError(409, 'lesson_incomplete', 'Something is missing in this lesson')
  }

  private unknown = () => new AppError(404, 'no_lesson', 'This lesson does not exist')
  private outdated = () => new AppError(409, 'lesson_changed', 'Somebody else has saved this lesson meanwhile')
}
