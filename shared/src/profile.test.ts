import { expect, it } from 'vitest'
import { ProfileChange } from './profile.ts'

const ok = (change: unknown) => ProfileChange.safeParse(change).success

it('takes any part of a profile, but not nothing', () => {
  expect(ProfileChange.parse({ first: ' An ', id: 'x' })).toEqual({ first: 'An' })
  expect([ok({ last: '' }), ok({ avatar: '' }), ok({}), ok({ id: 'x' }), ok(undefined)]).toEqual([true, true, false, false, false])
})

it('limits names and pictures', () => {
  const picture = 'data:image/jpeg;base64,'
  expect([ok({ first: 'x'.repeat(40) }), ok({ first: 'x'.repeat(41) })]).toEqual([true, false])
  expect([ok({ avatar: `${picture}/9j/4A==` }), ok({ avatar: picture + 'A'.repeat(200 * 1024) })]).toEqual([true, false])
  for (const avatar of ['https://evil.example/x.png', 'data:image/svg+xml;base64,AAAA', 'data:text/html;base64,AAAA', `${picture}A"onerror=`]) {
    expect(ok({ avatar }), avatar).toBe(false)
  }
})
