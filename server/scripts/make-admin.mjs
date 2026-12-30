// Makes an existing account an admin. The only way to the first one; that person adds the others in the admin area.
// Usage: npm run make-admin -- <email>
// Works on DATABASE_URL, which comes from server/.env unless it is set already.
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import pg from 'pg'

const stop = (message) => {
  console.error(message)
  process.exit(1)
}

// Accounts keep the email in lower case, see Email in shared/src/auth.ts
const email = process.argv[2]?.trim().toLowerCase()
if (!email) stop('Usage: npm run make-admin -- <email>')

const envFile = fileURLToPath(new URL('../.env', import.meta.url))
if (existsSync(envFile)) process.loadEnvFile(envFile)
if (!process.env.DATABASE_URL) stop('DATABASE_URL is missing. Run npm run db:setup first.')

const client = new pg.Client({ connectionString: process.env.DATABASE_URL, connectionTimeoutMillis: 5000 })
try {
  await client.connect()
  // One statement, so that there is no admin without an entry in the log. Prisma writes and reads every time as if the
  // time zone of the database were UTC; with a plain now() the entry would show another hour than the rest
  const { rowCount } = await client.query(`
    WITH made AS (UPDATE users SET role = 'admin' WHERE email = $1 AND role IS DISTINCT FROM 'admin' RETURNING id)
    INSERT INTO audit_log (action, subject_id, at) SELECT 'admin.made', id, now() AT TIME ZONE 'UTC' FROM made`, [email])
  if (rowCount) console.log(`${email} is an admin now.`)
  else if ((await client.query('SELECT 1 FROM users WHERE email = $1', [email])).rowCount) console.log(`${email} was an admin already.`)
  else throw new Error('No account has this email. Create it in the web app first.')
} catch (e) {
  // Unknown table or column
  stop(['42P01', '42703'].includes(e.code) ? 'The database is out of date. Run npm run db:migrate first.' : `Nothing was changed: ${e.message || e.code}`)
} finally {
  await client.end()
}
