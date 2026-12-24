import { Body, Controller, Delete, HttpCode, Patch, Post, Req, Res, UseGuards } from '@nestjs/common'
import { ChangePassword, DeleteAccount, ProfileChange, type Profile, type User } from '@schinese/shared'
import type { Request, Response } from 'express'
import { SessionCookie } from '../auth/session-cookie.js'
import { CurrentUser, SessionGuard } from '../auth/session.guard.js'
import { RateLimit } from '../common/rate-limit.js'
import { UsersService } from './users.service.js'

const MINUTE = 60_000

/** The signed-in person's own account. */
@Controller('me')
@UseGuards(SessionGuard)
export class UsersController {
  /** Shared by the two routes that take the current password, or somebody could guess twice as often. */
  private readonly passwordByUser = new RateLimit(10, 15 * MINUTE)

  constructor(private readonly users: UsersService, private readonly cookie: SessionCookie) {}

  @Patch()
  async change(@CurrentUser() user: User, @Body({ schema: ProfileChange }) body: ProfileChange): Promise<Profile> {
    return this.users.changeProfile(user.id, body)
  }

  @Post('password')
  @HttpCode(204)
  async password(@CurrentUser() user: User, @Body({ schema: ChangePassword }) body: ChangePassword, @Req() req: Request) {
    this.passwordByUser.hit(user.id)
    await this.users.changePassword(user.id, this.cookie.read(req), body)
    this.passwordByUser.clear(user.id)
  }

  @Post('logout-all')
  @HttpCode(204)
  async logoutAll(@CurrentUser() user: User, @Res({ passthrough: true }) res: Response) {
    await this.users.logoutAll(user.id)
    this.cookie.clear(res)
  }

  @Delete()
  @HttpCode(204)
  async remove(@CurrentUser() user: User, @Body({ schema: DeleteAccount }) body: DeleteAccount, @Req() req: Request, @Res({ passthrough: true }) res: Response) {
    this.passwordByUser.hit(user.id)
    await this.users.remove(user, this.cookie.read(req), body)
    this.cookie.clear(res)
  }
}
