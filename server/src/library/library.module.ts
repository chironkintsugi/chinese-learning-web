import { Module } from '@nestjs/common'
import { AuthModule } from '../auth/auth.module.js'
import { LibraryController } from './library.controller.js'
import { LibraryService } from './library.service.js'

/** What staff have published, for learners. Writing it is part of the admin module. */
@Module({ imports: [AuthModule], controllers: [LibraryController], providers: [LibraryService] })
export class LibraryModule {}
