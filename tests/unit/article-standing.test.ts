import { expect, it } from 'vitest'
import { isUnapproved, standingAt, visibilityOf, type ArticleStanding } from '@schinese/shared'

const AT = '2030-01-01T08:00:00.000Z'
const before = Date.parse(AT) - 1
const a: ArticleStanding = { version: 3, state: 'draft', liveVersion: null, next: null, archived: false }

it('tells what learners have', () => {
  expect(visibilityOf(a)).toBe('none')
  expect(visibilityOf({ ...a, next: { version: 3, at: AT } })).toBe('scheduled')
  expect(visibilityOf({ ...a, liveVersion: 2, next: { version: 3, at: AT } })).toBe('published')
  expect(visibilityOf({ ...a, liveVersion: 2, archived: true })).toBe('archived')
})

it('puts the planned version in its place as soon as the time has come', () => {
  const planned = { ...a, liveVersion: 1, next: { version: 3, at: AT } }
  expect(standingAt(planned, before)).toBe(planned)
  expect(standingAt(planned, Date.parse(AT))).toEqual({ ...a, liveVersion: 3 })
})

it('knows whether something was written after the last approval', () => {
  expect(isUnapproved(a)).toBe(true)
  expect(isUnapproved({ ...a, liveVersion: 3 })).toBe(false)
  expect(isUnapproved({ ...a, liveVersion: 2, next: { version: 3, at: AT } })).toBe(false)
  expect(isUnapproved({ ...a, liveVersion: 3, next: { version: 2, at: AT } })).toBe(true)
})
