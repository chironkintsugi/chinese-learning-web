import { Injectable } from '@nestjs/common'
import {
  Classifier, CLASSIFIER, shippedWords, TopicChange, TOPICS, WordChange, type Action, type ChangeTopic, type ChangeWords, type LogDetail, type TopicChanges, type TopicSlug,
} from '@schinese/shared'
import { AppError } from '../common/app-error.js'
import type { Prisma } from '../generated/prisma/client.js'
import { PrismaService } from '../prisma/prisma.service.js'
import { AuditService } from './audit.service.js'

const UNCHANGED = { nameVi: null, nameZh: null, emoji: null, color: null, hint: null, position: null, hidden: false, mergedInto: null }
const NAMES = ['nameVi', 'nameZh', 'emoji', 'color'] as const
type Log = (action: Action, detail: LogDetail) => Promise<void>

@Injectable()
export class TopicsService {
  constructor(private readonly prisma: PrismaService, private readonly audit: AuditService) {}

  /** Rows that this version of the app does not understand are left out. */
  async changes(db: Prisma.TransactionClient = this.prisma): Promise<TopicChanges> {
    // One after the other: in a transaction there is only one connection
    const topics = await db.topic.findMany({ orderBy: { slug: 'asc' } })
    const words = await db.topicTerm.findMany({ orderBy: [{ topic: 'asc' }, { word: 'asc' }] })
    const numbers = await db.setting.findUnique({ where: { key: 'classifier' } })
    return {
      topics: topics.flatMap((t) => TopicChange.safeParse(t).data ?? []),
      words: words.flatMap(({ topic, ...w }) => WordChange.safeParse({ slug: topic, ...w }).data ?? []),
      classifier: Classifier.partial().safeParse(numbers?.value ?? {}).data ?? {},
    }
  }

  async change(actorId: string, slug: TopicSlug, body: ChangeTopic) {
    return this.write(actorId, async (tx, log) => {
      const { topics } = await this.changes(tx)
      const before = topics.find((t) => t.slug === slug) ?? { slug, ...UNCHANGED }
      const shipped = TOPICS.find((t) => t.slug === slug)!
      const after: TopicChange = { ...before, hidden: body.hidden ?? before.hidden, mergedInto: body.mergedInto === undefined ? before.mergedInto : body.mergedInto }
      if (body.nameVi !== undefined) after.nameVi = body.nameVi === shipped.nameVi ? null : body.nameVi
      if (body.nameZh !== undefined) after.nameZh = body.nameZh === shipped.nameZh ? null : body.nameZh
      if (body.emoji !== undefined) after.emoji = body.emoji === shipped.emoji ? null : body.emoji
      if (body.color !== undefined) after.color = body.color === shipped.color ? null : body.color
      if (body.hint !== undefined) after.hint = body.hint === shipped.hint ? null : body.hint || null

      const into = after.mergedInto
      if (into && into !== before.mergedInto) {
        // No chains: the words of a topic go to one that is in use itself
        if (into === slug || topics.some((t) => t.slug === into && t.mergedInto)) throw new AppError(409, 'topic_merged', 'The other topic is merged itself')
        if (topics.some((t) => t.mergedInto === slug)) throw new AppError(409, 'topic_has_merged', 'Other topics are merged into this one')
      }
      await this.save(tx, after)

      if (NAMES.some((k) => after[k] !== before[k])) await log('topic.changed', { topic: slug })
      if (after.hint !== before.hint) await log('topic.hint', { topic: slug })
      if (after.hidden !== before.hidden) await log(after.hidden ? 'topic.hidden' : 'topic.shown', { topic: slug })
      if (into !== before.mergedInto) await log(into ? 'topic.merged' : 'topic.split', { topic: slug, into: (into ?? before.mergedInto)! })
    })
  }

  async order(actorId: string, order: TopicSlug[]) {
    return this.write(actorId, async (tx, log) => {
      const { topics } = await this.changes(tx)
      let changed = false
      for (const [i, { slug }] of TOPICS.entries()) {
        const before = topics.find((t) => t.slug === slug) ?? { slug, ...UNCHANGED }
        const place = order.indexOf(slug)
        const position = place === i ? null : place
        if (position === before.position) continue
        changed = true
        await this.save(tx, { ...before, position })
      }
      if (changed) await log('topics.ordered', {})
    })
  }

  async changeWords(actorId: string, slug: TopicSlug, words: ChangeWords['words']) {
    return this.write(actorId, async (tx, log) => {
      const shipped = shippedWords(slug)
      const before = new Map((await tx.topicTerm.findMany({ where: { topic: slug } })).map((t) => [t.word, t.weight]))
      const next = words.map(({ word, weight }) => {
        // Taking away a word that only an admin had added leaves nothing to remember
        const same = weight === null || weight === (shipped.get(word) ?? 0)
        return { topic: slug, word, weight: same ? null : weight }
      }).filter((w) => w.weight !== (before.get(w.word) ?? null))
      if (!next.length) return
      await tx.topicTerm.deleteMany({ where: { topic: slug, word: { in: next.map((w) => w.word) } } })
      await tx.topicTerm.createMany({ data: next.flatMap(({ weight, ...w }) => (weight === null ? [] : [{ ...w, weight }])) })
      await log('topic.words', { topic: slug, words: next.length })
    })
  }

  async restore(actorId: string, slug: TopicSlug) {
    return this.write(actorId, async (tx, log) => {
      const before = (await this.changes(tx)).topics.find((t) => t.slug === slug)
      const after = { slug, ...UNCHANGED, position: before?.position ?? null }
      const { count } = await tx.topicTerm.deleteMany({ where: { topic: slug } })
      const same = !before || (!before.hidden && !before.mergedInto && before.hint === null && NAMES.every((k) => before[k] === null))
      if (same && !count) return
      await this.save(tx, after)
      await log('topic.restored', { topic: slug })
    })
  }

  async changeClassifier(actorId: string, numbers: Classifier) {
    return this.write(actorId, async (tx, log) => {
      const { classifier } = await this.changes(tx)
      const before = { ...CLASSIFIER, ...classifier }
      const keys = Object.keys(CLASSIFIER) as (keyof Classifier)[]
      if (keys.every((k) => numbers[k] === before[k])) return
      const value = Object.fromEntries(keys.filter((k) => numbers[k] !== CLASSIFIER[k]).map((k) => [k, numbers[k]]))
      if (Object.keys(value).length) await tx.setting.upsert({ where: { key: 'classifier' }, create: { key: 'classifier', value }, update: { value } })
      else await tx.setting.deleteMany({ where: { key: 'classifier' } })
      await log('classifier.changed', {})
    })
  }

  /** Changes happen one after the other, so that two of them cannot build a chain of merged topics. Reading goes on meanwhile. */
  private async write(actorId: string, change: (tx: Prisma.TransactionClient, log: Log) => Promise<void>) {
    return this.prisma.$transaction(async (tx) => {
      await tx.$executeRaw`LOCK TABLE topics IN SHARE ROW EXCLUSIVE MODE`
      await change(tx, (action, detail) => this.audit.write(tx, actorId, action, null, detail))
      return this.changes(tx)
    })
  }

  /** A topic without changes has no row. */
  private async save(tx: Prisma.TransactionClient, { slug, ...data }: TopicChange) {
    if (!data.hidden && Object.entries(data).every(([k, v]) => k === 'hidden' || v === null)) await tx.topic.deleteMany({ where: { slug } })
    else await tx.topic.upsert({ where: { slug }, create: { slug, ...data }, update: data })
  }
}
