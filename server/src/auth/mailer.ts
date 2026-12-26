import { Inject, Injectable, Logger } from '@nestjs/common'
import { createTransport, type Transporter } from 'nodemailer'
import { AppError } from '../common/app-error.js'
import { ENV } from '../config/config.module.js'
import type { Env } from '../config/env.js'
import { codeMail } from './code-mail.js'

@Injectable()
export class Mailer {
  private readonly log = new Logger('Mail')
  private readonly transport?: Transporter
  private readonly from?: string

  constructor(@Inject(ENV) private readonly env: Env) {
    const { SMTP_HOST: host, SMTP_PORT: port = 465, SMTP_USER: user, SMTP_PASSWORD: pass } = env
    this.from = env.MAIL_FROM ?? user
    if (!host) return
    this.transport = createTransport({
      host, port, auth: { user, pass },
      // 465 is encrypted from the start; every other port has to switch before the password is sent
      secure: port === 465, requireTLS: true,
      connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 15_000,
    })
  }

  async sendCode(to: string, code: string, write = codeMail) {
    if (!this.transport) {
      if (this.env.NODE_ENV === 'production') throw new AppError(503, 'mail_failed', 'No mail server is set up')
      // Only while developing, so that codes work without a mail server
      this.log.warn(`No mail server is set up. Code for ${to}: ${code}`)
      return
    }
    try {
      await this.transport.sendMail({ from: this.from, to, ...write(code) })
    } catch (e) {
      // The message of the error may hold the address, so only its codes are logged
      const { code: reason, responseCode } = e as { code?: string; responseCode?: number }
      this.log.error(`Sending failed: ${reason ?? 'unknown'} ${responseCode ?? ''}`)
      throw new AppError(503, 'mail_failed', 'The mail could not be sent')
    }
  }
}
