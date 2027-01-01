import { createHash } from 'node:crypto'
import { Injectable } from '@nestjs/common'
import { Role, type ImportPage, type ImportQuery, type ImportRef, type SameTexts, type UndoneImport } from '@schinese/shared'
import { AppError } from '../common/app-error.js'
import type { Prisma } from '../generated/prisma/client.js'
import { PrismaService } from '../prisma/prisma.service.js'
import { AuditService } from './audit.service.js'
import { COLLEAGUE, cursorOf, olderThan, otherThan } from './writing.js'

/** Still as it came: nobody has saved, submitted or approved it since. */
const UNTOUCHED = { version: 1, state: 'draft', versions: { none: {} } } satisfies Prisma.ArticleWhereInput

/** How a text is found again; key comes from textKey(). */
export const hashOf = (key: string) => (key ? createHash('sha256').update(key).digest('hex') : null)

@Injectable()
export class ImportsService {
  constructor(private readonly prisma: PrismaService, private readonly audit: AuditService) {}

  /** Those of which something is left. */
  async list({ cursor, limit }: ImportQuery): Promise<ImportPage> {
    const rows = await this.prisma.import.findMany({
      where: { articles: { some: {} }, ...olderThan(cursor, 'createdAt') }, orderBy: [{ createdAt: 'desc' }, { id: 'desc' }], take: limit + 1,
      select: { id: true, name: true, createdAt: true, author: COLLEAGUE, _count: { select: { articles: true } } },
    })
    const shown = rows.slice(0, limit)
    const untouched = await this.prisma.article.groupBy({ by: ['importId'], where: { importId: { in: shown.map((r) => r.id) }, ...UNTOUCHED }, _count: true })
    return {
      items: shown.map(({ _count, createdAt, ...r }) => ({
        ...r, createdAt: createdAt.toISOString(), articles: _count.articles, untouched: untouched.find((u) => u.importId === r.id)?._count ?? 0,
      })),
      nextCursor: cursorOf(rows.map((r) => ({ id: r.id, updatedAt: r.createdAt })), limit),
    }
  }

  async compare(texts: string[]): Promise<SameTexts> {
    const hashes = texts.map(hashOf)
    const found = await this.prisma.article.findMany({
      where: { textHash: { in: hashes.flatMap((h) => h ?? []) } }, orderBy: { createdAt: 'asc' }, select: { id: true, title: true, textHash: true },
    })
    const first = new Map(found.reverse().map(({ textHash, ...a }) => [textHash, a]))
    return { items: hashes.map((h) => first.get(h) ?? null) }
  }

  /** In the transaction that adds an article. The first one of an upload creates it and stands in the log for all of them. */
  async join(tx: Prisma.TransactionClient, actorId: string, { id, name }: ImportRef) {
    // Two articles of one upload that arrive at once wait here for each other
    const { count } = await tx.import.createMany({ data: { id, name, authorId: actorId }, skipDuplicates: true })
    if (count) await this.audit.write(tx, actorId, 'import.added', null, { import: id })
    else if ((await tx.import.findUnique({ where: { id }, select: { authorId: true } }))?.authorId !== actorId) throw this.notAuthor()
  }

  async undo(actorId: string, id: string): Promise<UndoneImport> {
    return this.prisma.$transaction(async (tx) => {
      const role = Role.safeParse((await tx.user.findUnique({ where: { id: actorId }, select: { role: true } }))?.role).data
      if (!role) throw new AppError(404, 'not_found', 'Not found')
      await tx.$queryRaw`SELECT 1 FROM imports WHERE id = ${id}::uuid FOR UPDATE`
      const row = await tx.import.findUnique({ where: { id }, select: { authorId: true } })
      if (!row) throw new AppError(404, 'no_import', 'This upload does not exist')
      if (role !== 'admin' && row.authorId !== actorId) throw this.notAuthor()
      // Whoever is saving one of them at this moment comes first, and it then stays
      await tx.$queryRaw`SELECT 1 FROM articles WHERE import_id = ${id}::uuid ORDER BY id FOR UPDATE`
      const { count: deleted } = await tx.article.deleteMany({ where: { importId: id, ...UNTOUCHED } })
      const kept = await tx.article.count({ where: { importId: id } })
      if (!kept) await tx.import.delete({ where: { id } })
      if (deleted) await this.audit.write(tx, actorId, 'import.undone', otherThan(actorId, row.authorId), { import: id, articles: deleted })
      return { deleted, kept }
    })
  }

  private notAuthor = () => new AppError(403, 'not_author', 'Editors change only their own uploads')
}
