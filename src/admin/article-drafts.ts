import type { ApprovedArticle, Article, ArticleTopics, Rights, SaveArticle } from '@schinese/shared'
import { getArticle, putArticle } from './api'
import { clean, parseArticle, toLine, toSentence, type Line } from './article-text'
import { draftStore } from './drafts'
import type { Kind } from './use-writing'

/** An article while somebody works on it. */
export type Draft = {
  version: number
  title: string
  lines: Line[]
  /** The big field as it was typed; null: writeArticle() makes it from the lines. */
  text: string | null
  /** null: left to the rules and the AI. level null: left to the vocabulary. */
  topics: ArticleTopics | null
  level: number | null
  source: string
  sourceUrl: string
  rights: Rights | null
}
export const NEW: Draft = { version: 0, title: '', lines: [], text: null, topics: null, level: null, source: '', sourceUrl: '', rights: null }

export const draftOf = (a: Article): Draft => ({
  version: a.version, title: a.title, lines: a.sentences.map(toLine), text: null, topics: a.topicsBy === 'person' ? a.topics : null,
  level: a.levelBy === 'person' ? a.level : null, source: a.source, sourceUrl: a.sourceUrl, rights: a.rights,
})
/** What to go on writing from: topic and level stay as they were approved, whatever the rules say today. */
export const draftOfApproved = (a: ApprovedArticle): Partial<Draft> => ({
  title: a.title, lines: a.sentences.map(toLine), text: null, topics: a.topics, level: a.level, source: a.source, sourceUrl: a.sourceUrl, rights: a.rights,
})
const essence = ({ title, lines, topics, level, source, sourceUrl, rights }: Draft) =>
  JSON.stringify([clean(title), lines.map(toSentence).map((s) => [s.hanzi, s.pinyin, s.vi, !!s.para, !!s.draft]), topics && [topics.main, topics.more], level, clean(source), clean(sourceUrl), rights])

export const ARTICLES: Kind<Article, Draft, SaveArticle> = {
  path: '/admin/articles', missing: 'no_article', changed: 'article_changed', get: getArticle, put: putArticle, draftOf,
  drafts: draftStore('article', NEW),
  same: (a, b) => essence(a) === essence(b),
  waits: (saved) => saved.state === 'waiting',
  loses: ({ text }) => !!text && parseArticle(text).lost.length > 0,
}
