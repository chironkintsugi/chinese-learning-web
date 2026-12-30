import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put, Query, Res } from '@nestjs/common'
import { HideLesson, LessonId, LessonQuery, LessonVersion, SaveLesson, type LessonList, type StaffLesson, type User } from '@schinese/shared'
import type { Response } from 'express'
import { CurrentUser } from '../auth/session.guard.js'
import { LessonsService } from './lessons.service.js'
import { Staff } from './staff.guard.js'

/** Lessons for dictation and shadowing: writing them and giving them to learners. */
@Controller('admin/lessons')
@Staff('editor')
export class LessonsController {
  constructor(private readonly lessons: LessonsService) {}

  @Get()
  async list(@CurrentUser() user: User, @Query({ schema: LessonQuery }) query: LessonQuery): Promise<LessonList> {
    return this.lessons.list(user.id, query)
  }

  /** Without content: it ships with the app, and nobody has changed it. */
  @Get(':id')
  async get(@Param('id', { schema: LessonId }) id: string, @Res({ passthrough: true }) res: Response): Promise<StaffLesson | undefined> {
    const lesson = await this.lessons.get(id)
    if (!lesson) res.status(204)
    return lesson
  }

  /** Adds a lesson or changes it. Editors change only their own. */
  @Put(':id')
  async save(@CurrentUser() user: User, @Param('id', { schema: LessonId }) id: string, @Body({ schema: SaveLesson }) body: SaveLesson): Promise<StaffLesson> {
    return this.lessons.save(user.id, id, body)
  }

  @Post(':id/submit')
  @HttpCode(200)
  async submit(@CurrentUser() user: User, @Param('id', { schema: LessonId }) id: string, @Body({ schema: LessonVersion }) { version }: LessonVersion): Promise<StaffLesson> {
    return this.lessons.submit(user.id, id, version)
  }

  /** Takes it back. */
  @Delete(':id/submit')
  async withdraw(@CurrentUser() user: User, @Param('id', { schema: LessonId }) id: string): Promise<StaffLesson> {
    return this.lessons.withdraw(user.id, id)
  }

  @Post(':id/publish')
  @HttpCode(200)
  @Staff('admin')
  async publish(@CurrentUser() user: User, @Param('id', { schema: LessonId }) id: string, @Body({ schema: LessonVersion }) { version }: LessonVersion): Promise<StaffLesson> {
    return this.lessons.publish(user.id, id, version)
  }

  @Post(':id/hide')
  @HttpCode(200)
  @Staff('admin')
  async hide(@CurrentUser() user: User, @Param('id', { schema: LessonId }) id: string, @Body({ schema: HideLesson }) { hidden }: HideLesson): Promise<StaffLesson> {
    return this.lessons.hide(user.id, id, hidden)
  }

  /** Deletes it. What the app ships comes back in its place. */
  @Delete(':id')
  @HttpCode(204)
  @Staff('admin')
  async remove(@CurrentUser() user: User, @Param('id', { schema: LessonId }) id: string) {
    await this.lessons.remove(user.id, id)
  }
}
