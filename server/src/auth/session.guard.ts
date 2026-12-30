import { createParamDecorator, Injectable, type CanActivate, type ExecutionContext } from '@nestjs/common'
import type { User } from '@schinese/shared'
import type { Request, Response } from 'express'
import { AppError } from '../common/app-error.js'
import { SessionCookie } from './session-cookie.js'

/** A request that SessionGuard has let through. */
export type SignedIn = Request & { user: User }

/** Lets only signed-in requests through: @UseGuards(SessionGuard) */
@Injectable()
export class SessionGuard implements CanActivate {
  constructor(private readonly cookie: SessionCookie) {}

  async canActivate(context: ExecutionContext) {
    const http = context.switchToHttp()
    const req = http.getRequest<SignedIn>()
    const user = await this.cookie.user(req, http.getResponse<Response>())
    if (!user) throw new AppError(401, 'unauthorized', 'Sign in first')
    req.user = user
    return true
  }
}

/** The user of the session, in a route behind SessionGuard. */
export const CurrentUser = createParamDecorator((_: unknown, context: ExecutionContext) => context.switchToHttp().getRequest<SignedIn>().user)
