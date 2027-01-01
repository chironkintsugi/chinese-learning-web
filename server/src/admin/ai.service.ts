import { Injectable } from '@nestjs/common'
import { AI_SETTINGS, AiSettings, ArticleSentence, type AiStatus, type Article, type DraftTranslations, type TopicChanges, type TopicSlug, type TranslateSentences } from '@schinese/shared'
import { AppError } from '../common/app-error.js'
import { RateLimit } from '../common/rate-limit.js'
import type { Prisma } from '../generated/prisma/client.js'
import { PrismaService } from '../prisma/prisma.service.js'
import { AuditService } from './audit.service.js'
import { Claude, MODEL, type Question } from './claude.js'
import { topicQuestion, translationQuestion } from './questions.js'

/** With less than this left, hardly any question could still be asked. In USD. */
const SMALL = 0.002
const startOfMonth = (now = new Date()) => new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth()))

/** Questions to Claude within the budget. Asks nothing about learners and writes down no text. */
@Injectable()
export class AiService {
  private readonly questionsByUser = new RateLimit(600, 60 * 60_000)

  constructor(private readonly prisma: PrismaService, private readonly audit: AuditService, private readonly claude: Claude) {}

  async status(): Promise<AiStatus> {
    const settings = await this.settings(this.prisma)
    const spent = await this.spent(this.prisma)
    return { ...settings, enabled: this.claude.enabled, spent, usedUp: spent + SMALL > settings.budget }
  }

  async change(actorId: string, settings: AiSettings): Promise<AiStatus> {
    await this.prisma.$transaction(async (tx) => {
      const before = await this.settings(tx)
      if (before.budget === settings.budget && before.auto === settings.auto) return
      await tx.setting.upsert({ where: { key: 'ai' }, create: { key: 'ai', value: settings }, update: { value: settings } })
      await this.audit.write(tx, actorId, 'ai.changed', null, {})
    })
    return this.status()
  }

  /** The topic of an article, or null when none fits. */
  async topicOf(actorId: string, article: Pick<Article, 'title' | 'sentences'>, changes: TopicChanges): Promise<TopicSlug | null> {
    const question = topicQuestion(article, changes)
    return question && (await this.ask(actorId, 'topic', question)).topic
  }

  async translate(actorId: string, body: TranslateSentences): Promise<DraftTranslations> {
    const { translations } = await this.ask(actorId, 'translation', translationQuestion(body))
    return {
      items: body.sentences.map(({ asked }, i) => {
        const found = asked && translations.find((t) => t.n === i + 1)
        // One line that could be saved; the rest stays without a translation
        return (found && ArticleSentence.shape.vi.safeParse(found.vi.replace(/[\p{Cc}\p{Cs}]+/gu, ' ')).data) || null
      }),
    }
  }

  private async ask<T>(actorId: string, kind: 'topic' | 'translation', question: Question<T>): Promise<T> {
    if (!this.claude.enabled) throw new AppError(409, 'ai_off', 'The server has no key for Claude')
    this.questionsByUser.hit(actorId)
    const id = await this.reserve(kind, this.claude.most(question))
    const answer = await this.claude.ask(question)
    const { inputTokens, outputTokens } = 'inputTokens' in answer ? answer : {}
    // Nobody knows the cost: then the most that it could be stays in the books
    await this.prisma.aiCall.update({ where: { id }, data: { result: answer.result, inputTokens, outputTokens, cost: answer.cost ?? undefined } })
    if (answer.result === 'ok') return answer.value
    throw answer.result === 'refused' ? new AppError(422, 'ai_refused', 'Claude declined this text') : new AppError(503, 'ai_failed', 'No answer from Claude that can be used')
  }

  /**
   * Takes the most that a question can cost out of the budget before it is asked. Otherwise many at the same moment
   * could each find that there is still enough.
   */
  private async reserve(kind: string, most: number) {
    return this.prisma.$transaction(async (tx) => {
      await tx.$executeRaw`LOCK TABLE ai_calls IN SHARE ROW EXCLUSIVE MODE`
      const { budget } = await this.settings(tx)
      if (await this.spent(tx) + most > budget) throw new AppError(409, 'ai_budget', 'The budget of this month does not allow this question')
      return (await tx.aiCall.create({ data: { kind, model: MODEL, cost: most } })).id
    })
  }

  private async settings(db: Prisma.TransactionClient): Promise<AiSettings> {
    const row = await db.setting.findUnique({ where: { key: 'ai' } })
    return AiSettings.safeParse(row?.value).data ?? AI_SETTINGS
  }
  private async spent(db: Prisma.TransactionClient) {
    const { _sum } = await db.aiCall.aggregate({ where: { at: { gte: startOfMonth() } }, _sum: { cost: true } })
    return _sum.cost ?? 0
  }
}
