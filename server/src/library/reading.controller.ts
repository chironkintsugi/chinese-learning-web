import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common'
import { Reading, ReadingQuery, type ReadingPage, type ReadingTopics, type User } from '@schinese/shared'
import { CurrentUser, SessionGuard } from '../auth/session.guard.js'
import { ReadingService } from './reading.service.js'

@Controller('articles')
@UseGuards(SessionGuard)
export class ReadingController {
  constructor(private readonly reading: ReadingService) {}

  @Get()
  async list(@CurrentUser() user: User, @Query({ schema: ReadingQuery }) query: ReadingQuery): Promise<ReadingPage> {
    return this.reading.list(user.id, query)
  }

  @Get('topics')
  async topics(): Promise<ReadingTopics> {
    return this.reading.topics()
  }

  @Get(':id')
  async get(@Param('id', { schema: Reading.shape.id }) id: string): Promise<Reading> {
    return this.reading.get(id)
  }
}
