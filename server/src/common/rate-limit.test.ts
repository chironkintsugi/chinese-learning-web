import { expect, it } from 'vitest'
import { ipKey, RateLimit } from './rate-limit.js'

it('refuses calls above the limit until the window is over, per key', () => {
  const limit = new RateLimit(2, 1000)
  limit.hit('a', 0)
  limit.hit('a', 10)
  expect(() => limit.hit('a', 999)).toThrow('Too many attempts')
  limit.hit('b', 999)
  limit.hit('a', 1000)
})

it('starts over after clear()', () => {
  const limit = new RateLimit(1, 1000)
  limit.hit('a', 0)
  limit.clear('a')
  limit.hit('a', 1)
})

it('forgets old keys, so that it does not grow for ever', () => {
  const limit = new RateLimit(1, 1000)
  for (let i = 0; i < 100; i++) limit.hit(`k${i}`, 0)
  limit.hit('new', 60_000)
  expect(limit.size).toBe(1)
})

it('counts an IPv6 network as one address', () => {
  expect(ipKey('2001:db8::1')).toBe(ipKey('2001:0db8:0:0:ffff:1:2:3'))
  expect(ipKey('2001:db8:0:1::1')).not.toBe(ipKey('2001:db8:0:2::1'))
  expect(ipKey('::1')).toBe('0:0:0:0')
  expect([ipKey('10.0.0.1'), ipKey('::ffff:10.0.0.1')]).toEqual(['10.0.0.1', '::ffff:10.0.0.1'])
})
