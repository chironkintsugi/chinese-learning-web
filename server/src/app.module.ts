import { Module, type DynamicModule, type Type } from '@nestjs/common'
import { AuthModule } from './auth/auth.module.js'
import { ConfigModule } from './config/config.module.js'
import type { Env } from './config/env.js'
import { HealthModule } from './health/health.module.js'
import { PrismaModule } from './prisma/prisma.module.js'

@Module({})
export class AppModule {
  static with(env: Env, extra: Type[] = []): DynamicModule {
    return { module: AppModule, imports: [ConfigModule.with(env), PrismaModule, HealthModule, AuthModule, ...extra] }
  }
}
