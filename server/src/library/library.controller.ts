import { Controller, Get, Param, Query, Res, UseGuards } from '@nestjs/common'
import { SentencesQuery, StaffLesson, type LessonSentences, type Library } from '@schinese/shared'
import type { Response } from 'express'
import { SessionGuard } from '../auth/session.guard.js'
import { LibraryService } from './library.service.js'

@Controller('lessons')
@UseGuards(SessionGuard)
export class LibraryController {
  constructor(private readonly library: LibraryService) {}

  @Get()
  async list(): Promise<Library> {
    return this.library.list()
  }

  @Get(':id')
  async sentences(
    @Param('id', { schema: StaffLesson.shape.id }) id: string, @Query({ schema: SentencesQuery }) { v }: SentencesQuery, @Res({ passthrough: true }) res: Response,
  ): Promise<LessonSentences> {
    const found = await this.library.sentences(id)
    // Lets lessons that were opened before work without a connection
    if (found.version === v) res.set('Cache-Control', 'private, max-age=31536000, immutable')
    return found
  }
}
