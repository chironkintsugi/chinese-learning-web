import type { AddressInfo } from 'node:net'
import type { Type } from '@nestjs/common'
import { createApp } from '../src/app.js'
import type { Env } from '../src/config/env.js'
import { testEnv } from './database.js'

/** Starts the real application on a free port. */
export async function startApp(change: Partial<Env> = {}, extra: Type[] = []) {
  const app = await createApp({ ...testEnv(), ...change }, extra)
  await app.listen(0, '127.0.0.1')
  const { port } = app.getHttpServer().address() as AddressInfo
  const origin = `http://127.0.0.1:${port}`
  return {
    app,
    origin,
    /** Sends the Origin header like a browser would; headers in init win. */
    call: (path: string, init: RequestInit = {}) => fetch(`${origin}/api${path}`, { ...init, headers: { origin, ...init.headers as Record<string, string> } }),
    close: () => app.close(),
  }
}
export type TestApp = Awaited<ReturnType<typeof startApp>>
