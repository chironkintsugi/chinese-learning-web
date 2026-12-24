import { randomUUID } from 'node:crypto'
import { Catch, HttpException, Logger, type ArgumentsHost, type ExceptionFilter } from '@nestjs/common'
import type { ApiError } from '@schinese/shared'
import type { Response } from 'express'
import { AppError } from './app-error.js'

const CODES: Record<number, string> = {
  400: 'invalid_input', 401: 'unauthorized', 403: 'forbidden', 404: 'not_found', 409: 'conflict',
  413: 'too_large', 415: 'unsupported_type', 429: 'too_many_requests',
}

/** Gives every failure the same shape. Unexpected ones reveal only an id; the details are in the log. */
@Catch()
export class ErrorFilter implements ExceptionFilter {
  private readonly log = new Logger('Error')

  catch(e: unknown, host: ArgumentsHost) {
    const res = host.switchToHttp().getResponse<Response>()
    const send = (status: number, error: ApiError['error']) => {
      if (res.headersSent) res.end()
      else res.status(status).json({ error } satisfies ApiError)
    }
    if (e instanceof AppError) return send(e.status, { code: e.code, message: e.message, fields: e.fields })
    // Errors from Express itself, such as a malformed or oversized body, carry a status but are no HttpException
    const status = e instanceof HttpException ? e.getStatus() : clientStatus(e)
    if (status && status < 500) return send(status, { code: CODES[status] ?? 'bad_request', message: (e as Error).message })

    const requestId = randomUUID()
    this.log.error(`${requestId} ${e instanceof Error ? e.message : String(e)}`, e instanceof Error ? e.stack : undefined)
    send(500, { code: 'internal_error', message: 'Something went wrong', requestId })
  }
}

function clientStatus(e: unknown) {
  const status = (e as { status?: unknown } | null)?.status
  return typeof status === 'number' && status >= 400 && status < 500 ? status : undefined
}
