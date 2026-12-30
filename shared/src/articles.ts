import { z } from 'zod'
import { classify, topicWords } from './classify.ts'
import { CLASSIFIER, TopicSlug, type TopicChanges } from './topics.ts'

/** Chinese characters of an article. */
export const LONGEST_ARTICLE = 10_000
/** Everything above it would come close to the 1 MB that the server accepts. */
const LONGEST_TRANSLATION = 100_000
export const MOST_SENTENCES = 2000

export const countHanzi = (text: string) => (text.match(/\p{Script=Han}/gu) ?? []).length

/** One line without control characters, which PostgreSQL would partly refuse. */
const line = (max: number) => z.string().trim().max(max).regex(/^[^\p{Cc}\p{Cs}]*$/u)
export const Syllable = z.string().regex(/^[\p{L}\p{M}]{1,10}$/u)

/** Has the shape of Sentence in src/transcripts.ts: one syllable for each Chinese character. */
export const ArticleSentence = z.object({
  hanzi: line(2000),
  pinyin: z.array(Syllable).max(2000),
  /** '' while nobody has translated it. */
  vi: line(5000),
  /** Begins a new paragraph; the first sentence does so anyway. */
  para: z.literal(true).optional(),
}).refine((s) => s.pinyin.length > 0 && s.pinyin.length === countHanzi(s.hanzi), { path: ['pinyin'] })
export type ArticleSentence = z.infer<typeof ArticleSentence>

/** What allows us to show the text: our own, a permission, or an open license. */
export const Rights = z.enum(['own', 'permission', 'license'])
export type Rights = z.infer<typeof Rights>
/** Who decided: the rules, or a person, whom the rules never overrule. */
export const DecidedBy = z.enum(['rules', 'person'])
export type DecidedBy = z.infer<typeof DecidedBy>
/** Submitting and publishing come with milestone 5 of docs/specs/admin.md, which adds the other states. */
export const ArticleState = z.enum(['draft'])
export type ArticleState = z.infer<typeof ArticleState>

/** The main topic and up to two more. */
export const ArticleTopics = z.object({ main: TopicSlug, more: z.array(TopicSlug).max(2) })
  .refine(({ main, more }) => new Set([main, ...more]).size === more.length + 1)
export type ArticleTopics = z.infer<typeof ArticleTopics>

/** Everything that people write. Nothing but the shape is required, so that something unfinished can be saved. */
const content = {
  title: line(200),
  sentences: z.array(ArticleSentence).max(MOST_SENTENCES)
    .refine((all) => all.reduce((n, s) => n + s.pinyin.length, 0) <= LONGEST_ARTICLE)
    .refine((all) => all.reduce((n, s) => n + s.vi.length, 0) <= LONGEST_TRANSLATION),
  /** As in LEVELS of the web app: 1 to 6, and 7 for HSK 7 to 9. Only the web app knows the vocabulary, so it also suggests the level. */
  level: z.number().int().min(1).max(7).nullable(),
  levelBy: DecidedBy,
  source: line(300),
  sourceUrl: z.union([z.literal(''), z.url({ protocol: /^https?$/ }).max(1000)]),
  rights: Rights.nullable(),
}

/** The whole article, new or changed. Its id is made in the browser, so that sending it twice does not make two. */
export const SaveArticle = z.object({
  ...content,
  /** The version that was changed; 0 is a new article. Another one in the database means that somebody else was faster. */
  version: z.number().int().min(0),
  /** null: the rules decide. */
  topics: ArticleTopics.nullable(),
})
export type SaveArticle = z.infer<typeof SaveArticle>

/** What classify() said, with the strongest words only. */
export const TopicSuggestions = z.object({
  suggestions: z.array(z.object({ slug: TopicSlug, points: z.number(), words: z.array(z.object({ word: z.string(), points: z.number() })) })),
  certain: z.boolean(),
})
export type TopicSuggestions = z.infer<typeof TopicSuggestions>

/** Editors see the names of their colleagues, but not their email. */
export const Colleague = z.object({ id: z.uuid(), first: z.string(), last: z.string() })
export type Colleague = z.infer<typeof Colleague>

export const Article = z.object({
  ...content,
  id: z.uuid(),
  version: z.number().int(),
  state: ArticleState,
  /** null: the rules were not certain, and nobody has chosen yet. */
  topics: ArticleTopics.nullable(),
  topicsBy: DecidedBy,
  evidence: TopicSuggestions,
  /** null: that account is gone. */
  author: Colleague.nullable(),
  /** Who saved it last. */
  editor: Colleague.nullable(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
})
export type Article = z.infer<typeof Article>

export const ArticleItem = Article.pick({ id: true, state: true, title: true, topics: true, level: true, author: true, updatedAt: true }).extend({ hanzi: z.number().int() })
export type ArticleItem = z.infer<typeof ArticleItem>

/** all, those of the person who asks, or those that still need somebody to choose a topic. */
export const ArticleFilter = z.enum(['all', 'mine', 'topic'])
export type ArticleFilter = z.infer<typeof ArticleFilter>
/** The one saved last comes first; cursor is the nextCursor of the answer before. */
export const ArticleQuery = z.object({
  show: ArticleFilter.default('all'),
  cursor: z.string().regex(/^\d{1,13}_[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(50),
})
export type ArticleQuery = z.infer<typeof ArticleQuery>
export const ArticlePage = z.object({ items: z.array(ArticleItem), nextCursor: z.string().nullable() })
export type ArticlePage = z.infer<typeof ArticlePage>

/** Of each topic so many words are kept. */
const WORDS = 12
const round = (n: number) => Math.round(n * 100) / 100

/** Sorts an article with the words and numbers as admins have changed them. The server decides; the browser asks the same for the preview. */
export function sortArticle({ title, sentences }: { title: string; sentences: { hanzi: string }[] }, changes: TopicChanges): TopicSuggestions {
  const { suggestions, certain } = classify({ title, text: sentences.map((s) => s.hanzi).join('\n') }, topicWords(changes), { ...CLASSIFIER, ...changes.classifier })
  return {
    suggestions: suggestions.map((s) => ({ slug: s.slug, points: round(s.points), words: s.words.slice(0, WORDS).map((w) => ({ word: w.word, points: round(w.points) })) })),
    certain,
  }
}

/** The topic that the rules give an article: only a certain one. */
export const topicsByRules = ({ suggestions, certain }: TopicSuggestions): ArticleTopics | null => (certain ? { main: suggestions[0].slug, more: [] } : null)

export type Needed = 'title' | 'text' | 'topic' | 'level' | 'source' | 'rights'
/** What an article lacks before it can be submitted. Translations are not required. */
export function missingIn(a: Pick<Article, 'title' | 'topics' | 'level' | 'source' | 'rights'> & { sentences: unknown[] }): Needed[] {
  const has: Record<Needed, boolean> = { title: !!a.title.trim(), text: a.sentences.length > 0, topic: !!a.topics, level: !!a.level, source: !!a.source.trim(), rights: !!a.rights }
  return (Object.keys(has) as Needed[]).filter((k) => !has[k])
}
