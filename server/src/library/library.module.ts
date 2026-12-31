import { Module } from '@nestjs/common'
import { AuthModule } from '../auth/auth.module.js'
import { LibraryController } from './library.controller.js'
import { LibraryService } from './library.service.js'
import { ReadingController } from './reading.controller.js'
import { ReadingService } from './reading.service.js'

/** What staff have published, for learners. Writing it is part of the admin module. */
@Module({ imports: [AuthModule], controllers: [LibraryController, ReadingController], providers: [LibraryService, ReadingService] })
export class LibraryModule {}
