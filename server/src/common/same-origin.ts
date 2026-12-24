import type { NextFunction, Request, Response } from 'express'
import { AppError } from './app-error.js'

const READS = ['GET', 'HEAD', 'OPTIONS']

/**
 * Protects against requests forged by other sites: whatever may change data has to come from a page of this host and,
 * if it has a body, be JSON. Every proxy in front of the server must therefore pass on the original Host header.
 */
export function sameOrigin(req: Request, _res: Response, next: NextFunction) {
  if (READS.includes(req.method)) return next()
  if (!isOurs(req.headers.origin, req.headers.host)) return next(new AppError(403, 'forbidden', 'Origin is missing or not allowed'))
  // Browsers send Content-Length: 0 when there is no body
  if (req.headers['content-length'] !== '0' && req.is('application/json') === false) return next(new AppError(415, 'unsupported_type', 'Send JSON'))
  next()
}

function isOurs(origin?: string, host?: string) {
  try {
    return !!origin && !!host && new URL(origin).host === new URL(`http://${host}`).host
  } catch {
    return false
  }
}
