import { Module } from '@nestjs/common'
import { AuthModule } from '../auth/auth.module.js'
import { AdminController } from './admin.controller.js'
import { AuditService } from './audit.service.js'
import { TeamController } from './team.controller.js'
import { TeamService } from './team.service.js'
import { TopicsController } from './topics.controller.js'
import { TopicsService } from './topics.service.js'

/** Everything under /api/admin, see docs/specs/admin.md. */
@Module({ imports: [AuthModule], controllers: [AdminController, TeamController, TopicsController], providers: [AuditService, TeamService, TopicsService] })
export class AdminModule {}
