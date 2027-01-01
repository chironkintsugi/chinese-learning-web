import { isDeepStrictEqual } from 'node:util'
import { Injectable } from '@nestjs/common'
import {
  allTopics, ApprovedArticle, ApprovedList, Article, ArticleItem, ArticleTopics, isUnapproved, missingIn, Role, SaveArticle, sortArticle, textKey, topicsByMachine,
  type Action, type ArticlePage, type ArticleQuery, type ArticleStanding, type PublishArticle, type ReturnArticle,
} from '@schinese/shared'
import { AppError } from '../common/app-error.js'
import type { Prisma } from '../generated/prisma/client.js'
import { PrismaService } from '../prisma/prisma.service.js'
import { AiService } from './ai.service.js'
import { AuditService } from './audit.service.js'
import { hashOf, ImportsService } from './imports.service.js'
import { TopicsService } from './topics.service.js'
import { COLLEAGUE, cursorOf, goesOn, olderThan, otherThan, PEOPLE } from './writing.js'

/** How far ahead an article can be planned. */
const FARTHEST = 366 * 24 * 60 * 60 * 1000

/** The last two tell everything: at most one of them waits for its time. */
const VERSIONS = {
  versions: { select: { version: true, visibleFrom: true, visibleUntil: true, publishedAt: true }, orderBy: [{ visibleFrom: 'desc' }, { version: 'desc' }], take: 2 },
} satisfies Prisma.ArticleInclude
const WHOLE = { ...PEOPLE, ...VERSIONS }
type Row = Prisma.ArticleGetPayload<{ include: typeof WHOLE }>
type Topics = { topic: string | null; moreTopics: string[] }

/** A topic that this version of the app does not know counts as not chosen. */
const topicsOf = ({ topic, moreTopics }: Topics) => ArticleTopics.safeParse({ main: topic, more: moreTopics }).data ?? null
function standingOf({ versions }: Pick<Row, 'versions'>, now = new Date()): Pick<ArticleStanding, 'liveVersion' | 'next'> {
  const live = versions.find((v) => v.visibleFrom <= now && (!v.visibleUntil || v.visibleUntil > now))
  const next = versions.find((v) => v.visibleFrom > now)
  return { liveVersion: live?.version ?? null, next: next ? { version: next.version, at: next.visibleFrom.toISOString() } : null }
}
const toArticle = (r: Row) => Article.parse({ ...r, ...standingOf(r), topics: topicsOf(r), createdAt: r.createdAt.toISOString(), updatedAt: r.updatedAt.toISOString() })

@Injectable()
export class ArticlesService {
  constructor(private readonly prisma: PrismaService, private readonly audit: AuditService, private readonly topics: TopicsService, private readonly imports: ImportsService, private readonly ai: AiService) {}

  async list(userId: string, { show, import: importId, cursor, limit }: ArticleQuery): Promise<ArticlePage> {
    const rows = await this.prisma.article.findMany({
      where: {
        ...(show === 'mine' && { authorId: userId }), ...(show === 'waiting' && { state: 'waiting' }), ...(show === 'topic' && { topic: null }), importId, ...olderThan(cursor),
      },
      orderBy: [{ updatedAt: 'desc' }, { id: 'desc' }], take: limit + 1,
      select: {
        id: true, version: true, state: true, archived: true, title: true, topic: true, moreTopics: true, level: true, author: COLLEAGUE, updatedAt: true, hanzi: true, ...VERSIONS,
      },
    })
    const items = rows.slice(0, limit)
    return {
      items: items.map((r) => ArticleItem.parse({ ...r, ...standingOf(r), topics: topicsOf(r), updatedAt: r.updatedAt.toISOString() })),
      nextCursor: cursorOf(rows, limit),
    }
  }

  async get(id: string) {
    const row = await this.prisma.article.findUnique({ where: { id }, include: WHOLE })
    if (!row) throw this.unknown()
    return toArticle(row)
  }

  async versions(id: string): Promise<ApprovedList> {
    const rows = await this.prisma.articleVersion.findMany({
      where: { articleId: id }, orderBy: [{ visibleFrom: 'desc' }, { version: 'desc' }], select: { version: true, title: true, visibleFrom: true },
    })
    return { items: rows.map((r) => ({ ...r, visibleFrom: r.visibleFrom.toISOString() })) }
  }

  async version(id: string, version: number) {
    const row = await this.prisma.articleVersion.findUnique({ where: { articleId_version: { articleId: id, version } } })
    if (!row) throw new AppError(404, 'no_version', 'There is no such approved version')
    return ApprovedArticle.parse({ ...row, topics: topicsOf(row) })
  }

  /** Sending the same again changes nothing, so a browser may repeat a request whose answer got lost. */
  async save(actorId: string, id: string, { version, topics, import: upload, ...content }: SaveArticle) {
    return this.prisma.$transaction(async (tx) => {
      const { role, before } = await this.open(tx, actorId, id)
      if (before && isDeepStrictEqual({ ...content, topics }, this.sent(before))) return before
      if (before ? before.version !== version : version) throw before ? this.outdated() : this.unknown()
      // Otherwise it would change under the eyes of whoever is reading it to approve it
      if (before?.state === 'waiting' && role !== 'admin') throw new AppError(409, 'article_waiting', 'Take the article back before changing it')

      // Words that admins change later never move an article whose text stays the same
      const same = before && before.title === content.title && isDeepStrictEqual(before.sentences.map((s) => s.hanzi), content.sentences.map((s) => s.hanzi))
      const evidence = same ? before.evidence : sortArticle(content, await this.topics.changes(tx))
      const machine = topicsByMachine(evidence)
      const now = topics ?? machine.topics
      const updatedAt = new Date()
      const data = {
        ...content, evidence, textHash: hashOf(textKey(content.sentences)), hanzi: content.sentences.reduce((n, s) => n + s.pinyin.length, 0),
        topic: now?.main ?? null, moreTopics: now?.more ?? [], topicsBy: topics ? 'person' : machine.by, editorId: actorId, updatedAt,
      }
      if (!before) {
        if (upload) await this.imports.join(tx, actorId, upload)
        const { count } = await tx.article.createMany({ data: { ...data, id, authorId: actorId, createdAt: updatedAt, importId: upload?.id }, skipDuplicates: true })
        // The same new article arrived twice at once
        if (!count) throw this.outdated()
        if (!upload) await this.audit.write(tx, actorId, 'article.added', null, { article: id })
      } else {
        await tx.article.update({ where: { id }, data: { ...data, version: { increment: 1 } } })
        if (!goesOn(before, actorId, updatedAt)) await this.audit.write(tx, actorId, 'article.changed', otherThan(actorId, before.author?.id), { article: id })
      }
      return toArticle(await tx.article.findUniqueOrThrow({ where: { id }, include: WHOLE }))
    })
  }

  /**
   * Asks the AI for the topic of an article that has none. Nobody waits for a lock meanwhile, so what the answer is for
   * is looked at again. It raises no version: nobody has written anything, and the upload can still be undone.
   */
  async suggestTopic(actorId: string, id: string, version: number) {
    const look = async (tx: Prisma.TransactionClient) => {
      const { before } = await this.open(tx, actorId, id)
      if (!before) throw this.unknown()
      if (before.version !== version) throw this.outdated()
      return { article: before, changes: await this.topics.changes(tx) }
    }
    const { article, changes } = await this.prisma.$transaction(look)
    if (article.topics || !article.sentences.length) return article
    const answer = await this.ai.topicOf(actorId, article, changes)
    return this.prisma.$transaction(async (tx) => {
      const { article, changes } = await look(tx)
      if (article.topics) return article
      // Hidden or merged while the AI was thinking
      const main = allTopics(changes.topics).some((t) => t.slug === answer && !t.hidden && !t.mergedInto) ? answer : null
      const evidence = { ...article.evidence, ai: { main } }
      const { topics, by } = topicsByMachine(evidence)
      return toArticle(await tx.article.update({ where: { id }, data: { evidence, topic: topics?.main ?? null, topicsBy: by }, include: WHOLE }))
    })
  }

  /** Asks an admin to approve this version. */
  async submit(actorId: string, id: string, version: number) {
    return this.step(actorId, id, 'article.submitted', (_, now) => {
      this.sameAndWhole(now, version)
      return now.state === 'waiting' || !isUnapproved(now) ? null : { state: 'waiting', note: null }
    })
  }

  async withdraw(actorId: string, id: string) {
    return this.step(actorId, id, 'article.withdrawn', (_, now) => (now.state === 'waiting' ? { state: 'draft' } : null))
  }

  async sendBack(actorId: string, id: string, { version, note }: ReturnArticle) {
    return this.step(actorId, id, 'article.returned', (_, now) => {
      if (now.version !== version) throw this.outdated()
      if (now.state === 'returned' && now.note === note) return null
      if (now.state !== 'waiting') throw new AppError(409, 'article_not_waiting', 'This article does not wait for an admin')
      return { state: 'returned', note }
    })
  }

  /**
   * Learners get this version, now or from a time on; until then they keep the one they have. An archived article becomes
   * visible again with it, but not earlier.
   */
  async publish(actorId: string, id: string, { version, at }: PublishArticle) {
    const now = new Date()
    const later = !!at && Date.parse(at) > now.getTime()
    const from = later ? new Date(at) : now
    if (from.getTime() - now.getTime() > FARTHEST) throw new AppError(400, 'invalid_input', 'Too far ahead', { at: 'Too far ahead' })
    return this.step(actorId, id, later ? 'article.scheduled' : 'article.published', async (tx, a) => {
      this.sameAndWhole(a, version)
      if (a.liveVersion === version) {
        if (later) throw new AppError(409, 'article_visible', 'Learners have had this version already')
        return a.archived ? { archived: false } : null
      }
      if (later && !a.archived && a.next?.version === version && a.next.at === from.toISOString()) return null

      await tx.articleVersion.deleteMany({ where: { articleId: id, visibleFrom: { gt: now } } })
      const before = await this.current(tx, id)
      // One that ended earlier, because the article was archived, stays away
      if (before && !(before.visibleUntil && before.visibleUntil <= now)) await this.end(tx, id, before.version, a.archived ? now : from)
      await tx.articleVersion.create({
        data: {
          articleId: id, version, title: a.title, sentences: a.sentences, hanzi: a.sentences.reduce((n, s) => n + s.pinyin.length, 0), translated: a.sentences.every((s) => s.vi),
          topic: a.topics!.main, moreTopics: a.topics!.more, level: a.level!, source: a.source, sourceUrl: a.sourceUrl, rights: a.rights!,
          visibleFrom: from, publishedAt: before?.publishedAt ?? from,
        },
      })
      return { state: 'draft', note: null, archived: false }
    })
  }

  /** Calls off the time of a version that nobody could read yet. */
  async unschedule(actorId: string, id: string) {
    return this.step(actorId, id, 'article.unscheduled', async (tx, { next, archived }) => {
      if (!next) return null
      await tx.articleVersion.delete({ where: { articleId_version: { articleId: id, version: next.version } } })
      const before = await this.current(tx, id)
      // It was archived when the time was set, so it is again
      const gap = !!before?.visibleUntil && before.visibleUntil < new Date(next.at)
      if (before) await this.end(tx, id, before.version, null)
      return { archived: archived || gap }
    })
  }

  async archive(actorId: string, id: string, archived: boolean) {
    return this.step(actorId, id, archived ? 'article.archived' : 'article.shown', (_, now) => {
      if (now.liveVersion === null) throw new AppError(409, 'article_unpublished', 'Learners do not have this article')
      return now.archived === archived ? null : { archived }
    })
  }

  /** Not while learners can read it: taking it down first makes that a decision of its own. */
  async remove(actorId: string, id: string) {
    await this.prisma.$transaction(async (tx) => {
      const { before } = await this.open(tx, actorId, id)
      if (!before) throw this.unknown()
      if (before.liveVersion !== null && !before.archived) throw new AppError(409, 'article_published', 'Archive an article that learners can read')
      await tx.article.delete({ where: { id } })
      await this.audit.write(tx, actorId, 'article.deleted', otherThan(actorId, before.author?.id), { article: id })
    })
  }

  /** Reads the article for somebody who may change it. Two people who do so at the same moment wait here for each other. */
  private async open(tx: Prisma.TransactionClient, actorId: string, id: string) {
    const actor = await tx.user.findUnique({ where: { id: actorId }, select: { role: true } })
    const role = Role.safeParse(actor?.role).data
    if (!role) throw new AppError(404, 'not_found', 'Not found')
    await tx.$queryRaw`SELECT 1 FROM articles WHERE id = ${id}::uuid FOR UPDATE`
    const row = await tx.article.findUnique({ where: { id }, include: WHOLE })
    const before = row && toArticle(row)
    if (before && role !== 'admin' && before.author?.id !== actorId) throw new AppError(403, 'not_author', 'Editors change only their own articles')
    return { role, before }
  }

  /** One step on the way to learners. next answers null when nothing is left to do, as after a request that was sent twice. */
  private async step(
    actorId: string, id: string, action: Action, next: (tx: Prisma.TransactionClient, now: Article) => Prisma.ArticleUpdateInput | null | Promise<Prisma.ArticleUpdateInput | null>,
  ) {
    return this.prisma.$transaction(async (tx) => {
      const { before } = await this.open(tx, actorId, id)
      if (!before) throw this.unknown()
      const data = await next(tx, before)
      if (!data) return before
      await this.audit.write(tx, actorId, action, otherThan(actorId, before.author?.id), { article: id })
      return toArticle(await tx.article.update({ where: { id }, data, include: WHOLE }))
    })
  }

  /** The version that learners got last. */
  private current = (tx: Prisma.TransactionClient, id: string) =>
    tx.articleVersion.findFirst({ where: { articleId: id }, orderBy: [{ visibleFrom: 'desc' }, { version: 'desc' }], select: { version: true, visibleUntil: true, publishedAt: true } })
  private end = (tx: Prisma.TransactionClient, id: string, version: number, visibleUntil: Date | null) =>
    tx.articleVersion.update({ where: { articleId_version: { articleId: id, version } }, data: { visibleUntil } })

  private sameAndWhole(now: Article, version: number) {
    if (now.version !== version) throw this.outdated()
    if (missingIn(now).length) throw new AppError(409, 'article_incomplete', 'Something is missing in this article')
  }

  /** What somebody would have to send to get the article as it is. */
  private sent({ title, sentences, level, levelBy, source, sourceUrl, rights, topics, topicsBy }: Article): Omit<SaveArticle, 'version' | 'import'> {
    return { title, sentences, level, levelBy, source, sourceUrl, rights, topics: topicsBy === 'person' ? topics : null }
  }

  private unknown = () => new AppError(404, 'no_article', 'This article does not exist')
  private outdated = () => new AppError(409, 'article_changed', 'Somebody else has saved this article meanwhile')
}
