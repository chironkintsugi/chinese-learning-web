import { Body, Controller, HttpCode, Post, UseGuards } from '@nestjs/common'
import { SyncRequest, type SyncResponse, type User } from '@schinese/shared'
import { CurrentUser, SessionGuard } from '../auth/session.guard.js'
import { RateLimit } from '../common/rate-limit.js'
import { SyncService } from './sync.service.js'

@Controller('sync')
@UseGuards(SessionGuard)
export class SyncController {
  /** Far more than several devices in use need, including a first import in parts. */
  private readonly byUser = new RateLimit(120, 60_000)

  constructor(private readonly service: SyncService) {}

  @Post()
  @HttpCode(200)
  async sync(@CurrentUser() user: User, @Body({ schema: SyncRequest }) body: SyncRequest): Promise<SyncResponse> {
    this.byUser.hit(user.id)
    return this.service.sync(user.id, body)
  }
}
