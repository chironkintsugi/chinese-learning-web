import { Module } from '@nestjs/common'
import { AuthController } from './auth.controller.js'
import { AuthService } from './auth.service.js'
import { GoogleClient } from './google-client.js'
import { GoogleController } from './google.controller.js'
import { Mailer } from './mailer.js'
import { SessionCookie } from './session-cookie.js'

@Module({ controllers: [AuthController, GoogleController], providers: [AuthService, GoogleClient, Mailer, SessionCookie], exports: [AuthService, SessionCookie] })
export class AuthModule {}
