import { existsSync } from 'node:fs'
import { z } from 'zod'

const Env = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  /** Reachable from this computer only; a container or a server without a proxy needs 0.0.0.0. */
  HOST: z.string().min(1).default('127.0.0.1'),
  PORT: z.coerce.number().int().min(0).max(65535).default(3000),
  DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/ }),
})
export type Env = z.infer<typeof Env>

/** Checks the environment and names every wrong variable, never its value: it may hold a password. */
export function parseEnv(vars: Record<string, string | undefined>): Env {
  const result = Env.safeParse(vars)
  if (result.success) return result.data
  const problems = result.error.issues.map((i) => {
    const name = String(i.path[0])
    return `  ${name}: ${vars[name] === undefined ? 'missing' : 'invalid'}`
  })
  throw new Error(`Wrong configuration, see server/.env.example:\n${problems.join('\n')}`)
}

/** Reads server/.env if there is one; variables that are already set win. */
export function loadEnv(): Env {
  if (existsSync('.env')) process.loadEnvFile('.env')
  return parseEnv(process.env)
}
