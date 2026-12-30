import { Module, type DynamicModule, type Type } from '@nestjs/common'
import { AdminModule } from './admin/admin.module.js'
import { AuthModule } from './auth/auth.module.js'
import { ConfigModule } from './config/config.module.js'
import type { Env } from './config/env.js'
import { HealthModule } from './health/health.module.js'
import { LibraryModule } from './library/library.module.js'
import { PrismaModule } from './prisma/prisma.module.js'
import { SyncModule } from './sync/sync.module.js'
import { UsersModule } from './users/users.module.js'

@Module({})
export class AppModule {
  static with(env: Env, extra: Type[] = []): DynamicModule {
    return { module: AppModule, imports: [ConfigModule.with(env), PrismaModule, HealthModule, AuthModule, UsersModule, SyncModule, LibraryModule, AdminModule, ...extra] }
  }
}
