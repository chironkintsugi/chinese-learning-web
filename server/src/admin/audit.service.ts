import { Injectable } from '@nestjs/common'
import type { Action, LogDetail, LogPage, LogQuery } from '@schinese/shared'
import type { Prisma } from '../generated/prisma/client.js'
import { PrismaService } from '../prisma/prisma.service.js'

/** The web app states it in words: change both together. */
const KEPT = 365 * 24 * 60 * 60 * 1000
const oldest = () => new Date(Date.now() - KEPT)

/** The columns of a Person. */
export const PERSON = { id: true, email: true, first: true, last: true } satisfies Prisma.UserSelect

/** The log of the admin area. */
@Injectable()
export class AuditService {
  constructor(private readonly prisma: PrismaService) {}

  /** Runs in the transaction of the change, so that neither exists without the other. subjectId is null when it is not about a person. */
  async write(tx: Prisma.TransactionClient, actorId: string, action: Action, subjectId: string | null, detail: LogDetail) {
    await tx.auditEntry.deleteMany({ where: { at: { lt: oldest() } } })
    await tx.auditEntry.create({ data: { actorId, action, subjectId, detail } })
  }

  async list({ cursor, limit }: LogQuery): Promise<LogPage> {
    const rows = await this.prisma.auditEntry.findMany({
      where: { id: { lt: cursor }, at: { gte: oldest() } }, orderBy: { id: 'desc' }, take: limit + 1,
      select: { id: true, at: true, action: true, actor: { select: PERSON }, subject: { select: PERSON }, detail: true },
    })
    const items = rows.slice(0, limit).map((r) => ({ ...r, at: r.at.toISOString(), detail: r.detail as LogDetail }))
    return { items, nextCursor: rows.length > limit ? items[limit - 1].id : null }
  }
}
