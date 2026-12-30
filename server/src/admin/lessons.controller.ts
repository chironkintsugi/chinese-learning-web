import { Body, Controller, Delete, Get, HttpCode, Param, Put, Query } from '@nestjs/common'
import { LessonQuery, SaveLesson, StaffLesson, type LessonList, type User } from '@schinese/shared'
import { CurrentUser } from '../auth/session.guard.js'
import { LessonsService } from './lessons.service.js'
import { Staff } from './staff.guard.js'

const Id = StaffLesson.shape.id

/** Lessons for dictation and shadowing while they are written. */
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

  @Delete(':id')
  @HttpCode(204)
  @Staff('admin')
  async remove(@CurrentUser() user: User, @Param('id', { schema: Id }) id: string) {
    await this.lessons.remove(user.id, id)
  }
}
