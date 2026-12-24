import { existsSync } from 'node:fs'
import { defineConfig } from 'prisma/config'

// Variables that are already set win over the file
if (existsSync('.env')) process.loadEnvFile('.env')

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  // Empty while installing: generating the client needs no database
  datasource: { url: process.env.DATABASE_URL ?? '' },
})
