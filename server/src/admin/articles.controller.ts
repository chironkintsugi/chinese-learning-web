import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, Query } from '@nestjs/common'
import {
  ArchiveArticle, Article, ArticleQuery, ArticleVersion, PublishArticle, ReturnArticle, SaveArticle, type ApprovedArticle, type ApprovedList, type ArticlePage, type User,
} from '@schinese/shared'
import { z } from 'zod'
import { CurrentUser } from '../auth/session.guard.js'
import { ArticlesService } from './articles.service.js'
import { Staff } from './staff.guard.js'

const Id = Article.shape.id
const Version = z.coerce.number().int().min(1).max(2_147_483_647)

/** Reading passages: writing them and giving them to learners. */
@Controller('admin/articles')
@Staff('editor')
export class ArticlesController {
  constructor(private readonly articles: ArticlesService) {}

  @Get()
  async list(@CurrentUser() user: User, @Query({ schema: ArticleQuery }) query: ArticleQuery): Promise<ArticlePage> {
    return this.articles.list(user.id, query)
  }

  @Get(':id')
  async get(@Param('id', { schema: Id }) id: string): Promise<Article> {
    return this.articles.get(id)
  }

  /** Adds an article or changes it. Editors change only their own. */
  @Put(':id')
  async save(@CurrentUser() user: User, @Param('id', { schema: Id }) id: string, @Body({ schema: SaveArticle }) body: SaveArticle): Promise<Article> {
    return this.articles.save(user.id, id, body)
  }

  /** The versions that were approved, to go back to one of them. */
  @Get(':id/versions')
  async versions(@Param('id', { schema: Id }) id: string): Promise<ApprovedList> {
    return this.articles.versions(id)
  }

  @Get(':id/versions/:version')
  async version(@Param('id', { schema: Id }) id: string, @Param('version', { schema: Version }) version: number): Promise<ApprovedArticle> {
    return this.articles.version(id, version)
  }

  /** Asks the AI for a topic when the article has none. */
  @Post(':id/topic')
  @HttpCode(200)
  async topic(@CurrentUser() user: User, @Param('id', { schema: Id }) id: string, @Body({ schema: ArticleVersion }) { version }: ArticleVersion): Promise<Article> {
    return this.articles.suggestTopic(user.id, id, version)
  }

  @Post(':id/submit')
  @HttpCode(200)
  async submit(@CurrentUser() user: User, @Param('id', { schema: Id }) id: string, @Body({ schema: ArticleVersion }) { version }: ArticleVersion): Promise<Article> {
    return this.articles.submit(user.id, id, version)
  }

  /** Takes it back. */
  @Delete(':id/submit')
  async withdraw(@CurrentUser() user: User, @Param('id', { schema: Id }) id: string): Promise<Article> {
    return this.articles.withdraw(user.id, id)
  }

  @Post(':id/return')
  @HttpCode(200)
  @Staff('admin')
  async sendBack(@CurrentUser() user: User, @Param('id', { schema: Id }) id: string, @Body({ schema: ReturnArticle }) body: ReturnArticle): Promise<Article> {
    return this.articles.sendBack(user.id, id, body)
  }

  /** Approves it, for now or for a time to come. */
  @Post(':id/publish')
  @HttpCode(200)
  @Staff('admin')
  async publish(@CurrentUser() user: User, @Param('id', { schema: Id }) id: string, @Body({ schema: PublishArticle }) body: PublishArticle): Promise<Article> {
    return this.articles.publish(user.id, id, body)
  }

  /** Calls off the time that was set. */
  @Delete(':id/publish')
  @Staff('admin')
  async unschedule(@CurrentUser() user: User, @Param('id', { schema: Id }) id: string): Promise<Article> {
    return this.articles.unschedule(user.id, id)
  }

  @Post(':id/archive')
  @HttpCode(200)
  @Staff('admin')
  async archive(@CurrentUser() user: User, @Param('id', { schema: Id }) id: string, @Body({ schema: ArchiveArticle }) { archived }: ArchiveArticle): Promise<Article> {
    return this.articles.archive(user.id, id, archived)
  }

  @Delete(':id')
  @HttpCode(204)
  @Staff('admin')
  async remove(@CurrentUser() user: User, @Param('id', { schema: Id }) id: string) {
    await this.articles.remove(user.id, id)
  }
}
