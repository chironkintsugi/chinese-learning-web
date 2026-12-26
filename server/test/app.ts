import type { AddressInfo } from 'node:net'
import type { Type } from '@nestjs/common'
import { createApp } from '../src/app.js'
import { codeMail } from '../src/auth/code-mail.js'
import { Mailer } from '../src/auth/mailer.js'
import type { Env } from '../src/config/env.js'
import { testEnv } from './database.js'

/** Starts the real application on a free port. */
export async function startApp(change: Partial<Env> = {}, extra: Type[] = []) {
  const app = await createApp({ ...testEnv(), ...change }, extra)
  /** The last code sent to each address; nothing is really sent unless a test sets a mail server. */
  const codes = new Map<string, string>()
  /** And the subject of that mail. */
  const subjects = new Map<string, string>()
  if (!change.SMTP_HOST) app.get(Mailer).sendCode = async (to, code, write = codeMail) => { codes.set(to, code); subjects.set(to, write(code).subject) }
  await app.listen(0, '127.0.0.1')
  const { port } = app.getHttpServer().address() as AddressInfo
  const origin = `http://127.0.0.1:${port}`
  return {
    app,
    origin,
    codes,
    subjects,
    /** Sends the Origin header like a browser would; headers in init win. */
    call: (path: string, init: RequestInit = {}) => fetch(`${origin}/api${path}`, { ...init, headers: { origin, ...init.headers as Record<string, string> } }),
    close: () => app.close(),
  }
}
export type TestApp = Awaited<ReturnType<typeof startApp>>
