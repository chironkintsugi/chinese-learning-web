import { describe, expect, it } from 'vitest'
import { parseEnv } from './env.js'

const DATABASE_URL = 'postgresql://user:secret@localhost:5432/app'

describe('parseEnv', () => {
  it('fills in defaults', () => {
    expect(parseEnv({ DATABASE_URL })).toEqual({ NODE_ENV: 'development', HOST: '127.0.0.1', PORT: 3000, DATABASE_URL })
  })
  it('names a missing variable', () => expect(() => parseEnv({})).toThrow('DATABASE_URL: missing'))
  it('names every wrong variable without showing its value', () => {
    const run = () => parseEnv({ DATABASE_URL: 'mysql://user:secret@localhost/app', PORT: 'abc' })
    expect(run).toThrow(/PORT: invalid[\s\S]*DATABASE_URL: invalid/)
    expect(run).not.toThrow(/secret/)
  })
})
