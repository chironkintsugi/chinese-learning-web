import { Body, Controller, Get, HttpCode, Post, Query, Req } from '@nestjs/common'
import { Confirm, LogQuery, type LogPage, type User } from '@schinese/shared'
import type { Request } from 'express'
import { AuthService } from '../auth/auth.service.js'
import { SessionCookie } from '../auth/session-cookie.js'
import { CurrentUser } from '../auth/session.guard.js'
import { AuditService } from './audit.service.js'
import { Staff } from './staff.guard.js'

@Controller('admin')
@Staff('admin')
export class AdminController {
  constructor(private readonly auth: AuthService, private readonly cookie: SessionCookie, private readonly audit: AuditService) {}

  /** Opens the routes behind ConfirmedGuard for a while. */
  @Post('confirm')
  @HttpCode(204)
  async confirm(@CurrentUser() user: User, @Body({ schema: Confirm }) { password }: Confirm, @Req() req: Request) {
    await this.auth.confirmSession(user.id, this.cookie.read(req)!, password)
  }

  @Get('log')
  async log(@Query({ schema: LogQuery }) query: LogQuery): Promise<LogPage> {
    return this.audit.list(query)
  }
}
