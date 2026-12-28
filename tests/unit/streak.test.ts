import { expect, it } from 'vitest'
import { activeDays, countStreak, longestStreak } from '../../src/store'

const now = new Date(2026, 0, 10, 9)

it('a day counts when something was practiced or when the learner checked in', () => {
  const days = activeDays({ checkins: ['2026-01-08'], minutes: { '2026-01-09': { vocab: 0.5 }, '2026-01-10': { speaking: 3 }, '2026-01-05': { dictation: 0 } } })
  expect([...days].sort()).toEqual(['2026-01-08', '2026-01-09', '2026-01-10'])
  expect(countStreak(days, now)).toBe(3)
})
it('today may still be missing, yesterday may not', () => {
  expect(countStreak(new Set(['2026-01-08', '2026-01-09']), now)).toBe(2)
  expect(countStreak(new Set(['2026-01-07', '2026-01-08']), now)).toBe(0)
})
it('finds the longest streak across months', () => {
  expect(longestStreak(new Set(['2025-12-30', '2025-12-31', '2026-01-01', '2026-01-09', '2026-01-10']))).toBe(3)
  expect(longestStreak(new Set())).toBe(0)
})
