import { isDeepStrictEqual } from 'node:util'
import { Injectable } from '@nestjs/common'
import { LessonItem, Role, SaveLesson, StaffLesson, type LessonList, type LessonQuery } from '@schinese/shared'
import { AppError } from '../common/app-error.js'
import type { Prisma } from '../generated/prisma/client.js'
import { PrismaService } from '../prisma/prisma.service.js'
import { AuditService } from './audit.service.js'
import { COLLEAGUE, cursorOf, goesOn, olderThan, otherThan, PEOPLE } from './writing.js'

type Row = Prisma.LessonGetPayload<{ include: typeof PEOPLE }>
const toLesson = (r: Row) => StaffLesson.parse({ ...r, createdAt: r.createdAt.toISOString(), updatedAt: r.updatedAt.toISOString() })

@Injectable()
export class LessonsService {
  constructor(private readonly prisma: PrismaService, private readonly audit: AuditService) {}

  async list(userId: string, { show, video, cursor, limit }: LessonQuery): Promise<LessonList> {
    const rows = await this.prisma.lesson.findMany({
      where: { ...(show === 'mine' && { authorId: userId }), ...(video && { youtubeId: video }), ...olderThan(cursor) },
      orderBy: [{ updatedAt: 'desc' }, { id: 'desc' }], take: limit + 1,
      select: { id: true, title: true, cover: true, emoji: true, category: true, youtubeId: true, level: true, length: true, author: COLLEAGUE, updatedAt: true },
    })
    return { items: rows.slice(0, limit).map((r) => LessonItem.parse({ ...r, updatedAt: r.updatedAt.toISOString() })), nextCursor: cursorOf(rows, limit) }
  }

  async get(id: string) {
    const row = await this.prisma.lesson.findUnique({ where: { id }, include: PEOPLE })
    if (!row) throw this.unknown()
    return toLesson(row)
  }

  /** Sending the same again changes nothing, so a browser may repeat a request whose answer got lost. */
  async save(actorId: string, id: string, { version, ...content }: SaveLesson) {
    return this.prisma.$transaction(async (tx) => {
      const actor = await tx.user.findUnique({ where: { id: actorId }, select: { role: true } })
      const role = Role.safeParse(actor?.role).data
      if (!role) throw new AppError(404, 'not_found', 'Not found')
      // Two people who save at the same moment wait here for each other
      await tx.$queryRaw`SELECT 1 FROM lessons WHERE id = ${id} FOR UPDATE`
      const row = await tx.lesson.findUnique({ where: { id }, include: PEOPLE })
      const before = row && toLesson(row)
      if (before && role !== 'admin' && before.author?.id !== actorId) throw new AppError(403, 'not_author', 'Editors change only their own lessons')
      if (before && isDeepStrictEqual({ ...content, version: before.version }, SaveLesson.parse(before))) return before
      if (before ? before.version !== version : version) throw before ? this.outdated() : this.unknown()

      const updatedAt = new Date()
      const data = { ...content, length: content.sentences.length, editorId: actorId, updatedAt }
      if (!before) {
        const { count } = await tx.lesson.createMany({ data: { ...data, id, authorId: actorId, createdAt: updatedAt }, skipDuplicates: true })
        // The same new lesson arrived twice at once
        if (!count) throw this.outdated()
        await this.audit.write(tx, actorId, 'lesson.added', null, { lesson: id })
      } else {
        await tx.lesson.update({ where: { id }, data: { ...data, version: { increment: 1 } } })
        if (!goesOn(before, actorId, updatedAt)) await this.audit.write(tx, actorId, 'lesson.changed', otherThan(actorId, before.author?.id), { lesson: id })
      }
      return toLesson(await tx.lesson.findUniqueOrThrow({ where: { id }, include: PEOPLE }))
    })
  }

  async remove(actorId: string, id: string) {
    await this.prisma.$transaction(async (tx) => {
      const gone = await tx.lesson.findUnique({ where: { id }, select: { authorId: true } })
      // Of two who delete at once, one finds nothing left
      if (!gone || !(await tx.lesson.deleteMany({ where: { id } })).count) throw this.unknown()
      await this.audit.write(tx, actorId, 'lesson.deleted', otherThan(actorId, gone.authorId), { lesson: id })
    })
  }

  private unknown = () => new AppError(404, 'no_lesson', 'This lesson does not exist')
  private outdated = () => new AppError(409, 'lesson_changed', 'Somebody else has saved this lesson meanwhile')
}
