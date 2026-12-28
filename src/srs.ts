/** Review schedule of a word. days = current interval (0: still within today). reviewedAt is missing in old data. */
export type Card = { due: number; days: number; ease: number; reviewedAt?: number }
export type Rating = 1 | 2 | 3 | 4

export const EMPTY_CARD: Card = { due: 0, days: 0, ease: 2.5 }
/** An interval of 21 days or more counts as mastered. */
export const MASTERED_DAYS = 21

export const RATINGS: { value: Rating; label: string; tone: string }[] = [
  { value: 1, label: 'Lại', tone: 'again' },
  { value: 2, label: 'Khó', tone: 'hard' },
  { value: 3, label: 'Tốt', tone: 'ok' },
  { value: 4, label: 'Dễ', tone: 'easy' },
]

/** New interval in days: a simplified version of the SM-2 algorithm used by Anki. */
function nextDays({ days, ease }: Card, r: Rating) {
  if (r === 1) return 0
  if (!days) return { 2: 0, 3: 1, 4: 4 }[r]
  const grown = (factor: number) => Math.max(days + 1, Math.round(days * factor))
  // Easy always waits longer than good, also where rounding would make them the same
  return Math.min(365, r === 2 ? grown(1.2) : r === 3 ? grown(ease) : Math.max(grown(ease) + 1, grown(ease * 1.3)))
}

/** Practiced before its day. Remembering it then proves little, so the schedule stays; only forgetting counts. */
export const isEarly = (card: Card | undefined, now = Date.now()) => !!card && card.days > 0 && !isDue(card, now)

export function review(card: Card, r: Rating, now = Date.now()): Card {
  if (r !== 1 && isEarly(card, now)) return card
  const days = nextDays(card, r)
  const ease = Math.max(1.3, card.ease + { 1: -0.2, 2: -0.15, 3: 0, 4: 0.15 }[r])
  // Reviews are per day: due from the start of that day, whatever time you studied today
  const d = new Date(now)
  const due = days ? new Date(d.getFullYear(), d.getMonth(), d.getDate() + days).getTime() : now + (r === 1 ? 1 : 10) * 60_000
  return { due, days, ease, reviewedAt: now }
}

export const intervalLabel = (card: Card | undefined, r: Rating, now = Date.now()) => {
  const n = card && r !== 1 && isEarly(card, now)
    ? Math.round((card.due - new Date(now).setHours(0, 0, 0, 0)) / 86_400_000)
    : nextDays(card ?? EMPTY_CARD, r)
  return n ? `${n} ngày` : '< 1 ngày'
}

export const isMastered = (c?: Card) => !!c && c.days >= MASTERED_DAYS

/** Due today. */
export const isDue = (c: Card | undefined, now = Date.now()) => !!c && c.due <= new Date(now).setHours(23, 59, 59, 999)

export function progressOf(words: { id: string }[], cards: Record<string, Card>) {
  const learned = words.filter((w) => cards[w.id]).length
  const mastered = words.filter((w) => isMastered(cards[w.id])).length
  return { learned, mastered, learning: learned - mastered, fresh: words.length - learned, percent: words.length ? Math.round((mastered / words.length) * 100) : 0 }
}
