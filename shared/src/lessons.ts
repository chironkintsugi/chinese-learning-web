import { z } from 'zod'
import { Article, ArticlePage, ArticleSentence, countHanzi, DecidedBy, LONGEST_ARTICLE, MOST_SENTENCES, Rights } from './articles.ts'
import { ChangeTopic } from './topics.ts'

/** The slugs of CATEGORIES in src/lessons.ts, in the same order. */
export const LessonCategory = z.enum([
  'animation', 'listening', 'technology', 'education', 'idioms', 'family', 'daily-life', 'interviews', 'little-monk', 'podcast', 'shopping', 'journey-to-the-west', 'science',
])
export type LessonCategory = z.infer<typeof LessonCategory>

/** Seconds from the start of the video, to the millisecond. */
const Seconds = z.number().min(0).max(24 * 3600).transform((n) => Math.round(n * 1000) / 1000)

const { hanzi, pinyin, vi } = ArticleSentence.shape
/** Has the shape of Sentence in src/transcripts.ts. A sentence has both times or none. */
export const LessonSentence = z.object({ hanzi, pinyin, vi, start: Seconds.optional(), end: Seconds.optional() })
  .refine((s) => s.pinyin.length > 0 && s.pinyin.length === countHanzi(s.hanzi), { path: ['pinyin'] })
  .refine((s) => (s.start === undefined ? s.end === undefined : s.end !== undefined && s.end > s.start), { path: ['start'] })
export type LessonSentence = z.infer<typeof LessonSentence>

const { title, source } = Article.shape
/** Everything that people write. As for articles, something unfinished can be saved. */
const content = {
  title,
  /** Shown on the cover of a lesson without a video: a few characters, and an emoji. */
  cover: z.string().trim().max(12).regex(/^[^\p{Cc}\p{Cs}]*$/u),
  emoji: z.union([z.literal(''), ChangeTopic.shape.emoji.unwrap()]),
  category: LessonCategory.nullable(),
  /** '' while the voice of the device reads the sentences. */
  youtubeId: z.string().regex(/^([\w-]{11})?$/),
  sentences: z.array(LessonSentence).max(MOST_SENTENCES)
    .refine((all) => all.reduce((n, s) => n + s.pinyin.length, 0) <= LONGEST_ARTICLE)
    .refine((all) => all.reduce((n, s) => n + s.vi.length, 0) <= 100_000),
  /** 1 to 6, and 7 for HSK 7 to 9. */
  level: Article.shape.level,
  levelBy: DecidedBy,
  source,
  sourceUrl: Article.shape.sourceUrl,
  rights: Rights.nullable(),
}

/** The whole lesson for dictation and shadowing, new or changed; version works as in SaveArticle. */
export const SaveLesson = z.object({ ...content, version: z.number().int().min(0) })
export type SaveLesson = z.infer<typeof SaveLesson>

/** A lesson as staff see it. Submitting and publishing come with milestone 2 of docs/specs/lessons.md. */
export const StaffLesson = z.object({
  ...content,
  id: z.uuid(),
  version: z.number().int(),
  author: Article.shape.author,
  editor: Article.shape.editor,
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
})
export type StaffLesson = z.infer<typeof StaffLesson>

export const LessonItem = StaffLesson.pick({ id: true, title: true, cover: true, emoji: true, category: true, youtubeId: true, level: true, author: true, updatedAt: true })
  .extend({ /** Number of sentences. */ length: z.number().int() })
export type LessonItem = z.infer<typeof LessonItem>

export const LessonFilter = z.enum(['all', 'mine'])
export type LessonFilter = z.infer<typeof LessonFilter>
/** The one saved last comes first; video finds the lessons that use it already. */
export const LessonQuery = z.object({
  show: LessonFilter.default('all'),
  video: z.string().regex(/^[\w-]{11}$/).optional(),
  cursor: z.string().regex(/^\d{1,13}_[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/).optional(),
  limit: z.coerce.number().int().min(1).max(100).default(50),
})
export type LessonQuery = z.infer<typeof LessonQuery>
export const LessonList = ArticlePage.extend({ items: z.array(LessonItem) })
export type LessonList = z.infer<typeof LessonList>

/** The place of the first sentence that a video could not play in order; -1: every one has its time. */
export const firstUntimed = (sentences: Pick<LessonSentence, 'start' | 'end'>[]) =>
  sentences.findIndex(({ start, end }, i) => start === undefined || end === undefined || end <= start || start < (sentences[i - 1]?.start ?? 0))

/** How long it takes: to the end of the last sentence, or about five seconds for each one that the device reads. */
export const minutesOf = (sentences: Pick<LessonSentence, 'end'>[]) => Math.max(1, Math.round((sentences.at(-1)?.end ?? sentences.length * 5) / 60))

export type LessonNeeds = 'title' | 'text' | 'times' | 'category' | 'level' | 'source' | 'rights'
/** What a lesson lacks before it can be submitted. Times count only with a video, and translations are not required. */
export function missingInLesson(l: Pick<SaveLesson, 'title' | 'youtubeId' | 'category' | 'level' | 'source' | 'rights'> & { sentences: Pick<LessonSentence, 'start' | 'end'>[] }): LessonNeeds[] {
  const has: Record<LessonNeeds, boolean> = {
    title: !!l.title.trim(), text: l.sentences.length > 0, times: !l.youtubeId || (l.sentences.length > 0 && firstUntimed(l.sentences) < 0),
    category: !!l.category, level: !!l.level, source: !!l.source.trim(), rights: !!l.rights,
  }
  return (Object.keys(has) as LessonNeeds[]).filter((k) => !has[k])
}
