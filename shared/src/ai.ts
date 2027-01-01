import { z } from 'zod'
import { ArticleSentence, SaveArticle } from './articles.ts'

/** What admins decide about the AI. */
export const AiSettings = z.object({
  /** USD for each calendar month in UTC; 0 stops all requests. */
  budget: z.number().min(0).max(1000),
  /** Ask about each new text whose topic the rules are not certain of; otherwise only when somebody presses the button. */
  auto: z.boolean(),
})
export type AiSettings = z.infer<typeof AiSettings>
export const AI_SETTINGS: AiSettings = { budget: 2, auto: true }

export const AiStatus = AiSettings.extend({
  /** false: the server has no key, and everything about AI is hidden. */
  enabled: z.boolean(),
  /** USD of this month, with the most that requests on their way can cost. */
  spent: z.number(),
  /** Not even a small request fits into the rest of the budget. */
  usedUp: z.boolean(),
})
export type AiStatus = z.infer<typeof AiStatus>

/** Characters of one request, translations included. Longer texts are sent in parts, so that each answer comes soon. */
const LONGEST_REQUEST = 20_000

/** Asks for drafts of missing translations. The other sentences only show the AI what stands around them. */
export const TranslateSentences = z.object({
  title: SaveArticle.shape.title,
  sentences: z.array(z.object({ hanzi: ArticleSentence.shape.hanzi.min(1), vi: ArticleSentence.shape.vi, asked: z.boolean() })).min(1).max(100)
    .refine((all) => all.some((s) => s.asked))
    .refine((all) => all.reduce((n, s) => n + s.hanzi.length + s.vi.length, 0) <= LONGEST_REQUEST),
})
export type TranslateSentences = z.infer<typeof TranslateSentences>
/** One for each sentence, in their order; null where none was asked for, or none came. */
export const DraftTranslations = z.object({ items: z.array(z.string().nullable()) })
export type DraftTranslations = z.infer<typeof DraftTranslations>
