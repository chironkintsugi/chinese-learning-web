import { execSync } from 'node:child_process'
import { testEnv } from './database.js'

/** Runs once before all API tests: brings the test database up to date. */
export default function setup() {
  execSync('npx prisma migrate deploy', { env: { ...process.env, DATABASE_URL: testEnv().DATABASE_URL }, stdio: 'pipe' })
}
