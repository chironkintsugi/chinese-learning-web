import { Module, type DynamicModule } from '@nestjs/common'
import { ConfigModule } from './config/config.module.js'
import type { Env } from './config/env.js'
import { HealthModule } from './health/health.module.js'
import { PrismaModule } from './prisma/prisma.module.js'

@Module({})
export class AppModule {
  static with(env: Env): DynamicModule {
    return { module: AppModule, imports: [ConfigModule.with(env), PrismaModule, HealthModule] }
  }
}
