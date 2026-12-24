import type { AddressInfo } from 'node:net'
import { createApp } from '../src/app.js'
import type { Env } from '../src/config/env.js'
import { testEnv } from './database.js'

/** Starts the real application on a free port. */
export async function startApp(change: Partial<Env> = {}) {
  const app = await createApp({ ...testEnv(), ...change })
  await app.listen(0, '127.0.0.1')
  const { port } = app.getHttpServer().address() as AddressInfo
  return {
    app,
    call: (path: string, init?: RequestInit) => fetch(`http://127.0.0.1:${port}/api${path}`, init),
    close: () => app.close(),
  }
}
export type TestApp = Awaited<ReturnType<typeof startApp>>
