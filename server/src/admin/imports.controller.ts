import { Body, Controller, Delete, Get, HttpCode, Param, Post, Query } from '@nestjs/common'
import { CompareTexts, ImportItem, ImportQuery, PageLink, type FetchedPage, type ImportPage, type SameTexts, type UndoneImport, type User } from '@schinese/shared'
import { CurrentUser } from '../auth/session.guard.js'
import { RateLimit } from '../common/rate-limit.js'
import { ImportsService } from './imports.service.js'
import { PageFetcher } from './page-fetcher.js'
import { Staff } from './staff.guard.js'

/** Uploads of reading passages. Each article is saved by ArticlesController, which starts the upload with the first one. */
@Controller('admin/imports')
@Staff('editor')
export class ImportsController {
  private readonly pagesByUser = new RateLimit(60, 60 * 60_000)

  constructor(private readonly imports: ImportsService, private readonly pages: PageFetcher) {}

  @Get()
  async list(@Query({ schema: ImportQuery }) query: ImportQuery): Promise<ImportPage> {
    return this.imports.list(query)
  }

  /** Which texts are there already. Changes nothing; they are only too long for an address. */
  @Post('compare')
  @HttpCode(200)
  async compare(@Body({ schema: CompareTexts }) { texts }: CompareTexts): Promise<SameTexts> {
    return this.imports.compare(texts)
  }

  /** Fetches the page behind a link. Changes nothing; the browser picks the article out of it. */
  @Post('page')
  @HttpCode(200)
  async page(@CurrentUser() user: User, @Body({ schema: PageLink }) { url }: PageLink): Promise<FetchedPage> {
    this.pagesByUser.hit(user.id)
    return this.pages.fetch(url)
  }

  /** Undoes an upload: deletes what nobody has worked on since. Editors undo only their own. */
  @Delete(':id')
  async undo(@CurrentUser() user: User, @Param('id', { schema: ImportItem.shape.id }) id: string): Promise<UndoneImport> {
    return this.imports.undo(user.id, id)
  }
}
