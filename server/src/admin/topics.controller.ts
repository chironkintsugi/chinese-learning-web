import { Body, Controller, Delete, Get, Param, Patch, Put } from '@nestjs/common'
import { ChangeTopic, ChangeWords, Classifier, OrderTopics, TopicSlug, type TopicChanges, type User } from '@schinese/shared'
import { CurrentUser } from '../auth/session.guard.js'
import { Staff } from './staff.guard.js'
import { TopicsService } from './topics.service.js'

/** Topics, their words and the numbers of classify(). Every change answers with everything that is changed now. */
@Controller('admin')
@Staff('editor')
export class TopicsController {
  constructor(private readonly topics: TopicsService) {}

  @Get('topics')
  async list(): Promise<TopicChanges> {
    return this.topics.changes()
  }

  @Put('topics/order')
  @Staff('admin')
  async order(@CurrentUser() user: User, @Body({ schema: OrderTopics }) { order }: OrderTopics): Promise<TopicChanges> {
    return this.topics.order(user.id, order)
  }

  @Patch('topics/:slug')
  @Staff('admin')
  async change(@CurrentUser() user: User, @Param('slug', { schema: TopicSlug }) slug: TopicSlug, @Body({ schema: ChangeTopic }) body: ChangeTopic): Promise<TopicChanges> {
    return this.topics.change(user.id, slug, body)
  }

  @Put('topics/:slug/words')
  @Staff('admin')
  async words(@CurrentUser() user: User, @Param('slug', { schema: TopicSlug }) slug: TopicSlug, @Body({ schema: ChangeWords }) { words }: ChangeWords): Promise<TopicChanges> {
    return this.topics.changeWords(user.id, slug, words)
  }

  /** Back to how the app ships it. Its place in the list stays: that has an order of its own. */
  @Delete('topics/:slug')
  @Staff('admin')
  async restore(@CurrentUser() user: User, @Param('slug', { schema: TopicSlug }) slug: TopicSlug): Promise<TopicChanges> {
    return this.topics.restore(user.id, slug)
  }

  @Put('classifier')
  @Staff('admin')
  async classifier(@CurrentUser() user: User, @Body({ schema: Classifier }) numbers: Classifier): Promise<TopicChanges> {
    return this.topics.changeClassifier(user.id, numbers)
  }
}
