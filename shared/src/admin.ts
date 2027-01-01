import { z } from 'zod'
import { Email, Role, User } from './auth.ts'

/** The password once more. The session remembers it for ten minutes, which the web app states in words. */
export const Confirm = z.object({ password: z.string().min(1).max(200) })
export type Confirm = z.infer<typeof Confirm>

/** Somebody as staff see them. */
export const Person = User.extend({ first: z.string(), last: z.string() })
export type Person = z.infer<typeof Person>

export const Member = Person.extend({ role: Role })
export type Member = z.infer<typeof Member>
export const Team = z.object({ items: z.array(Member) })
export type Team = z.infer<typeof Team>

/** Gives a role to an account that exists already. */
export const AddMember = z.object({ email: Email, role: Role })
export type AddMember = z.infer<typeof AddMember>
export const ChangeMember = z.object({ role: Role })
export type ChangeMember = z.infer<typeof ChangeMember>

/** Everything that gets into the log. admin.made is the command make-admin on the server, so it has no actor. */
export type Action = 'admin.made' | 'member.added' | 'member.changed' | 'member.removed'
  | 'topic.changed' | 'topic.hidden' | 'topic.shown' | 'topic.merged' | 'topic.split' | 'topic.words' | 'topic.restored' | 'topics.ordered' | 'classifier.changed'
  | 'topic.hint' | 'ai.changed'
  | 'article.added' | 'article.changed' | 'article.deleted'
  | 'article.submitted' | 'article.withdrawn' | 'article.returned' | 'article.published' | 'article.scheduled' | 'article.unscheduled' | 'article.archived' | 'article.shown'
  | 'import.added' | 'import.undone'
  | 'lesson.added' | 'lesson.changed' | 'lesson.deleted'
  | 'lesson.submitted' | 'lesson.withdrawn' | 'lesson.published' | 'lesson.hidden' | 'lesson.shown' | 'lesson.restored'
/** Small facts only: never content, names or secrets, which would outlive a deleted account. */
export const LogDetail = z.object({
  role: Role.optional(),
  from: Role.optional(),
  /** Slugs; text for the same reason as action below. */
  topic: z.string().optional(),
  into: z.string().optional(),
  /** How many words of the topic were changed. */
  words: z.number().int().optional(),
  /** Id of an article; subject is its author when that is somebody else. */
  article: z.uuid().optional(),
  /** Id of an upload of articles. */
  import: z.uuid().optional(),
  /** How many articles were deleted with it. */
  articles: z.number().int().optional(),
  /** Id of a lesson, in the same way. */
  lesson: z.string().optional(),
})
export type LogDetail = z.infer<typeof LogDetail>
export const LogEntry = z.object({
  id: z.number().int(),
  at: z.iso.datetime(),
  /** An Action; text, so that an old tab can still show the rest of the log after an update. */
  action: z.string(),
  /** null: that account is gone, or for subject also that it was not about a person. */
  actor: Person.nullable(),
  subject: Person.nullable(),
  detail: LogDetail,
})
export type LogEntry = z.infer<typeof LogEntry>

/** Newest first; cursor is the nextCursor of the answer before. */
export const LogQuery = z.object({ cursor: z.coerce.number().int().min(1).max(2_147_483_647).optional(), limit: z.coerce.number().int().min(1).max(100).default(50) })
export type LogQuery = z.infer<typeof LogQuery>
export const LogPage = z.object({ items: z.array(LogEntry), nextCursor: z.number().int().nullable() })
export type LogPage = z.infer<typeof LogPage>
