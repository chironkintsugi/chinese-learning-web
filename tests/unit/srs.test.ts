import { describe, expect, it } from 'vitest'
import { EMPTY_CARD, intervalLabel, isDue, isMastered, review, type Rating } from '../../src/srs'

const now = new Date(2026, 0, 10, 21, 30).getTime()
const day = (n: number) => new Date(2026, 0, 10 + n).getTime()

describe('review', () => {
  it('schedules a new word', () => {
    expect(review(EMPTY_CARD, 3, now)).toMatchObject({ days: 1, due: day(1) })
    expect(review(EMPTY_CARD, 4, now)).toMatchObject({ days: 4, due: day(4) })
  })
  it('keeps a forgotten word in the same session and lowers its ease', () => {
    const c = review({ due: 0, days: 10, ease: 2.5 }, 1, now)
    expect(c).toMatchObject({ days: 0, due: now + 60_000 })
    expect(c.ease).toBeCloseTo(2.3)
  })
  it('grows the interval but never past a year', () => {
    expect(review({ due: 0, days: 10, ease: 2.5 }, 3, now).days).toBe(25)
    expect(review({ due: 0, days: 300, ease: 2.5 }, 4, now).days).toBe(365)
  })
  it('makes easy wait longer than good, however short the interval', () => {
    for (const days of [1, 2, 3, 10]) for (const ease of [1.3, 2.5]) {
      const [good, easy] = [3, 4].map((r) => review({ due: 0, days, ease }, r as Rating, now).days)
      expect(easy).toBeGreaterThan(good)
    }
  })
  it('keeps the schedule of a word practiced before its day, unless it was forgotten', () => {
    const card = { due: day(3), days: 5, ease: 2.5, reviewedAt: 1 }
    for (const r of [2, 3, 4] as const) {
      expect(review(card, r, now)).toBe(card)
      expect(intervalLabel(card, r, now)).toBe('3 ngày')
    }
    expect(review(card, 1, now).days).toBe(0)
    expect(intervalLabel(card, 1, now)).toBe('< 1 ngày')
    expect(review(card, 3, day(3)).days).toBe(13) // on its day it counts
  })
})

it('a word due later today is already due', () => {
  expect(isDue({ due: day(0) + 23 * 3_600_000, days: 1, ease: 2.5 }, now)).toBe(true)
  expect(isDue({ due: day(1), days: 1, ease: 2.5 }, now)).toBe(false)
  expect(isDue(undefined, now)).toBe(false)
})
it('counts 21 days as mastered', () => {
  expect(isMastered({ due: 0, days: 21, ease: 2.5 })).toBe(true)
  expect(isMastered({ due: 0, days: 20, ease: 2.5 })).toBe(false)
})
