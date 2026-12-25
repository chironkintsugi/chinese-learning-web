export const PASS_SCORE = 60

/** null = self-assessed as passed, undefined = not done yet. */
export const isPassed = (s: number | null | undefined) => s === null || (s !== undefined && s >= PASS_SCORE)

/** Keeps the better of two results: a passing number, then null, then a failing number. */
export function better(old: number | null | undefined, next: number | null) {
  if (old === undefined) return next
  if (old === null || next === null) return isPassed(old) && !(old === null && isPassed(next)) ? old : next
  return Math.max(old, next)
}
