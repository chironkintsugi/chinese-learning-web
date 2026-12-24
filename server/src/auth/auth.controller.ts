import { Body, Controller, Get, HttpCode, Post, Req, Res } from '@nestjs/common'
import { Login, Register, type Session } from '@schinese/shared'
import type { Request, Response } from 'express'
import { ipKey, RateLimit } from '../common/rate-limit.js'
import { AuthService } from './auth.service.js'
import { SessionCookie } from './session-cookie.js'

const MINUTE = 60_000

@Controller()
export class AuthController {
  private readonly registerByIp = new RateLimit(20, 60 * MINUTE)
  private readonly loginByIp = new RateLimit(50, 15 * MINUTE)
  private readonly loginByEmail = new RateLimit(10, 15 * MINUTE)

  constructor(private readonly auth: AuthService, private readonly cookie: SessionCookie) {}

  @Post('auth/register')
  async register(@Body({ schema: Register }) body: Register, @Req() req: Request, @Res({ passthrough: true }) res: Response): Promise<Session> {
    this.registerByIp.hit(ipKey(req.ip))
    const { user, token } = await this.auth.register(body, this.client(req))
    this.cookie.write(res, token)
    return { user }
  }

  @Post('auth/login')
  @HttpCode(200)
  async login(@Body({ schema: Login }) body: Login, @Req() req: Request, @Res({ passthrough: true }) res: Response): Promise<Session> {
    this.loginByIp.hit(ipKey(req.ip))
    this.loginByEmail.hit(body.email)
    const { user, token } = await this.auth.login(body, this.client(req))
    this.loginByEmail.clear(body.email)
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
    return { user: await this.cookie.user(req, res) }
  }

  private client(req: Request) {
    return { token: this.cookie.read(req), userAgent: req.headers['user-agent'] ?? '' }
  }
}
