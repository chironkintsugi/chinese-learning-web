import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, Query } from '@nestjs/common'
import { HideLesson, LessonQuery, LessonVersion, SaveLesson, StaffLesson, type LessonList, type User } from '@schinese/shared'
import { CurrentUser } from '../auth/session.guard.js'
import { LessonsService } from './lessons.service.js'
import { Staff } from './staff.guard.js'

const Id = StaffLesson.shape.id

/** Lessons for dictation and shadowing: writing them and giving them to learners. */
@Controller('admin/lessons')
@Staff('editor')
export class LessonsController {
  constructor(private readonly lessons: LessonsService) {}

  @Get()
  async list(@CurrentUser() user: User, @Query({ schema: LessonQuery }) query: LessonQuery): Promise<LessonList> {
    return this.lessons.list(user.id, query)
  }

  @Get(':id')
  async get(@Param('id', { schema: Id }) id: string): Promise<StaffLesson> {
    return this.lessons.get(id)
  }

  /** Adds a lesson or changes it. Editors change only their own. */
  @Put(':id')
  async save(@CurrentUser() user: User, @Param('id', { schema: Id }) id: string, @Body({ schema: SaveLesson }) body: SaveLesson): Promise<StaffLesson> {
    return this.lessons.save(user.id, id, body)
  }

  @Post(':id/submit')
  @HttpCode(200)
  async submit(@CurrentUser() user: User, @Param('id', { schema: Id }) id: string, @Body({ schema: LessonVersion }) { version }: LessonVersion): Promise<StaffLesson> {
    return this.lessons.submit(user.id, id, version)
  }

  /** Takes it back. */
  @Delete(':id/submit')
  async withdraw(@CurrentUser() user: User, @Param('id', { schema: Id }) id: string): Promise<StaffLesson> {
    return this.lessons.withdraw(user.id, id)
  }

  @Post(':id/publish')
  @HttpCode(200)
  @Staff('admin')
  async publish(@CurrentUser() user: User, @Param('id', { schema: Id }) id: string, @Body({ schema: LessonVersion }) { version }: LessonVersion): Promise<StaffLesson> {
    return this.lessons.publish(user.id, id, version)
  }

  @Post(':id/hide')
  @HttpCode(200)
  @Staff('admin')
  async hide(@CurrentUser() user: User, @Param('id', { schema: Id }) id: string, @Body({ schema: HideLesson }) { hidden }: HideLesson): Promise<StaffLesson> {
    return this.lessons.hide(user.id, id, hidden)
  }

  @Delete(':id')
  @HttpCode(204)
  @Staff('admin')
  async remove(@CurrentUser() user: User, @Param('id', { schema: Id }) id: string) {
    await this.lessons.remove(user.id, id)
  }
}
