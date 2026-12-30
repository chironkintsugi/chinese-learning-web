import type { Colleague } from '@schinese/shared'

// What articles and lessons have in common while they are written.

/** Somebody who goes on writing within this time gets one line in the log, not one for each time they save. */
const SITTING = 60 * 60 * 1000

export const COLLEAGUE = { select: { id: true, first: true, last: true } }
export const PEOPLE = { author: COLLEAGUE, editor: COLLEAGUE }

/** Whether this change belongs to the last one of the same person. */
export const goesOn = (before: { editor: Colleague | null; updatedAt: string }, actorId: string, at: Date) =>
  before.editor?.id === actorId && at.getTime() - Date.parse(before.updatedAt) < SITTING

/** Whom the log names: nobody, if people work on what is their own. */
export const otherThan = (actorId: string, authorId: string | null = null) => (authorId === actorId ? null : authorId)

/** The part of a list, the one saved last first, that follows the cursor. */
export function olderThan(cursor?: string) {
  if (!cursor) return {}
  const [time, id] = cursor.split('_')
  const at = new Date(Number(time))
  return { OR: [{ updatedAt: { lt: at } }, { updatedAt: at, id: { lt: id } }] }
}
/** rows holds one more than limit if there is a next part. */
export function cursorOf(rows: { id: string; updatedAt: Date }[], limit: number) {
  const last = rows[limit - 1]
  return rows.length > limit ? `${last.updatedAt.getTime()}_${last.id}` : null
}
