import { Body, Controller, Delete, Get, HttpCode, Param, Put, Query } from '@nestjs/common'
import { Article, ArticleQuery, SaveArticle, type ArticlePage, type User } from '@schinese/shared'
import { CurrentUser } from '../auth/session.guard.js'
import { ArticlesService } from './articles.service.js'
import { Staff } from './staff.guard.js'

const Id = Article.shape.id

/** Reading passages while they are written. */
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

  @Delete(':id')
  @HttpCode(204)
  @Staff('admin')
  async remove(@CurrentUser() user: User, @Param('id', { schema: Id }) id: string) {
    await this.articles.remove(user.id, id)
  }
}
