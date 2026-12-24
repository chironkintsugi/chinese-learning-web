import { Module } from '@nestjs/common'
import { AuthController } from './auth.controller.js'
import { AuthService } from './auth.service.js'
import { SessionCookie } from './session-cookie.js'

@Module({ controllers: [AuthController], providers: [AuthService, SessionCookie], exports: [SessionCookie] })
export class AuthModule {}
