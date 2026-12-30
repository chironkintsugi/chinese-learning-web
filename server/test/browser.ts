import { ApiError, Session, type Confirming } from '@schinese/shared'
import type { TestApp } from './app.js'
import { AN, type FakeGoogle } from './fake-google.js'

/** Of every account that a test registers. */
export const password = 'correct horse battery'

/** Status and, after a failure, the code. */
export const result = ({ status, text }: { status: number; text: string }) => [status, ...(status < 400 ? [] : [ApiError.parse(JSON.parse(text)).error.code])]

let lastIp = 0
/** A browser that keeps several cookies and does not follow redirects. */
export function openBrowser(server: TestApp, google: FakeGoogle, ip = `10.1.${lastIp >> 8}.${lastIp++ & 255}`) {
  const cookies = new Map<string, string>()
  const me = {
    cookies,
    async send(method: string, path: string, body?: unknown) {
      const res = await server.call(path, {
        method, redirect: 'manual', body: body === undefined ? undefined : JSON.stringify(body),
        headers: {
          'x-forwarded-for': ip, cookie: [...cookies].map((c) => c.join('=')).join('; '), ...(body !== undefined && { 'content-type': 'application/json' }),
        },
      })
      const set = res.headers.getSetCookie()
      for (const line of set) {
        const [name, value] = line.split(';')[0].split('=')
        if (value) cookies.set(name, value)
        else cookies.delete(name)
      }
      const text = await res.text()
      return { status: res.status, to: res.headers.get('location') ?? '', set, text }
    },
    start: async (link = false, confirm?: Confirming) => (await me.send('GET', `/auth/google${link ? '?link=1' : confirm ? `?confirm=${confirm}` : ''}`)).to,
    back: (query: URLSearchParams) => me.send('GET', `/auth/google/callback?${query}`),
    /** The whole way to Google and back; gives the page the browser ends on. */
    async google(claims: object = AN, { link = false, forged = false, confirm = undefined as Confirming | undefined } = {}) {
      return (await me.back(google.agree(await me.start(link, confirm), claims, forged))).to
    },
    async register(email: string) {
      const { id } = JSON.parse((await me.send('POST', '/auth/register', { email, password })).text)
      return me.send('POST', '/auth/register/confirm', { id, code: server.codes.get(email) })
    },
    unlink: () => me.send('DELETE', '/me/identities/google'),
    session: async () => Session.parse(JSON.parse((await me.send('GET', '/session')).text)),
  }
  return me
}
