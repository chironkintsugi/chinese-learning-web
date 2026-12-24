import { createApp } from './app.js'
import { loadEnv } from './config/env.js'

try {
  const env = loadEnv()
  const app = await createApp(env)
  await app.listen(env.PORT, env.HOST)
  console.log(`API on http://${env.HOST}:${env.PORT}/api`)
} catch (e) {
  console.error(e instanceof Error ? e.message : e)
  process.exit(1)
}
