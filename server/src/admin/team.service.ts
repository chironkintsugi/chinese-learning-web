import { Injectable } from '@nestjs/common'
import type { AddMember, Member, Role } from '@schinese/shared'
import { AppError } from '../common/app-error.js'
import type { Prisma } from '../generated/prisma/client.js'
import { PrismaService } from '../prisma/prisma.service.js'
import { AuditService, PERSON } from './audit.service.js'

const MEMBER = { ...PERSON, role: true } satisfies Prisma.UserSelect

@Injectable()
export class TeamService {
  constructor(private readonly prisma: PrismaService, private readonly audit: AuditService) {}

  /** Admins first. */
  async list() {
    return await this.prisma.user.findMany({ where: { role: { not: null } }, orderBy: [{ role: 'asc' }, { email: 'asc' }], select: MEMBER }) as Member[]
  }

  async add(actorId: string, { email, role }: AddMember) {
    return this.prisma.$transaction(async (tx) => {
      await this.lock(tx, actorId)
      const [member] = await tx.user.updateManyAndReturn({ where: { email, role: null }, data: { role }, select: MEMBER })
      if (!member) {
        if (await tx.user.count({ where: { email } })) throw new AppError(409, 'already_member', 'This person has a role already')
        throw new AppError(404, 'unknown_email', 'No account has this email')
      }
      await this.audit.write(tx, actorId, 'member.added', member.id, { role })
      return member as Member
    })
  }

  /** null takes the role away. */
  async change(actorId: string, id: string, role: Role | null) {
    await this.prisma.$transaction(async (tx) => {
      const staff = await this.lock(tx, actorId)
      const from = staff.find((m) => m.id === id)?.role
      if (!from) throw new AppError(404, 'no_member', 'This person has no role')
      if (from === role) return
      if (from === 'admin' && staff.filter((m) => m.role === 'admin').length === 1) throw new AppError(409, 'last_admin', 'Somebody has to be an admin')
      await tx.user.update({ where: { id }, data: { role } })
      await this.audit.write(tx, actorId, role ? 'member.changed' : 'member.removed', id, { from, ...(role && { role }) })
    })
  }

  /** Lets changes of the team happen one after the other, so that two admins cannot remove each other. */
  private async lock(tx: Prisma.TransactionClient, actorId: string) {
    const staff = await tx.$queryRaw<{ id: string; role: Role }[]>`SELECT id, role FROM users WHERE role IS NOT NULL ORDER BY id FOR UPDATE`
    // While waiting, the actor may have lost the role
    if (staff.find((m) => m.id === actorId)?.role !== 'admin') throw new AppError(404, 'not_found', 'Not found')
    return staff
  }
}
