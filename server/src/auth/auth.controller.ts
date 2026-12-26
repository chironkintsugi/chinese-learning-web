import { Body, Controller, Get, HttpCode, Post, Req, Res } from '@nestjs/common'
import { AskReset, CheckReset, ConfirmEmail, ConfirmReset, Login, Register, ResendCode, type PasswordReset, type Registration, type Session } from '@schinese/shared'
import type { Request, Response } from 'express'
import { ipKey, RateLimit } from '../common/rate-limit.js'
import { AuthService } from './auth.service.js'
import { GoogleClient } from './google-client.js'
import { SessionCookie } from './session-cookie.js'

const MINUTE = 60_000

@Controller()
export class AuthController {
  private readonly registerByIp = new RateLimit(20, 60 * MINUTE)
  /** Every request sends a mail and allows five guesses, so this protects the mailbox and the code. */
  private readonly registerByEmail = new RateLimit(10, 24 * 60 * MINUTE)
  private readonly confirmByIp = new RateLimit(50, 15 * MINUTE)
  private readonly loginByIp = new RateLimit(50, 15 * MINUTE)
  private readonly loginByEmail = new RateLimit(10, 15 * MINUTE)
  private readonly resetByIp = new RateLimit(20, 60 * MINUTE)
  /** Every code allows five guesses, so this keeps guessing hopeless. */
  private readonly resetByUser = new RateLimit(5, 24 * 60 * MINUTE)
  private readonly confirmResetByIp = new RateLimit(50, 15 * MINUTE)

  constructor(private readonly auth: AuthService, private readonly cookie: SessionCookie, private readonly google: GoogleClient) {}

  @Post('auth/register')
  async register(@Body({ schema: Register }) body: Register, @Req() req: Request): Promise<Registration> {
    this.registerByIp.hit(ipKey(req.ip))
    this.registerByEmail.hit(body.email)
    return this.auth.register(body)
  }

  @Post('auth/register/resend')
  @HttpCode(204)
  async resend(@Body({ schema: ResendCode }) { id }: ResendCode, @Req() req: Request) {
    this.registerByIp.hit(ipKey(req.ip))
    this.registerByEmail.hit(await this.auth.waitingEmail(id))
    await this.auth.resend(id)
  }

  @Post('auth/register/confirm')
  async confirm(@Body({ schema: ConfirmEmail }) body: ConfirmEmail, @Req() req: Request, @Res({ passthrough: true }) res: Response): Promise<Session> {
    this.confirmByIp.hit(ipKey(req.ip))
    const { user, token } = await this.auth.confirm(body, this.cookie.client(req))
    this.registerByEmail.clear(user.email)
    this.cookie.write(res, token)
    return { user }
  }

  @Post('auth/login')
  @HttpCode(200)
  async login(@Body({ schema: Login }) body: Login, @Req() req: Request, @Res({ passthrough: true }) res: Response): Promise<Session> {
    this.loginByIp.hit(ipKey(req.ip))
    this.loginByEmail.hit(body.email)
    const { user, token } = await this.auth.login(body, this.cookie.client(req))
    this.loginByEmail.clear(body.email)
    this.cookie.write(res, token)
    return { user }
  }

  @Post('auth/password/reset')
  async askReset(@Body({ schema: AskReset }) { email }: AskReset, @Req() req: Request): Promise<PasswordReset> {
    this.resetByIp.hit(ipKey(req.ip))
    const user = await this.auth.findAccount(email)
    this.resetByUser.hit(user.id)
    return this.auth.askReset(user)
  }

  @Post('auth/password/reset/check')
  @HttpCode(204)
  async checkReset(@Body({ schema: CheckReset }) body: CheckReset, @Req() req: Request) {
    this.confirmResetByIp.hit(ipKey(req.ip))
    await this.auth.checkReset(body)
  }

  @Post('auth/password/reset/confirm')
  @HttpCode(200)
  async confirmReset(@Body({ schema: ConfirmReset }) body: ConfirmReset, @Req() req: Request, @Res({ passthrough: true }) res: Response): Promise<Session> {
    this.confirmResetByIp.hit(ipKey(req.ip))
    const { user, token } = await this.auth.confirmReset(body, this.cookie.client(req))
    this.resetByUser.clear(user.id)
    this.loginByEmail.clear(user.email)
    this.cookie.write(res, token)
    return { user }
  }

  @Post('auth/logout')
  @HttpCode(204)
  async logout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const token = this.cookie.read(req)
    if (token) await this.auth.logout(token)
    this.cookie.clear(res)
  }

  @Get('session')
  async session(@Req() req: Request, @Res({ passthrough: true }) res: Response): Promise<Session> {
    const user = await this.cookie.user(req, res)
    return {
      user,
      providers: this.google.enabled ? ['google'] : [],
      ...(user && await this.auth.describe(user.id)),
    }
  }
}
