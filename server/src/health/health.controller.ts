import { Controller, Get } from '@nestjs/common'
import type { Health } from '@schinese/shared'
import { HealthService } from './health.service.js'

@Controller('health')
export class HealthController {
  constructor(private readonly health: HealthService) {}

  @Get()
  async get(): Promise<Health> {
    await this.health.check()
    return { ok: true }
  }
}
