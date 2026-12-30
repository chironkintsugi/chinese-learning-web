import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, UseGuards } from '@nestjs/common'
import { AddMember, ChangeMember, Person, type Member, type Team, type User } from '@schinese/shared'
import { CurrentUser } from '../auth/session.guard.js'
import { ConfirmedGuard, Staff } from './staff.guard.js'
import { TeamService } from './team.service.js'

const Id = Person.shape.id

/** Everybody with a role. */
@Controller('admin/team')
@Staff('admin')
export class TeamController {
  constructor(private readonly team: TeamService) {}

  @Get()
  async list(): Promise<Team> {
    return { items: await this.team.list() }
  }

  @Post()
  @UseGuards(ConfirmedGuard)
  async add(@CurrentUser() user: User, @Body({ schema: AddMember }) body: AddMember): Promise<Member> {
    return this.team.add(user.id, body)
  }

  @Patch(':id')
  @HttpCode(204)
  @UseGuards(ConfirmedGuard)
  async change(@CurrentUser() user: User, @Param('id', { schema: Id }) id: string, @Body({ schema: ChangeMember }) { role }: ChangeMember) {
    await this.team.change(user.id, id, role)
  }

  @Delete(':id')
  @HttpCode(204)
  @UseGuards(ConfirmedGuard)
  async remove(@CurrentUser() user: User, @Param('id', { schema: Id }) id: string) {
    await this.team.change(user.id, id, null)
  }
}
