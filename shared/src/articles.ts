import { z } from 'zod'
import { classify, topicWords } from './classify.ts'
import { CLASSIFIER, TopicSlug, type TopicChanges } from './topics.ts'

/** Chinese characters of an article. */
export const LONGEST_ARTICLE = 10_000
/** Everything above it would come close to the 1 MB that the server accepts. */
const LONGEST_TRANSLATION = 100_000
export const MOST_SENTENCES = 2000

export const countHanzi = (text: string) => (text.match(/\p{Script=Han}/gu) ?? []).length

/** What makes two texts the same one: their Chinese characters, whatever stands between them. A migration does the same in SQL. */
export const textKey = (sentences: { hanzi: string }[]) =>
  sentences.map((s) => s.hanzi).join('').replace(/[^\u3005\u3007\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\u{20000}-\u{3ffff}]/gu, '')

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
  /** The translation comes from the AI, and nobody has looked at it yet. */
  draft: z.literal(true).optional(),
}).refine((s) => s.pinyin.length > 0 && s.pinyin.length === countHanzi(s.hanzi), { path: ['pinyin'] })
export type ArticleSentence = z.infer<typeof ArticleSentence>

/** What allows us to show the text: our own, a permission, or an open license. */
export const Rights = z.enum(['own', 'permission', 'license'])
export type Rights = z.infer<typeof Rights>
/** Who decided: the rules, or a person, whom the rules never overrule. */
export const DecidedBy = z.enum(['rules', 'person'])
export type DecidedBy = z.infer<typeof DecidedBy>
/** The same for topics: the AI is asked when the rules are not certain. */
export const TopicsBy = z.enum(['rules', 'ai', 'person'])
export type TopicsBy = z.infer<typeof TopicsBy>
/** Of the working copy: being written, submitted to an admin, or returned with a note. What learners have is told by ArticleStanding. */
export const ArticleState = z.enum(['draft', 'waiting', 'returned'])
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

/** An upload of one or more files. It exists from its first article on. */
export const ImportRef = z.object({ id: z.uuid(), /** Its files, to recognize it later. */ name: line(200) })
export type ImportRef = z.infer<typeof ImportRef>

/** The whole article, new or changed. Its id is made in the browser, so that sending it twice does not make two. */
export const SaveArticle = z.object({
  ...content,
  /** The version that was changed; 0 is a new article. Another one in the database means that somebody else was faster. */
  version: z.number().int().min(0),
  /** null: the rules decide, or else the AI. */
  topics: ArticleTopics.nullable(),
  /** With a new article: the upload that it came with. */
  import: ImportRef.optional(),
})
export type SaveArticle = z.infer<typeof SaveArticle>

/** What classify() said, with the strongest words only, and what the AI said if it was asked about this text. */
export const TopicSuggestions = z.object({
  suggestions: z.array(z.object({ slug: TopicSlug, points: z.number(), words: z.array(z.object({ word: z.string(), points: z.number() })) })),
  certain: z.boolean(),
  /** main null: none of the topics fits. */
  ai: z.object({ main: TopicSlug.nullable() }).optional(),
})
export type TopicSuggestions = z.infer<typeof TopicSuggestions>

/** Editors see the names of their colleagues, but not their email. */
export const Colleague = z.object({ id: z.uuid(), first: z.string(), last: z.string() })
export type Colleague = z.infer<typeof Colleague>

/** Where an article stands. What is written may be ahead of what learners read, so this is more than one state. */
const standing = {
  version: z.number().int(),
  state: ArticleState,
  /** The version that learners read, unless it is archived; null: none. */
  liveVersion: z.number().int().nullable(),
  /** An approved version that takes its place at this time. No job does that, so an answer may be older than the time. */
  next: z.object({ version: z.number().int(), at: z.iso.datetime() }).nullable(),
  archived: z.boolean(),
}
export type ArticleStanding = z.infer<z.ZodObject<typeof standing>>
/** The same a while later: what was planned for a time has happened. */
export const standingAt = <T extends ArticleStanding>(a: T, now = Date.now()): T =>
  (a.next && Date.parse(a.next.at) <= now ? { ...a, liveVersion: a.next.version, next: null } : a)
export type Visibility = 'none' | 'scheduled' | 'published' | 'archived'
export const visibilityOf = ({ liveVersion, next, archived }: ArticleStanding): Visibility =>
  (archived ? 'archived' : liveVersion !== null ? 'published' : next ? 'scheduled' : 'none')
/** Whether something was written since an admin last approved a version. */
export const isUnapproved = ({ version, liveVersion, next }: ArticleStanding) => version !== (next?.version ?? liveVersion)

/** What an admin asks to be changed. */
export const Note = z.string().trim().min(1).max(1000).regex(/^[^\p{Cs}\0]*$/u)

export const Article = z.object({
  ...content,
  ...standing,
  id: z.uuid(),
  /** Why it was returned; stays until it is submitted again. */
  note: z.string().nullable(),
  /** null: neither the rules nor the AI found one, and nobody has chosen yet. */
  topics: ArticleTopics.nullable(),
  topicsBy: TopicsBy,
  evidence: TopicSuggestions,
  /** null: that account is gone. */
  author: Colleague.nullable(),
  /** Who saved it last. */
  editor: Colleague.nullable(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
})
export type Article = z.infer<typeof Article>

export const ArticleItem = Article.pick({ id: true, version: true, state: true, liveVersion: true, next: true, archived: true, title: true, topics: true, level: true, author: true, updatedAt: true }).extend({ hanzi: z.number().int() })
export type ArticleItem = z.infer<typeof ArticleItem>

/** all, those of the person who asks, those that wait for an admin, or those that still need somebody to choose a topic. */
export const ArticleFilter = z.enum(['all', 'mine', 'waiting', 'topic'])
export type ArticleFilter = z.infer<typeof ArticleFilter>
/** The one saved last comes first; cursor is the nextCursor of the answer before. */
export const ArticleQuery = z.object({
  show: ArticleFilter.default('all'),
  /** Only those that came with this upload. */
  import: z.uuid().optional(),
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

/** What an article gets as long as no person has chosen: a topic that the rules are certain of, or else the one of the AI. */
export function topicsByMachine({ suggestions, certain, ai }: TopicSuggestions): { topics: ArticleTopics | null; by: TopicsBy } {
  if (certain) return { topics: { main: suggestions[0].slug, more: [] }, by: 'rules' }
  return ai?.main ? { topics: { main: ai.main, more: [] }, by: 'ai' } : { topics: null, by: 'rules' }
}

export type Needed = 'title' | 'text' | 'topic' | 'level' | 'source' | 'rights' | 'drafts'
/** What an article lacks before it can be submitted. Translations are not required, but those of the AI need somebody who looks at them. */
export function missingIn(a: Pick<Article, 'title' | 'topics' | 'level' | 'source' | 'rights'> & { sentences: { draft?: true }[] }): Needed[] {
  const has: Record<Needed, boolean> = { title: !!a.title.trim(), text: a.sentences.length > 0, topic: !!a.topics, level: !!a.level, source: !!a.source.trim(), rights: !!a.rights, drafts: !a.sentences.some((s) => s.draft) }
  return (Object.keys(has) as Needed[]).filter((k) => !has[k])
}

/** For submitting: the version that the person has read. */
export const ArticleVersion = z.object({ version: z.number().int().min(1) })
export type ArticleVersion = z.infer<typeof ArticleVersion>
export const ReturnArticle = ArticleVersion.extend({ note: Note })
export type ReturnArticle = z.infer<typeof ReturnArticle>
/** Without a time, or with one that has passed, learners get it at once. */
export const PublishArticle = ArticleVersion.extend({ at: z.iso.datetime().optional() })
export type PublishArticle = z.infer<typeof PublishArticle>
export const ArchiveArticle = z.object({ archived: z.boolean() })
export type ArchiveArticle = z.infer<typeof ArchiveArticle>

/** An approved version, without its text. */
export const ApprovedItem = z.object({ version: z.number().int(), title: z.string(), /** From when on learners had it. */ visibleFrom: z.iso.datetime() })
export type ApprovedItem = z.infer<typeof ApprovedItem>
/** Newest first. */
export const ApprovedList = z.object({ items: z.array(ApprovedItem) })
export type ApprovedList = z.infer<typeof ApprovedList>
/** Everything to go on writing from an approved version. */
export const ApprovedArticle = Article.pick({ title: true, sentences: true, source: true, sourceUrl: true, rights: true, level: true, topics: true })
export type ApprovedArticle = z.infer<typeof ApprovedArticle>

/** So many articles can be uploaded at once. */
export const MOST_ARTICLES = 200
/** All texts of one question together, which keeps it below the 1 MB that the server accepts. */
export const MOST_TO_COMPARE = 200_000

/** Asks which texts are there already; each is a textKey(). */
export const CompareTexts = z.object({
  texts: z.array(z.string().min(1).max(LONGEST_ARTICLE * 2).regex(/^[^\p{Cs}\0]*$/u)).min(1).max(MOST_ARTICLES),
})
export type CompareTexts = z.infer<typeof CompareTexts>
/** One for each text, in their order: an article with the same one, or null. */
export const SameTexts = z.object({ items: z.array(z.object({ id: z.uuid(), title: z.string() }).nullable()) })
export type SameTexts = z.infer<typeof SameTexts>

/** A page of another site that holds an article. As long as the link of a source, which it becomes. */
export const PageLink = z.object({ url: z.url({ protocol: /^https?$/ }).max(1000) })
export type PageLink = z.infer<typeof PageLink>
/** The page as it came, which must never be shown as HTML; url is where the redirects ended. */
export const FetchedPage = z.object({ url: z.string(), html: z.string() })
export type FetchedPage = z.infer<typeof FetchedPage>

export const ImportItem = z.object({
  id: z.uuid(), name: z.string(), createdAt: z.iso.datetime(),
  /** null: that account is gone. */
  author: Colleague.nullable(),
  /** Articles that are still there. */
  articles: z.number().int(),
  /** Those that nobody has changed or submitted since. Undoing the upload deletes only these. */
  untouched: z.number().int(),
})
export type ImportItem = z.infer<typeof ImportItem>
/** The newest first; cursor as in ArticleQuery. */
export const ImportQuery = ArticleQuery.pick({ cursor: true, limit: true })
export type ImportQuery = z.infer<typeof ImportQuery>
export const ImportPage = z.object({ items: z.array(ImportItem), nextCursor: z.string().nullable() })
export type ImportPage = z.infer<typeof ImportPage>
/** What undoing an upload did. */
export const UndoneImport = z.object({ deleted: z.number().int(), kept: z.number().int() })
export type UndoneImport = z.infer<typeof UndoneImport>
