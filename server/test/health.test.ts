import { ApiError, Health } from '@schinese/shared'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { startApp, type TestApp } from './app.js'

describe('with a database', () => {
  let server: TestApp
  beforeAll(async () => { server = await startApp() })
  afterAll(() => server.close())

  it('GET /health is ok', async () => {
    const res = await server.call('/health')
    expect(res.status).toBe(200)
    expect(Health.parse(await res.json())).toEqual({ ok: true })
  })
  it('sends security headers and hides the framework', async () => {
    const { headers } = await server.call('/health')
    expect(headers.get('x-content-type-options')).toBe('nosniff')
    expect(headers.has('x-powered-by')).toBe(false)
  })
  it('answers an unknown path in the common error format', async () => {
    const res = await server.call('/nothing-here')
    expect(res.status).toBe(404)
    expect(ApiError.parse(await res.json()).error.code).toBe('not_found')
  })
  it('answers broken and oversized JSON in the common error format', async () => {
    const send = (body: string) => server.call('/health', { method: 'POST', headers: { 'content-type': 'application/json' }, body })
    const broken = await send('{')
    expect([broken.status, ApiError.parse(await broken.json()).error.code]).toEqual([400, 'invalid_input'])
    const large = await send(JSON.stringify('x'.repeat(1_100_000)))
    expect([large.status, ApiError.parse(await large.json()).error.code]).toEqual([413, 'too_large'])
  })
})

describe('without a database', () => {
  it('starts anyway, and GET /health reports it', async () => {
    const server = await startApp({ DATABASE_URL: 'postgresql://nobody:secret@127.0.0.1:1/none' })
    const res = await server.call('/health')
    const text = await res.text()
    expect(res.status).toBe(503)
    expect(ApiError.parse(JSON.parse(text)).error.code).toBe('database_unavailable')
    expect(text).not.toMatch(/secret|127\.0\.0\.1/)
    await server.close()
  })
})
