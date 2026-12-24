import { StandardSchemaValidationPipe, type Type } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import type { NestExpressApplication } from '@nestjs/platform-express'
import type { NextFunction, Request, Response } from 'express'
import helmet from 'helmet'
import { AppModule } from './app.module.js'
import { AppError } from './common/app-error.js'
import { ErrorFilter } from './common/error.filter.js'
import { sameOrigin } from './common/same-origin.js'
import type { Env } from './config/env.js'

/** Builds the application without listening; main.ts and the API tests share it. extra: modules that only a test needs. */
export async function createApp(env: Env, extra: Type[] = []) {
  const app = await NestFactory.create<NestExpressApplication>(AppModule.with(env, extra), {
    logger: env.NODE_ENV === 'test' ? false : ['log', 'warn', 'error'],
    abortOnError: false,
  })
  app.setGlobalPrefix('api')
  // A reverse proxy on this computer tells the real address, which the rate limits need
  app.set('trust proxy', 'loopback')
  app.use(helmet())
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.set('Cache-Control', 'no-store')
    next()
  })
  app.use(sameOrigin)
  app.useBodyParser('json', { limit: '1mb' })
  app.useGlobalPipes(new StandardSchemaValidationPipe({
    exceptionFactory: (issues) => new AppError(400, 'invalid_input', 'Some fields are wrong', Object.fromEntries(
      issues.filter((i) => i.path?.length).map((i) => [i.path!.map((p) => (typeof p === 'object' ? p.key : p)).join('.'), i.message]),
    )),
  }))
  app.useGlobalFilters(new ErrorFilter())
  app.enableShutdownHooks()
  return app
}
