import { Body, Controller, Get, HttpCode, Post, Put } from '@nestjs/common'
import { AiSettings, TranslateSentences, type AiStatus, type DraftTranslations, type User } from '@schinese/shared'
import { CurrentUser } from '../auth/session.guard.js'
import { AiService } from './ai.service.js'
import { Staff } from './staff.guard.js'

/** The budget of the AI, and drafts of translations. Topics are asked for in ArticlesController. */
@Controller('admin/ai')
@Staff('editor')
export class AiController {
  constructor(private readonly ai: AiService) {}

  @Get()
  async status(): Promise<AiStatus> {
    return this.ai.status()
  }

  @Put()
  @Staff('admin')
  async change(@CurrentUser() user: User, @Body({ schema: AiSettings }) body: AiSettings): Promise<AiStatus> {
    return this.ai.change(user.id, body)
  }

  /** Changes nothing but the budget: the browser puts the drafts into the article, where somebody looks at them. */
  @Post('translate')
  @HttpCode(200)
  async translate(@CurrentUser() user: User, @Body({ schema: TranslateSentences }) body: TranslateSentences): Promise<DraftTranslations> {
    return this.ai.translate(user.id, body)
  }
}
