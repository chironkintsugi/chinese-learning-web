import { describe, expect, it } from 'vitest'
import { parseEnv } from './env.js'

const DATABASE_URL = 'postgresql://user:secret@localhost:5432/app'

describe('parseEnv', () => {
  it('fills in defaults', () => {
    expect(parseEnv({ DATABASE_URL })).toEqual({ NODE_ENV: 'development', HOST: '127.0.0.1', PORT: 3000, DATABASE_URL })
  })
  it('names a missing variable', () => expect(() => parseEnv({})).toThrow('DATABASE_URL: missing'))
  it('takes the Google settings together or not at all', () => {
    const google = { GOOGLE_CLIENT_ID: 'id', GOOGLE_CLIENT_SECRET: 'hidden', PUBLIC_URL: 'http://localhost:5173' }
    expect(parseEnv({ DATABASE_URL, ...google })).toMatchObject(google)
    expect(parseEnv({ DATABASE_URL, GOOGLE_CLIENT_ID: '', GOOGLE_CLIENT_SECRET: '', PUBLIC_URL: '' }).GOOGLE_CLIENT_ID).toBeUndefined()
    const run = () => parseEnv({ DATABASE_URL, GOOGLE_CLIENT_SECRET: 'hidden' })
    expect(run).toThrow(/GOOGLE_CLIENT_ID: missing[\s\S]*PUBLIC_URL: missing/)
    expect(run).not.toThrow(/hidden/)
  })
  it('takes the mail settings together, and needs them in production', () => {
    const mail = { SMTP_HOST: 'smtp.example.com', SMTP_USER: 'me@example.com', SMTP_PASSWORD: 'hidden' }
    expect(parseEnv({ DATABASE_URL, NODE_ENV: 'production', ...mail, SMTP_PORT: '587' })).toMatchObject({ ...mail, SMTP_PORT: 587 })
    expect(() => parseEnv({ DATABASE_URL, SMTP_HOST: 'smtp.example.com' })).toThrow(/SMTP_USER: missing[\s\S]*SMTP_PASSWORD: missing/)
    expect(() => parseEnv({ DATABASE_URL, NODE_ENV: 'production' })).toThrow('SMTP_HOST: missing')
  })
  it('names every wrong variable without showing its value', () => {
    const run = () => parseEnv({ DATABASE_URL: 'mysql://user:secret@localhost/app', PORT: 'abc' })
    expect(run).toThrow(/PORT: invalid[\s\S]*DATABASE_URL: invalid/)
    expect(run).not.toThrow(/secret/)
  })
})
