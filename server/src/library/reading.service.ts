import { Injectable } from '@nestjs/common'
import { allTopics, Reading, ReadingItem, ReadingTopics, TopicChange, type ReadingPage, type ReadingQuery, type Topic, type TopicSlug } from '@schinese/shared'
import { AppError } from '../common/app-error.js'
import type { Prisma } from '../generated/prisma/client.js'
import { PrismaService } from '../prisma/prisma.service.js'

/**
 * Learners get only approved versions whose time has come: every query here uses this, and nothing is read from the
 * table with the working copies.
 */
const visible = (now = new Date()) => ({
  visibleFrom: { lte: now }, AND: [{ OR: [{ visibleUntil: null }, { visibleUntil: { gt: now } }] }], article: { archived: false },
}) satisfies Prisma.ArticleVersionWhereInput

const NEWEST = [{ publishedAt: 'desc' }, { articleId: 'desc' }] satisfies Prisma.ArticleVersionOrderByWithRelationInput[]
const ITEM = { articleId: true, title: true, topic: true, moreTopics: true, level: true, hanzi: true, translated: true, publishedAt: true } satisfies Prisma.ArticleVersionSelect
type Row = Prisma.ArticleVersionGetPayload<{ select: typeof ITEM }>

/** Prisma hands these on as they are, and to PostgreSQL they stand for any text. */
const literal = (q: string) => q.replace(/[\\%_]/g, '\\$&')
const olderThan = (at: Date, id: string) => ({ OR: [{ publishedAt: { lt: at } }, { publishedAt: at, articleId: { lt: id } }] })

/** The topics of an article as learners see them: one that was merged gives way to the other. */
function shownTopics(all: Topic[], { topic, moreTopics }: Pick<Row, 'topic' | 'moreTopics'>) {
  const found = [topic, ...moreTopics].flatMap((slug) => {
    const own = all.find((t) => t.slug === slug)
    return all.find((t) => t.slug === (own?.mergedInto ?? own?.slug)) ?? []
  })
  return [...new Set(found)]
}
const toItem = (all: Topic[], { articleId, ...r }: Row) => ReadingItem.parse({ ...r, id: articleId, topics: shownTopics(all, r) })

@Injectable()
export class ReadingService {
  constructor(private readonly prisma: PrismaService) {}

  async list(userId: string, { topic, level, read, q, cursor, limit }: ReadingQuery): Promise<ReadingPage> {
    const all = await this.allTopics()
    const [time, id] = cursor?.split('_') ?? []
    const marked = read && (await this.prisma.articleRead.findMany({ where: { userId, deletedAt: null }, select: { articleId: true } })).map((r) => r.articleId)
    const { AND, ...where } = visible()
    const rows = await this.prisma.articleVersion.findMany({
      where: { ...where, level, ...(marked && { articleId: read === 'yes' ? { in: marked } : { notIn: marked } }), ...(q && { title: { contains: literal(q), mode: 'insensitive' } }), AND: [...AND, ...(topic ? [this.about(all, topic)] : []), ...(cursor ? [olderThan(new Date(Number(time)), id)] : [])] },
      orderBy: NEWEST, take: limit + 1, select: ITEM,
    })
    const last = rows[limit - 1]
    return { items: rows.slice(0, limit).map((r) => toItem(all, r)), nextCursor: rows.length > limit ? `${last.publishedAt.getTime()}_${last.articleId}` : null }
  }

  async topics() {
    const all = await this.allTopics()
    const rows = await this.prisma.articleVersion.findMany({ where: visible(), select: { topic: true, moreTopics: true } })
    const count = new Map<Topic, number>()
    for (const t of rows.flatMap((r) => shownTopics(all, r))) count.set(t, (count.get(t) ?? 0) + 1)
    return ReadingTopics.parse({ items: all.flatMap((t) => (count.has(t) && !t.hidden ? { ...t, count: count.get(t) } : [])) })
  }

  async get(id: string) {
    const row = await this.prisma.articleVersion.findFirst({ where: { ...visible(), articleId: id }, select: { ...ITEM, sentences: true, source: true, sourceUrl: true } })
    if (!row) throw new AppError(404, 'no_reading', 'This article does not exist')
    const all = await this.allTopics()
    const next = await this.after(row)
    return Reading.parse({ ...toItem(all, row), sentences: row.sentences, source: row.source, sourceUrl: row.sourceUrl, next: next && toItem(all, next) })
  }

  /** The next one of the same level in the order of the list, then from its beginning again; without one, that of any level. */
  private async after({ articleId, publishedAt, level }: Row) {
    const { AND, ...where } = visible()
    for (const same of [{ level }, {}]) {
      for (const part of [olderThan(publishedAt, articleId), {}]) {
        const found = await this.prisma.articleVersion.findFirst({ where: { ...where, ...same, articleId: { not: articleId }, AND: [...AND, part] }, orderBy: NEWEST, select: ITEM })
        if (found) return found
      }
    }
    return null
  }

  private about(all: Topic[], topic: TopicSlug) {
    const slugs = all.filter((t) => t.slug === topic || t.mergedInto === topic).map((t) => t.slug)
    return { OR: [{ topic: { in: slugs } }, { moreTopics: { hasSome: slugs } }] }
  }

  private async allTopics() {
    return allTopics((await this.prisma.topic.findMany()).flatMap((t) => TopicChange.safeParse(t).data ?? []))
  }
}
