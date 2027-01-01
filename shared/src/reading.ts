import { z } from 'zod'
import { Article, ArticleQuery, ArticleSentence } from './articles.ts'
import { TopicSlug } from './topics.ts'

// What learners get of the articles that staff have published. Nothing in it says who wrote or approved one.

/** A topic with the name, emoji and color that admins gave it. Learners see the topic that another one was merged into. */
export const ReadingTopic = z.object({ slug: TopicSlug, nameVi: z.string(), nameZh: z.string(), emoji: z.string(), color: z.number() })
export type ReadingTopic = z.infer<typeof ReadingTopic>

/** An article without its text. */
export const ReadingItem = z.object({
  id: z.uuid(),
  title: z.string(),
  /** The main one first. */
  topics: z.array(ReadingTopic).min(1),
  /** 1 to 6, and 7 for HSK 7 to 9. */
  level: z.number().int(),
  /** Chinese characters. */
  hanzi: z.number().int(),
  /** Whether each sentence has a translation. */
  translated: z.boolean(),
})
export type ReadingItem = z.infer<typeof ReadingItem>
export const ReadingPage = z.object({ items: z.array(ReadingItem), nextCursor: z.string().nullable() })
export type ReadingPage = z.infer<typeof ReadingPage>

/** The one that became visible last comes first; q is part of a title. */
export const ReadingQuery = ArticleQuery.pick({ cursor: true }).extend({
  topic: TopicSlug.optional(),
  level: z.coerce.number().int().min(1).max(7).optional(),
  /** Whether the learner has marked it as read. */
  read: z.enum(['yes', 'no']).optional(),
  q: z.string().trim().max(100).regex(/^[^\p{Cc}\p{Cs}]*$/u).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(24),
})
export type ReadingQuery = z.infer<typeof ReadingQuery>

/** The topics that can be chosen: those that have articles, in the order of the admins. */
export const ReadingTopics = z.object({ items: z.array(ReadingTopic.extend({ count: z.number().int() })) })
export type ReadingTopics = z.infer<typeof ReadingTopics>

export const Reading = ReadingItem.extend({
  sentences: z.array(ArticleSentence),
  source: Article.shape.source,
  sourceUrl: Article.shape.sourceUrl,
  /** What to read after it; null: there is no other one. */
  next: ReadingItem.nullable(),
})
export type Reading = z.infer<typeof Reading>
