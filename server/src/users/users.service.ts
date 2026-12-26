import { Injectable } from '@nestjs/common'
import type { ChangePassword, DeleteAccount, Profile, ProfileChange, User } from '@schinese/shared'
import { AuthService } from '../auth/auth.service.js'
import { hashPassword } from '../auth/password.js'
import { PROFILE, toProfile } from '../auth/profile.js'
import { AppError } from '../common/app-error.js'
import { PrismaService } from '../prisma/prisma.service.js'

/** Somebody else changed the password between checking it and using the result. */
const outdated = () => new AppError(400, 'wrong_password', 'The password has just changed')

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService, private readonly auth: AuthService) {}

  async changeProfile(id: string, change: ProfileChange): Promise<Profile> {
    return this.prisma.$transaction(async (tx) => {
      // A new rev, so that the next sync of every device brings the change
      const [user] = await tx.user.updateManyAndReturn({ where: { id }, data: { rev: { increment: 1 } }, select: { rev: true } })
      if (!user) throw new AppError(401, 'unauthorized', 'Sign in first')
      return toProfile(await tx.user.update({ where: { id }, data: { ...change, profileUpdatedAt: new Date(), ownRev: user.rev }, select: PROFILE }))
    })
  }

  /** Also sets the first password of an account that has none. Ends every session except the one that asks. */
  async changePassword(id: string, token: string | undefined, { current, password }: ChangePassword) {
    const old = await this.auth.prove(id, token, current)
    const passwordHash = await hashPassword(password)
    await this.prisma.$transaction(async (tx) => {
      const { count } = await tx.user.updateMany({ where: { id, passwordHash: old }, data: { passwordHash } })
      if (!count) throw outdated()
      await this.auth.endResets(tx, id)
      await this.auth.endSessions(tx, id, token)
    })
  }

  async logoutAll(id: string) {
    await this.auth.endSessions(this.prisma, id)
  }

  /** The database removes everything with this user_id by itself; registrations know only the email. */
  async remove({ id, email }: User, token: string | undefined, { password }: DeleteAccount) {
    const passwordHash = await this.auth.prove(id, token, password)
    await this.prisma.$transaction(async (tx) => {
      const { count } = await tx.user.deleteMany({ where: { id, passwordHash } })
      if (!count) throw outdated()
      await tx.registration.deleteMany({ where: { email } })
    })
  }
}
