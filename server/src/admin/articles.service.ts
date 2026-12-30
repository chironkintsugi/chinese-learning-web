import { isDeepStrictEqual } from 'node:util'
import { Injectable } from '@nestjs/common'
import {
  Article, ArticleItem, ArticleTopics, Role, SaveArticle, sortArticle, topicsByRules, type ArticlePage, type ArticleQuery,
} from '@schinese/shared'
import { AppError } from '../common/app-error.js'
import type { Prisma } from '../generated/prisma/client.js'
import { PrismaService } from '../prisma/prisma.service.js'
import { AuditService } from './audit.service.js'
import { TopicsService } from './topics.service.js'

/** Somebody who goes on writing within this time gets one line in the log, not one for each time they save. */
const SITTING = 60 * 60 * 1000

const COLLEAGUE = { select: { id: true, first: true, last: true } }
const PEOPLE = { author: COLLEAGUE, editor: COLLEAGUE } satisfies Prisma.ArticleInclude
type Row = Prisma.ArticleGetPayload<{ include: typeof PEOPLE }>
type Topics = Pick<Row, 'topic' | 'moreTopics'>

/** A topic that this version of the app does not know counts as not chosen. */
const topicsOf = ({ topic, moreTopics }: Topics) => ArticleTopics.safeParse({ main: topic, more: moreTopics }).data ?? null
const toArticle = (r: Row) => Article.parse({ ...r, topics: topicsOf(r), createdAt: r.createdAt.toISOString(), updatedAt: r.updatedAt.toISOString() })

@Injectable()
export class ArticlesService {
  constructor(private readonly prisma: PrismaService, private readonly audit: AuditService, private readonly topics: TopicsService) {}

  async list(userId: string, { show, cursor, limit }: ArticleQuery): Promise<ArticlePage> {
    const [time, id] = cursor?.split('_') ?? []
    const at = new Date(Number(time))
    const rows = await this.prisma.article.findMany({
      where: {
        ...(show === 'mine' && { authorId: userId }), ...(show === 'topic' && { topic: null }),
        ...(cursor && { OR: [{ updatedAt: { lt: at } }, { updatedAt: at, id: { lt: id } }] }),
      },
      orderBy: [{ updatedAt: 'desc' }, { id: 'desc' }], take: limit + 1,
      select: { id: true, state: true, title: true, topic: true, moreTopics: true, level: true, author: COLLEAGUE, updatedAt: true, hanzi: true },
    })
    const items = rows.slice(0, limit)
    const last = items.at(-1)
    return {
      items: items.map((r) => ArticleItem.parse({ ...r, topics: topicsOf(r), updatedAt: r.updatedAt.toISOString() })),
      nextCursor: rows.length > limit && last ? `${last.updatedAt.getTime()}_${last.id}` : null,
    }
  }

  async get(id: string) {
    const row = await this.prisma.article.findUnique({ where: { id }, include: PEOPLE })
    if (!row) throw this.unknown()
    return toArticle(row)
  }

  /** Sending the same again changes nothing, so a browser may repeat a request whose answer got lost. */
  async save(actorId: string, id: string, { version, topics, ...content }: SaveArticle) {
    return this.prisma.$transaction(async (tx) => {
      const actor = await tx.user.findUnique({ where: { id: actorId }, select: { role: true } })
      const role = Role.safeParse(actor?.role).data
      if (!role) throw new AppError(404, 'not_found', 'Not found')
      // Two people who save at the same moment wait here for each other
      await tx.$queryRaw`SELECT 1 FROM articles WHERE id = ${id}::uuid FOR UPDATE`
      const row = await tx.article.findUnique({ where: { id }, include: PEOPLE })
      const before = row && toArticle(row)
      if (before && role !== 'admin' && before.author?.id !== actorId) throw new AppError(403, 'not_author', 'Editors change only their own articles')
      if (before && isDeepStrictEqual({ ...content, topics }, this.sent(before))) return before
      if (before ? before.version !== version : version) throw before ? this.outdated() : this.unknown()

      // Words that admins change later never move an article whose text stays the same
      const same = before && before.title === content.title && isDeepStrictEqual(before.sentences.map((s) => s.hanzi), content.sentences.map((s) => s.hanzi))
      const evidence = same ? before.evidence : sortArticle(content, await this.topics.changes(tx))
      const now = topics ?? topicsByRules(evidence)
      const updatedAt = new Date()
      const data = {
        ...content, evidence, hanzi: content.sentences.reduce((n, s) => n + s.pinyin.length, 0),
        topic: now?.main ?? null, moreTopics: now?.more ?? [], topicsBy: topics ? 'person' : 'rules', editorId: actorId, updatedAt,
      }
      if (!before) {
        const { count } = await tx.article.createMany({ data: { ...data, id, authorId: actorId, createdAt: updatedAt }, skipDuplicates: true })
        // The same new article arrived twice at once
        if (!count) throw this.outdated()
        await this.audit.write(tx, actorId, 'article.added', null, { article: id })
      } else {
        await tx.article.update({ where: { id }, data: { ...data, version: { increment: 1 } } })
        const goesOn = before.editor?.id === actorId && updatedAt.getTime() - Date.parse(before.updatedAt) < SITTING
        if (!goesOn) await this.audit.write(tx, actorId, 'article.changed', this.other(actorId, before.author?.id), { article: id })
      }
      return toArticle(await tx.article.findUniqueOrThrow({ where: { id }, include: PEOPLE }))
    })
  }

  async remove(actorId: string, id: string) {
    await this.prisma.$transaction(async (tx) => {
      const gone = await tx.article.findUnique({ where: { id }, select: { authorId: true } })
      // Of two who delete at once, one finds nothing left
      if (!gone || !(await tx.article.deleteMany({ where: { id } })).count) throw this.unknown()
      await this.audit.write(tx, actorId, 'article.deleted', this.other(actorId, gone.authorId), { article: id })
    })
  }

  /** What somebody would have to send to get the article as it is. */
  private sent({ title, sentences, level, levelBy, source, sourceUrl, rights, topics, topicsBy }: Article): Omit<SaveArticle, 'version'> {
    return { title, sentences, level, levelBy, source, sourceUrl, rights, topics: topicsBy === 'person' ? topics : null }
  }

  /** Whom the log names: nobody, if people work on their own article. */
  private other = (actorId: string, authorId: string | null = null) => (authorId === actorId ? null : authorId)
  private unknown = () => new AppError(404, 'no_article', 'This article does not exist')
  private outdated = () => new AppError(409, 'article_changed', 'Somebody else has saved this article meanwhile')
}
