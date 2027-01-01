import { existsSync } from 'node:fs'
import { z } from 'zod'

const Env = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  /** Reachable from this computer only; a container or a server without a proxy needs 0.0.0.0. */
  HOST: z.string().min(1).default('127.0.0.1'),
  PORT: z.coerce.number().int().min(0).max(65535).default(3000),
  DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/ }),
  /** Sign in with Google: all three or none. */
  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),
  /** Address of the web app as the browser shows it. */
  PUBLIC_URL: z.url({ protocol: /^https?$/ }).optional(),
  /** Mail server for confirmation codes: host, user and password together. Without it the codes appear in the server window. */
  SMTP_HOST: z.string().optional(),
  SMTP_USER: z.string().optional(),
  SMTP_PASSWORD: z.string().optional(),
  /** 465 when not set. */
  SMTP_PORT: z.coerce.number().int().min(1).max(65535).optional(),
  /** Sender, such as "SCHINESE <hello@example.com>"; SMTP_USER when not set. */
  MAIL_FROM: z.string().optional(),
  /** Key for the Claude API. Without it everything about AI is hidden, and the rest works. */
  ANTHROPIC_API_KEY: z.string().optional(),
}).superRefine((env, ctx) => {
  const together = (names: (keyof typeof env)[], required = false) => {
    if (!required && names.every((n) => !env[n])) return
    for (const n of names) if (!env[n]) ctx.addIssue({ code: 'custom', path: [n], message: 'missing' })
  }
  together(['GOOGLE_CLIENT_ID', 'GOOGLE_CLIENT_SECRET', 'PUBLIC_URL'])
  together(['SMTP_HOST', 'SMTP_USER', 'SMTP_PASSWORD'], env.NODE_ENV === 'production')
})
export type Env = z.infer<typeof Env>

/** Checks the environment and names every wrong variable, never its value: it may hold a password. */
export function parseEnv(vars: Record<string, string | undefined>): Env {
  // An empty line such as "PUBLIC_URL=" counts as not set
  const result = Env.safeParse(Object.fromEntries(Object.entries(vars).filter(([, value]) => value !== '')))
  if (result.success) return result.data
  const problems = result.error.issues.map((i) => {
    const name = String(i.path[0])
    return `  ${name}: ${!vars[name] ? 'missing' : 'invalid'}`
  })
  throw new Error(`Wrong configuration, see server/.env.example:\n${problems.join('\n')}`)
}

/** Reads server/.env if there is one; variables that are already set win. */
export function loadEnv(): Env {
  if (existsSync('.env')) process.loadEnvFile('.env')
  return parseEnv(process.env)
}
