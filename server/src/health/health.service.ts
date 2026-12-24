import { Injectable, Logger } from '@nestjs/common'
import { AppError } from '../common/app-error.js'
import { PrismaService } from '../prisma/prisma.service.js'

@Injectable()
export class HealthService {
  private readonly log = new Logger(HealthService.name)

  constructor(private readonly prisma: PrismaService) {}

  async check() {
    try {
      await this.prisma.$queryRaw`SELECT 1`
    } catch (e) {
      const { name, code, message } = e as Error & { code?: string }
      this.log.error(`Database unavailable: ${[name, code, message.trim()].filter(Boolean).join(' ')}`)
      throw new AppError(503, 'database_unavailable', 'The database does not answer')
    }
  }
}
