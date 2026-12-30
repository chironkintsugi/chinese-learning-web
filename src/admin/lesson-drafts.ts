import type { LessonCategory, Rights, SaveLesson, StaffLesson } from '@schinese/shared'
import { youtubeId } from '../custom'
import { getLesson, putLesson } from './api'
import { clean } from './article-text'
import { draftStore } from './drafts'
import { parseLesson, toLessonLine, toLessonSentence, type LessonLine } from './lesson-text'
import type { Kind } from './use-writing'

/** A lesson for dictation and shadowing while somebody works on it. */
export type LessonDraft = {
  version: number
  title: string
  lines: LessonLine[]
  /** The big field as it was typed; null: writeLesson() makes it from the lines. */
  text: string | null
  /** The link as it was typed. */
  video: string
  cover: string
  emoji: string
  category: LessonCategory | null
  /** null: suggested from the words. */
  level: number | null
  source: string
  sourceUrl: string
  rights: Rights | null
}
export const NEW_LESSON: LessonDraft = {
  version: 0, title: '', lines: [], text: null, video: '', cover: '', emoji: '', category: null, level: null, source: '', sourceUrl: '', rights: null,
}

export const draftOfLesson = (l: StaffLesson): LessonDraft => ({
  version: l.version, title: l.title, lines: l.sentences.map(toLessonLine), text: null, video: l.youtubeId && `https://youtu.be/${l.youtubeId}`, cover: l.cover, emoji: l.emoji,
  category: l.category, level: l.levelBy === 'person' ? l.level : null, source: l.source, sourceUrl: l.sourceUrl, rights: l.rights,
})
/** Lines are never changed in place, so each is written once; with a thousand of them, typing would stumble otherwise. */
const written = new WeakMap<LessonLine, string>()
function essenceOf(l: LessonLine) {
  let text = written.get(l)
  // A time that cannot be read is a change too
  if (text === undefined) written.set(l, text = JSON.stringify([toLessonSentence(l), [l.start, l.end].filter((t) => t.trim()).length]))
  return text
}
const essence = ({ title, lines, video, cover, emoji, category, level, source, sourceUrl, rights }: LessonDraft) =>
  JSON.stringify([
    [title, cover, emoji, source, sourceUrl].map(clean), youtubeId(video.trim()) ?? video.trim(), category, level, rights,
    lines.map(essenceOf),
  ])

export const LESSON_WRITING: Kind<StaffLesson, LessonDraft, SaveLesson> = {
  path: '/admin/lessons', missing: 'no_lesson', changed: 'lesson_changed', get: getLesson, put: putLesson, draftOf: draftOfLesson,
  drafts: draftStore('lesson', NEW_LESSON, (l) => typeof l.start === 'string' && typeof l.end === 'string'),
  same: (a, b) => essence(a) === essence(b),
  waits: (saved) => saved.submittedVersion !== null,
  loses: ({ text }) => !!text && parseLesson(text).lost.length > 0,
}
