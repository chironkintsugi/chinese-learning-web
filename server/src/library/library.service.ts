import { Injectable } from '@nestjs/common'
import { LessonSentences, Library } from '@schinese/shared'
import { AppError } from '../common/app-error.js'
import { PrismaService } from '../prisma/prisma.service.js'

/** Learners get only what was published: every query here leaves out drafts and hidden lessons, and no other column is read. */
const VISIBLE = { publishedVersion: { not: null }, hidden: false }

@Injectable()
export class LibraryService {
  constructor(private readonly prisma: PrismaService) {}

  async list() {
    const rows = await this.prisma.lesson.findMany({
      where: VISIBLE, orderBy: [{ publishedAt: 'desc' }, { id: 'desc' }], select: { id: true, publishedVersion: true, published: true },
    })
    return Library.parse({ items: rows.map((r) => ({ ...(r.published as object), id: r.id, version: r.publishedVersion })) })
  }

  async sentences(id: string) {
    const row = await this.prisma.lesson.findFirst({ where: { ...VISIBLE, id }, select: { publishedVersion: true, publishedSentences: true } })
    if (!row) throw new AppError(404, 'no_lesson', 'This lesson does not exist')
    return LessonSentences.parse({ version: row.publishedVersion, sentences: row.publishedSentences })
  }
}
