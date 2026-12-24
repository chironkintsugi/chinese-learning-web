import { NestFactory } from '@nestjs/core'
import type { NestExpressApplication } from '@nestjs/platform-express'
import helmet from 'helmet'
import { AppModule } from './app.module.js'
import { ErrorFilter } from './common/error.filter.js'
import type { Env } from './config/env.js'

/** Builds the application without listening; main.ts and the API tests share it. */
export async function createApp(env: Env) {
  const app = await NestFactory.create<NestExpressApplication>(AppModule.with(env), {
    logger: env.NODE_ENV === 'test' ? false : ['log', 'warn', 'error'],
    abortOnError: false,
  })
  app.setGlobalPrefix('api')
  app.use(helmet())
  app.useBodyParser('json', { limit: '1mb' })
  app.useGlobalFilters(new ErrorFilter())
  app.enableShutdownHooks()
  return app
}
