import { applyDecorators, Injectable, UseGuards, type CanActivate, type ExecutionContext } from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import type { Role } from '@schinese/shared'
import { AuthService } from '../auth/auth.service.js'
import { SessionCookie } from '../auth/session-cookie.js'
import { SessionGuard, type SignedIn } from '../auth/session.guard.js'
import { AppError } from '../common/app-error.js'

const Needed = Reflector.createDecorator<Role>()

@Injectable()
export class StaffGuard implements CanActivate {
  constructor(private readonly reflector: Reflector, private readonly auth: AuthService) {}

  async canActivate(context: ExecutionContext) {
    const needed = this.reflector.getAllAndOverride(Needed, [context.getHandler(), context.getClass()])
    const role = await this.auth.role(context.switchToHttp().getRequest<SignedIn>().user.id)
    // To everybody else the admin area does not exist
    if (role !== 'admin' && role !== needed) throw new AppError(404, 'not_found', 'Not found')
    return true
  }
}

/** The role that a controller or a route needs. Every controller under /api/admin has it, which server/test/admin.test.ts checks. */
export const Staff = (role: Role) => applyDecorators(Needed(role), UseGuards(SessionGuard, StaffGuard))

/** For what must not happen in a browser that somebody left open: AdminController.confirm() has to come first. Goes behind Staff. */
@Injectable()
export class ConfirmedGuard implements CanActivate {
  constructor(private readonly auth: AuthService, private readonly cookie: SessionCookie) {}

  async canActivate(context: ExecutionContext) {
    const req = context.switchToHttp().getRequest<SignedIn>()
    await this.auth.requireConfirmed(req.user.id, this.cookie.read(req)!)
    return true
  }
}
