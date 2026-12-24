import { Inject, Injectable } from '@nestjs/common'
import type { User } from '@schinese/shared'
import type { CookieOptions, Request, Response } from 'express'
import { ENV } from '../config/config.module.js'
import type { Env } from '../config/env.js'
import { AuthService, SESSION_LIFETIME, type Client } from './auth.service.js'

const NAME = 'schinese_session'

export function readCookie(req: Request, wanted: string) {
  for (const part of (req.headers.cookie ?? '').split(';')) {
    const [name, value] = part.trim().split('=', 2)
    if (name === wanted && value) return value
  }
}

/** The only place that knows how the session travels between browser and server. */
@Injectable()
export class SessionCookie {
  private readonly options: CookieOptions

  constructor(@Inject(ENV) env: Env, private readonly auth: AuthService) {
    this.options = { httpOnly: true, sameSite: 'lax', path: '/', secure: env.NODE_ENV === 'production' }
  }

  read(req: Request) {
    return readCookie(req, NAME)
  }

  client(req: Request): Client {
    return { token: this.read(req), userAgent: req.headers['user-agent'] ?? '' }
  }

  write(res: Response, token: string) {
    res.cookie(NAME, token, { ...this.options, maxAge: SESSION_LIFETIME })
  }

  clear(res: Response) {
    res.clearCookie(NAME, this.options)
  }

  async user(req: Request, res: Response): Promise<User | null> {
    const token = this.read(req)
    const session = token ? await this.auth.findSession(token) : null
    if (token && session?.extended) this.write(res, token)
    return session?.user ?? null
  }
}
