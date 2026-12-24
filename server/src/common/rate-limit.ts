import { isIPv6 } from 'node:net'
import { AppError } from './app-error.js'

/**
 * Allows max calls per key in each window. Counts in the memory of this process: a restart forgets them,
 * and several server processes would each count for themselves.
 */
export class RateLimit {
  private readonly seen = new Map<string, { count: number; until: number }>()
  private nextSweep = 0

  constructor(private readonly max: number, private readonly windowMs: number) {}

  hit(key: string, now = Date.now()) {
    this.sweep(now)
    const entry = this.seen.get(key)
    if (!entry || entry.until <= now) {
      this.seen.set(key, { count: 1, until: now + this.windowMs })
      return
    }
    if (entry.count >= this.max) throw new AppError(429, 'too_many_requests', 'Too many attempts, try again later')
    entry.count++
  }

  clear(key: string) {
    this.seen.delete(key)
  }

  get size() {
    return this.seen.size
  }

  private sweep(now: number) {
    if (now < this.nextSweep) return
    this.nextSweep = now + 60_000
    for (const [key, { until }] of this.seen) if (until <= now) this.seen.delete(key)
  }
}

/** One home connection owns a whole IPv6 /64 network, so all of it counts as one address. */
export function ipKey(ip = '') {
  if (!isIPv6(ip) || ip.includes('.')) return ip
  const [head, tail] = ip.split('::')
  const left = head ? head.split(':') : []
  const right = tail ? tail.split(':') : []
  const groups = tail === undefined ? left : [...left, ...Array<string>(8 - left.length - right.length).fill('0'), ...right]
  return groups.slice(0, 4).map((g) => parseInt(g, 16).toString(16)).join(':')
}
