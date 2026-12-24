import { Controller, Delete, Get, HttpCode, Inject, Logger, Query, Req, Res, UseGuards } from '@nestjs/common'
import { Confirming, type User } from '@schinese/shared'
import type { CookieOptions, Request, Response } from 'express'
import { AppError } from '../common/app-error.js'
import { ipKey, RateLimit } from '../common/rate-limit.js'
import { ENV } from '../config/config.module.js'
import type { Env } from '../config/env.js'
import { AuthService } from './auth.service.js'
import { GoogleClient } from './google-client.js'
import { readCookie, SessionCookie } from './session-cookie.js'
import { CurrentUser, SessionGuard } from './session.guard.js'

const MINUTE = 60_000
const NAME = 'schinese_google'

/** The browser itself visits the two GET routes, so they always answer with a redirect into the app, also after a failure. */
@Controller()
export class GoogleController {
  private readonly log = new Logger('Google')
  private readonly byIp = new RateLimit(100, 15 * MINUTE)
  private readonly options: CookieOptions

  constructor(
    @Inject(ENV) env: Env, private readonly google: GoogleClient, private readonly auth: AuthService, private readonly cookie: SessionCookie,
  ) {
    this.options = { httpOnly: true, sameSite: 'lax', path: '/api/auth/google', secure: env.NODE_ENV === 'production' }
  }

  @Get('auth/google')
  async start(@Query('link') link: unknown, @Query('confirm') confirm: unknown, @Req() req: Request, @Res() res: Response) {
    // Two reasons to come here while signed in; both end on the profile page
    const purpose = link === '1' ? 'link' : Confirming.safeParse(confirm).data
    await this.orExplain(res, !!purpose, async () => {
      this.byIp.hit(ipKey(req.ip))
      const user = purpose ? await this.cookie.user(req, res) : null
      if (purpose && !user) throw new AppError(401, 'unauthorized', 'Sign in first')
      const { url, attempt } = await this.google.start()
      // Remembers who wants this, in case somebody else signs in meanwhile
      res.cookie(NAME, [attempt.state, attempt.nonce, attempt.verifier, user?.id ?? '', purpose ?? ''].join('.'), { ...this.options, maxAge: 10 * MINUTE })
      return url.href
    })
  }

  @Get('auth/google/callback')
  async callback(@Req() req: Request, @Res() res: Response) {
    const [state, nonce, verifier, userId, purpose] = (readCookie(req, NAME) ?? '').split('.')
    res.clearCookie(NAME, this.options)
    await this.orExplain(res, !!userId, async () => {
      this.byIp.hit(ipKey(req.ip))
      const query = req.originalUrl.split('?')[1] ?? ''
      const profile = await this.google.finish(query, state && nonce && verifier ? { state, nonce, verifier } : undefined)
      if (userId) {
        if ((await this.cookie.user(req, res))?.id !== userId) throw new AppError(401, 'google_expired', 'The session has changed')
        const confirming = Confirming.safeParse(purpose).data
        if (confirming) {
          this.cookie.write(res, await this.auth.confirmWithGoogle(userId, profile, this.cookie.client(req)))
          return `/profile?confirmed=${confirming}`
        }
        await this.auth.linkGoogle(userId, profile)
        return '/profile?google=linked'
      }
      this.cookie.write(res, await this.auth.loginWithGoogle(profile, this.cookie.client(req)))
      return '/login'
    })
  }

  @Delete('me/identities/google')
  @HttpCode(204)
  @UseGuards(SessionGuard)
  async unlink(@CurrentUser() user: User) {
    await this.auth.unlinkGoogle(user.id)
  }

  /** Goes to the address that run returns; a failure goes to a page that explains the code. */
  private async orExplain(res: Response, toProfile: boolean, run: () => Promise<string>) {
    let to: string
    try {
      to = await run()
    } catch (e) {
      // Only name, code and message: other fields of these errors may hold tokens
      if (!(e instanceof AppError)) this.log.error(describe(e))
      to = `${toProfile ? '/profile' : '/login'}?error=${e instanceof AppError ? e.code : 'google_failed'}`
    }
    res.redirect(to)
  }
}

function describe(e: unknown) {
  if (!(e instanceof Error)) return 'Unknown failure'
  const { code, error } = e as { code?: unknown; error?: unknown }
  return [e.name, code, error, e.message].filter((x) => typeof x === 'string').join(' ')
}
