import type { ApiError, Login, Register, Session } from '@schinese/shared'

/** A failed request. code comes from the server, or is 'unreachable' when it gave no usable answer. */
export class ApiFailure extends Error {
  constructor(readonly code: string, readonly fields: string[] = []) {
    super(code)
  }
}

async function call<T>(method: string, path: string, body?: unknown): Promise<T> {
  let res: Response
  let data: unknown
  try {
    res = await fetch(`/api${path}`, {
      method,
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
    if (res.status === 204) return undefined as T
    data = await res.json()
  } catch {
    throw new ApiFailure('unreachable')
  }
  if (res.ok) return data as T
  const error = (data as Partial<ApiError> | null)?.error
  throw new ApiFailure(error?.code ?? 'unreachable', Object.keys(error?.fields ?? {}))
}

export const getSession = () => call<Session>('GET', '/session')
export const postLogin = (body: Login) => call<Session>('POST', '/auth/login', body)
export const postRegister = (body: Register) => call<Session>('POST', '/auth/register', body)
export const postLogout = () => call<void>('POST', '/auth/logout')
