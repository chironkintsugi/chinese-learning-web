import { existsSync } from 'node:fs'
import { parseEnv, type Env } from '../src/config/env.js'

/** Settings for the API tests. Refuses any database whose name does not end in _test, because tests delete data. */
export function testEnv(): Env {
  if (!process.env.TEST_DATABASE_URL && existsSync('.env')) process.loadEnvFile('.env')
  const url = process.env.TEST_DATABASE_URL
  if (!url) throw new Error('TEST_DATABASE_URL is missing. Run "npm run db:setup" in the project folder first.')
  if (!new URL(url).pathname.endsWith('_test')) throw new Error('The database in TEST_DATABASE_URL must have a name ending in _test.')
  return parseEnv({ NODE_ENV: 'test', PORT: '0', DATABASE_URL: url })
}
