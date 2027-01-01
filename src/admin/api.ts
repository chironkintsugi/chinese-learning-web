import { useCallback } from 'react'
import type { AddMember, AiSettings, AiStatus, ApprovedArticle, ApprovedList, ArchiveArticle, Article, ArticleFilter, ArticlePage, ArticleVersion, ChangeMember, ChangeTopic, ChangeWords, Classifier, CompareTexts, Confirm, DraftTranslations, FetchedPage, HideLesson, ImportPage, LessonFilter, LessonItem, LessonList, LessonVersion, LogPage, Member, OrderTopics, PageLink, PublishArticle, ReturnArticle, SameTexts, SaveArticle, SaveLesson, StaffLesson, Team, TopicChanges, TopicSlug, TranslateSentences, UndoneImport } from '@schinese/shared'
import { useAccount } from '../account'
import { ApiFailure, call } from '../api'

export const postPasswordAgain = (body: Confirm) => call<void>('POST', '/admin/confirm', body)
export const getTeam = () => call<Team>('GET', '/admin/team')
export const postMember = (body: AddMember) => call<Member>('POST', '/admin/team', body)
export const patchMember = (id: string, body: ChangeMember) => call<void>('PATCH', `/admin/team/${id}`, body)
export const deleteMember = (id: string) => call<void>('DELETE', `/admin/team/${id}`)
export const getLog = (cursor?: number) => call<LogPage>('GET', `/admin/log${cursor ? `?cursor=${cursor}` : ''}`)
export const getTopics = () => call<TopicChanges>('GET', '/admin/topics')
export const patchTopic = (slug: TopicSlug, body: ChangeTopic) => call<TopicChanges>('PATCH', `/admin/topics/${slug}`, body)
export const deleteTopicChanges = (slug: TopicSlug) => call<TopicChanges>('DELETE', `/admin/topics/${slug}`)
export const putOrder = (body: OrderTopics) => call<TopicChanges>('PUT', '/admin/topics/order', body)
export const putWords = (slug: TopicSlug, body: ChangeWords) => call<TopicChanges>('PUT', `/admin/topics/${slug}/words`, body)
export const putClassifier = (body: Classifier) => call<TopicChanges>('PUT', '/admin/classifier', body)
export const getAi = () => call<AiStatus>('GET', '/admin/ai')
export const putAi = (body: AiSettings) => call<AiStatus>('PUT', '/admin/ai', body)
export const postTranslation = (body: TranslateSentences) => call<DraftTranslations>('POST', '/admin/ai/translate', body)
export const getArticles = (show: ArticleFilter, upload: string | null, cursor?: string) =>
  call<ArticlePage>('GET', `/admin/articles?show=${show}${upload ? `&import=${upload}` : ''}${cursor ? `&cursor=${cursor}` : ''}`)
export const getArticle = (id: string) => call<Article>('GET', `/admin/articles/${id}`)
export const putArticle = (id: string, body: SaveArticle) => call<Article>('PUT', `/admin/articles/${id}`, body)
/** Asks the AI for a topic when the article has none. */
export const postTopic = (id: string, body: ArticleVersion) => call<Article>('POST', `/admin/articles/${id}/topic`, body)
export const deleteArticle = (id: string) => call<void>('DELETE', `/admin/articles/${id}`)
export const getApprovedList = (id: string) => call<ApprovedList>('GET', `/admin/articles/${id}/versions`)
export const getApproved = (id: string, version: number) => call<ApprovedArticle>('GET', `/admin/articles/${id}/versions/${version}`)
export const postArticleSubmit = (id: string, body: ArticleVersion) => call<Article>('POST', `/admin/articles/${id}/submit`, body)
export const deleteArticleSubmission = (id: string) => call<Article>('DELETE', `/admin/articles/${id}/submit`)
export const postReturn = (id: string, body: ReturnArticle) => call<Article>('POST', `/admin/articles/${id}/return`, body)
export const postArticle = (id: string, body: PublishArticle) => call<Article>('POST', `/admin/articles/${id}/publish`, body)
export const deleteSchedule = (id: string) => call<Article>('DELETE', `/admin/articles/${id}/publish`)
export const postArchive = (id: string, body: ArchiveArticle) => call<Article>('POST', `/admin/articles/${id}/archive`, body)
export const getImports = (cursor?: string) => call<ImportPage>('GET', `/admin/imports${cursor ? `?cursor=${cursor}` : ''}`)
export const postCompare = (body: CompareTexts) => call<SameTexts>('POST', '/admin/imports/compare', body)
export const postPage = (body: PageLink) => call<FetchedPage>('POST', '/admin/imports/page', body)
export const deleteImport = (id: string) => call<UndoneImport>('DELETE', `/admin/imports/${id}`)
export const getLessons = (show: LessonFilter, cursor?: string) => call<LessonList>('GET', `/admin/lessons?show=${show}${cursor ? `&cursor=${cursor}` : ''}`)
/** Those that ship with the app and were changed by staff. */
export async function getChangedLessons() {
  const items: LessonItem[] = []
  for (let cursor: string | null = ''; cursor !== null;) {
    const page: LessonList = await call('GET', `/admin/lessons?show=built-in&limit=100${cursor && `&cursor=${cursor}`}`)
    items.push(...page.items)
    cursor = page.nextCursor
  }
  return items
}
/** The lessons that use this video. */
export const getLessonsWith = (video: string) => call<LessonList>('GET', `/admin/lessons?video=${video}`)
/** undefined: it ships with the app, and nobody has changed it. */
export const getLesson = (id: string) => call<StaffLesson | undefined>('GET', `/admin/lessons/${id}`)
export const putLesson = (id: string, body: SaveLesson) => call<StaffLesson>('PUT', `/admin/lessons/${id}`, body)
export const deleteLesson = (id: string) => call<void>('DELETE', `/admin/lessons/${id}`)
export const postSubmit = (id: string, body: LessonVersion) => call<StaffLesson>('POST', `/admin/lessons/${id}/submit`, body)
export const deleteSubmission = (id: string) => call<StaffLesson>('DELETE', `/admin/lessons/${id}/submit`)
export const postPublish = (id: string, body: LessonVersion) => call<StaffLesson>('POST', `/admin/lessons/${id}/publish`, body)
export const postHide = (id: string, body: HideLesson) => call<StaffLesson>('POST', `/admin/lessons/${id}/hide`, body)

export const hasCode = (e: unknown, ...codes: string[]) => e instanceof ApiFailure && codes.includes(e.code)

/**
 * Every request of the admin area goes through this. When the server answers as if the area did not exist, the role is
 * gone; asking who is signed in tells the app, which then closes the area.
 */
export function useAsk() {
  const { refresh } = useAccount()
  return useCallback(async <T>(request: Promise<T>) => {
    try {
      return await request
    } catch (e) {
      if (hasCode(e, 'not_found', 'unauthorized')) await refresh().catch(() => {})
      throw e
    }
  }, [refresh])
}
