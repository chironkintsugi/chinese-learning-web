// Creates the databases for development and for the API tests, a user for them, and server/.env.
// Usage: npm run db:setup    Asks for the password of the PostgreSQL administrator and does not store it.
// Settings: PGHOST, PGPORT, PGUSER, PGPASSWORD; ENV_FILE to write somewhere else.
import { randomBytes } from 'node:crypto'
import { existsSync, writeFileSync } from 'node:fs'
import { createInterface } from 'node:readline'
import { fileURLToPath } from 'node:url'
import pg from 'pg'

const envFile = process.env.ENV_FILE ?? fileURLToPath(new URL('../.env', import.meta.url))
const host = process.env.PGHOST ?? '127.0.0.1'
const port = Number(process.env.PGPORT ?? 5432)
const user = process.env.PGUSER ?? 'postgres'
const NAME = 'schinese'

const stop = (message) => {
  console.error(message)
  process.exit(1)
}

/** Reads a line without showing what is typed. */
const askHidden = (question) => new Promise((done) => {
  if (!process.stdin.isTTY) stop('Run this in a terminal, so that it can ask for the password.')
  const rl = createInterface({ input: process.stdin, output: process.stdout })
  rl.question(question, (answer) => {
    rl.close()
    console.log()
    done(answer)
  })
  rl._writeToOutput = () => {}
})

if (existsSync(envFile)) stop(`${envFile} already exists, so nothing was changed. Delete it first to start over.`)

const password = process.env.PGPASSWORD ?? await askHidden(`Password of the PostgreSQL user "${user}" on ${host}:${port}: `)
const client = new pg.Client({ host, port, user, password, database: 'postgres' })
try {
  await client.connect()
} catch (e) {
  stop(e.code === '28P01' ? 'Wrong password.' : `Cannot connect to PostgreSQL on ${host}:${port}: ${e.message || e.code}`)
}

try {
  const own = randomBytes(24).toString('hex')
  const has = async (sql) => (await client.query(sql, [NAME])).rowCount > 0
  // CREATEDB: "prisma migrate dev" compares migrations in a temporary database
  const verb = await has('SELECT 1 FROM pg_roles WHERE rolname = $1') ? 'ALTER' : 'CREATE'
  await client.query(`${verb} ROLE ${NAME} LOGIN CREATEDB PASSWORD '${own}'`)
  for (const db of [NAME, `${NAME}_test`]) {
    const found = await client.query('SELECT 1 FROM pg_database WHERE datname = $1', [db])
    if (!found.rowCount) await client.query(`CREATE DATABASE ${db} OWNER ${NAME}`)
  }
  const url = (db) => `postgresql://${NAME}:${own}@${host}:${port}/${db}`
  writeFileSync(envFile, `DATABASE_URL=${url(NAME)}\nTEST_DATABASE_URL=${url(`${NAME}_test`)}\n`, { flag: 'wx' })
  console.log(`Databases ${NAME} and ${NAME}_test are ready, and ${envFile} was written. Next: npm run db:migrate`)
} catch (e) {
  stop(`Setup failed: ${e.message}`)
} finally {
  await client.end()
}
