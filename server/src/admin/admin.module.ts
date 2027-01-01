import { Module } from '@nestjs/common'
import { AuthModule } from '../auth/auth.module.js'
import { AdminController } from './admin.controller.js'
import { ArticlesController } from './articles.controller.js'
import { ArticlesService } from './articles.service.js'
import { AuditService } from './audit.service.js'
import { ImportsController } from './imports.controller.js'
import { ImportsService } from './imports.service.js'
import { LessonsController } from './lessons.controller.js'
import { LessonsService } from './lessons.service.js'
import { PageFetcher } from './page-fetcher.js'
import { TeamController } from './team.controller.js'
import { TeamService } from './team.service.js'
import { TopicsController } from './topics.controller.js'
import { TopicsService } from './topics.service.js'

/** Everything under /api/admin, see docs/specs/admin.md. */
@Module({ imports: [AuthModule], controllers: [AdminController, ArticlesController, ImportsController, LessonsController, TeamController, TopicsController], providers: [ArticlesService, AuditService, ImportsService, LessonsService, PageFetcher, TeamService, TopicsService] })
export class AdminModule {}
