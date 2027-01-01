import { expect, test as base, type Browser, type Page } from '@playwright/test'
import type { ApiError, PasswordReset, Profile, Registration, Session } from '@schinese/shared'
import { fakeAdmin } from '../fake-admin'
import { fakeSync, type FakeSync } from '../fake-sync'

export { expect }
export const KEY = 'chinese-learning-web:v1'
/** The code in every confirmation mail. */
export const CODE = '123456'
/** Who is signed in, unless a test uses the option visitor. */
export const LEARNER: string | null = 'learner@example.com'
export const PASSWORD = 'password of the learner'

declare global {
  interface Window {
    /** What the fake recognizer returns: '' = silence, 'ERR' = service error. */
    __heard: string
    /** Ends the recognition with this result, as browsers do by themselves after a pause; missing while nothing listens. */
    __endListening?: (heard: string) => void
    /** Every text sent to speech synthesis. */
    __spoken: { text: string; voice?: string; pitch?: number }[]
  }
}

/** Fake Chinese voice and speech recognizer; real ones need a voice pack and a network service. */
function mockSpeech({ recognition: supported, voices: names }: { recognition: boolean; voices: string[] }) {
  window.__heard = ''
  window.__spoken = []
  const voices = names.map((name) => ({ lang: 'zh-CN', name }))
  const synth = Object.assign(new EventTarget(), {
    getVoices: () => voices,
    cancel() {},
    speak(u: any) {
      if (u.volume === 0) return // only prepares the voice
      window.__spoken.push({ text: u.text, voice: u.voice?.name, pitch: u.pitch })
      setTimeout(() => u.onstart?.(), 10)
      setTimeout(() => u.onend?.(), 300)
    },
  })
  Object.defineProperty(window, 'speechSynthesis', { value: synth })
  ;(window as any).SpeechSynthesisUtterance = function (this: any, text: string) { this.text = text }
  class Recognition {
    onresult?: (e: unknown) => void
    onerror?: (e: unknown) => void
    onend?: () => void
    start() { window.__endListening = (heard) => this.end(heard) }
    stop() { setTimeout(() => window.__endListening?.(window.__heard), 50) }
    abort() { if (window.__endListening) this.end('', 'aborted') }
    end(heard: string, error = heard === 'ERR' ? 'network' : heard ? '' : 'no-speech') {
      window.__endListening = undefined
      if (error) this.onerror?.({ error })
      else this.onresult?.({ results: [[{ transcript: heard }]] })
      this.onend?.()
    }
  }
  for (const name of ['SpeechRecognition', 'webkitSpeechRecognition']) Object.defineProperty(window, name, { value: supported ? Recognition : undefined })
}

/** Every email has its own user id; LEARNER has the one that the pages start with. */
const idOf = (email: string) => `00000000-0000-4000-8000-${(email === LEARNER ? '1' : [...email].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 1e9, 7).toString()).padStart(12, '0')}`

/** Stands in for the server, with accounts that live as long as the page object. */
async function fakeApi(page: Page, visitor: boolean, synced = new Map<string, FakeSync>()) {
  /** Passwords by email. */
  const accounts = new Map<string, string>()
  const waiting = new Map<string, { email: string; password: string }>()
  /** Requests for a new password; the emails by id. */
  const resets = new Map<string, string>()
  let asked = 0
  const api = {
    /** Email of the open session. */
    session: visitor ? null : LEARNER,
    /** Every request as "METHOD /path". */
    calls: [] as string[],
    down: false,
    /** false: the server cannot send mail. */
    mail: true,
    /** Whether the server offers Google. */
    google: false,
    signIn: { password: true, google: null } as NonNullable<Session['signIn']>,
    profile: { first: '', last: '', avatar: '', saved: false } as Profile,
    /** Whether an account without a password was confirmed at Google a moment ago. */
    confirmed: false,
    accounts,
    resets,
    /** The admin area; admin.join(LEARNER!, 'admin') gives the learner a role. */
    admin: fakeAdmin(idOf, (email): string | null | undefined => (email === LEARNER && !api.signIn.password ? null : accounts.get(email))),
    /** The synced data of an account; devices opened with openDevice() share it. */
    data: (email = LEARNER!) => {
      if (!synced.has(email)) synced.set(email, fakeSync())
      return synced.get(email)!
    },
    synced,
    /** What happens at Google; returns the page the server sends the browser back to. */
    atGoogle: (_link: boolean, _confirm: string | null): string => '/login?error=google_cancelled',
  }
  if (LEARNER) accounts.set(LEARNER, PASSWORD)
  await page.route((url) => url.pathname.startsWith('/api/'), async (route) => {
    const req = route.request()
    const { pathname, searchParams } = new URL(req.url())
    const path = pathname.slice(4)
    api.calls.push(`${req.method()} ${path}`)
    if (api.down) return route.fulfill({ status: 500, body: '' }) // what Vite answers when the server is stopped
    const fail = (status: number, code: string) => route.fulfill({ status, json: { error: { code, message: code } } satisfies ApiError })
    const user = () => (api.session ? { id: idOf(api.session), email: api.session } : null)
    const session = (status = 200) => route.fulfill({ status, json: { user: user() } satisfies Session })
    const { email = '', password = '', code = '', ...rest } = req.postData() ? req.postDataJSON() : {}
    let id: string = rest.id ?? ''
    if (path.startsWith('/admin/')) {
      const [status, answer] = api.admin.answer(req.method(), path.slice('/admin'.length), searchParams, req.postData() && req.postDataJSON(), api.session)
      return typeof answer === 'string' ? fail(status, answer) : route.fulfill({ status, json: answer })
    }
    if (path.startsWith('/lessons')) {
      const [status, answer] = api.session ? api.admin.library(path) : [401, 'unauthorized']
      return typeof answer === 'string' ? fail(status, answer) : route.fulfill({ status, json: answer })
    }
    if (path.startsWith('/articles')) {
      const read = (id: string) => api.data(api.session!).all('reads').some((r) => r.article === id && !r.deleted)
      const [status, answer] = api.session ? api.admin.reading(path, searchParams, read) : [401, 'unauthorized']
      return typeof answer === 'string' ? fail(status, answer) : route.fulfill({ status, json: answer })
    }
    /** What the server checks before changing the password or deleting the account; undefined: fine. */
    const unproven = (given?: string) => {
      if (!api.session) return fail(401, 'unauthorized')
      if (api.signIn.password) return accounts.get(api.session) === given ? undefined : fail(400, 'wrong_password')
      return api.confirmed ? undefined : fail(403, 'confirmation_needed')
    }
    switch (api.calls.at(-1)) {
      case 'GET /session': return route.fulfill({ json: {
        user: user(), providers: api.google ? ['google'] : [], ...(api.session && { signIn: api.signIn, profile: api.profile, role: api.admin.roleOf(api.session) }),
      } satisfies Session })
      // A page, because a faked answer cannot redirect
      case 'GET /auth/google': return route.fulfill({
        contentType: 'text/html', body: `<script>location.replace(${JSON.stringify(api.atGoogle(searchParams.has('link'), searchParams.get('confirm')))})</script>`,
      })
      case 'POST /sync': {
        if (!api.session) return fail(401, 'unauthorized')
        if (req.postDataJSON().userId !== idOf(api.session)) return fail(409, 'other_account')
        const data = api.data(api.session)
        if (data.stale(req.postDataJSON())) return fail(409, 'stale_epoch')
        const { saved, ...profile } = api.profile
        if (saved && !data.all('profile').length) data.put('profile', { ...profile, updatedAt: 1 })
        const answer = data.sync(req.postDataJSON())
        const [now] = data.all('profile')
        if (now) api.profile = { first: now.first, last: now.last, avatar: now.avatar, saved: true }
        return route.fulfill({ json: answer })
      }
      case 'DELETE /me/data':
        if (!api.session) return fail(401, 'unauthorized')
        if (req.postDataJSON().userId !== idOf(api.session)) return fail(409, 'other_account')
        return route.fulfill({ json: api.data(api.session).erase() })
      case 'POST /me/password': {
        const no = unproven(rest.current)
        if (no) return no
        accounts.set(api.session!, password)
        api.signIn.password = true
        return route.fulfill({ status: 204 })
      }
      case 'POST /me/logout-all':
        api.session = null
        return route.fulfill({ status: 204 })
      case 'DELETE /me': {
        const no = unproven(password)
        if (no) return no
        accounts.delete(api.session!)
        api.session = null
        return route.fulfill({ status: 204 })
      }
      case 'DELETE /me/identities/google':
        if (!api.signIn.password) return fail(409, 'last_sign_in_method')
        api.signIn.google = null
        return route.fulfill({ status: 204 })
      case 'POST /auth/register':
        if (accounts.has(email)) return fail(409, 'email_taken')
        if (!api.mail) return fail(503, 'mail_failed')
        id = `00000000-0000-4000-8000-${String(waiting.size).padStart(12, '0')}`
        waiting.set(id, { email, password })
        return route.fulfill({ status: 201, json: { id } satisfies Registration })
      case 'POST /auth/register/resend':
        return waiting.has(id) ? route.fulfill({ status: 204 }) : fail(404, 'registration_over')
      case 'POST /auth/register/confirm': {
        const asked = waiting.get(id)
        if (!asked) return fail(400, 'code_expired')
        if (code !== CODE) return fail(400, 'wrong_code')
        accounts.set(asked.email, asked.password)
        api.session = asked.email
        return session(201)
      }
      case 'POST /auth/login':
        if (accounts.get(email) !== password) return fail(401, 'invalid_credentials')
        api.session = email
        return session()
      case 'POST /auth/password/reset':
        if (!accounts.has(email)) return fail(404, 'no_account')
        if (!api.mail) return fail(503, 'mail_failed')
        id = `00000000-0000-4000-9000-${String(asked++).padStart(12, '0')}`
        resets.set(id, email)
        return route.fulfill({ status: 201, json: { id } satisfies PasswordReset })
      case 'POST /auth/password/reset/check':
      case 'POST /auth/password/reset/confirm': {
        const owner = resets.get(id)
        if (!owner || !accounts.has(owner)) return fail(400, 'code_expired')
        if (code !== CODE) return fail(400, 'wrong_code')
        if (path.endsWith('/check')) return route.fulfill({ status: 204 })
        for (const [other, email] of resets) if (email === owner) resets.delete(other)
        accounts.set(owner, password)
        api.session = owner
        return session()
      }
      case 'POST /auth/logout':
        api.session = null
        return route.fulfill({ status: 204 })
      default: return fail(404, 'not_found')
    }
  })
  return api
}

type Options = {
  /** false: a browser without speech recognition. */
  recognition: boolean
  /** Names of the Mandarin voices of the device. */
  voices: string[]
  /** true: nobody is signed in, so the app shows only the start page and the sign-in pages. */
  visitor: boolean
  /** Statuses the test provokes on purpose. Chrome reports every failed request in the console, and the app cannot prevent it. */
  failures: number[]
}
type Api = Awaited<ReturnType<typeof fakeApi>>
type Fixtures = {
  api: Api
  /** Another browser of the same person, with its own storage. */
  openDevice: () => Promise<{ page: Page; api: Api }>
}

const apis = new WeakMap<Page, Fixtures['api']>()

export const test = base.extend<Options & Fixtures>({
  recognition: [true, { option: true }],
  voices: [['Mock'], { option: true }],
  visitor: [false, { option: true }],
  failures: [[], { option: true }],
  // Only tests that ask for it get the object, but every page needs the answers
  api: async ({ page }, use) => use(apis.get(page)!),
  page: async ({ page, recognition, voices, visitor, failures }, use) => {
    const problems = await prepare(page, { recognition, voices, visitor, failures })
    await use(page)
    expect(problems, 'errors and warnings in the browser console').toEqual([])
  },
  openDevice: async ({ browser, page, contextOptions, baseURL, recognition, voices, visitor, failures }, use) => {
    const opened: { context: Awaited<ReturnType<Browser['newContext']>>; problems: string[] }[] = []
    await use(async () => {
      const context = await browser.newContext({ ...contextOptions, baseURL })
      const other = await context.newPage()
      const problems = await prepare(other, { recognition, voices, visitor, failures }, apis.get(page)!.synced)
      opened.push({ context, problems })
      return { page: other, api: apis.get(other)! }
    })
    for (const { context, problems } of opened) {
      await context.close()
      expect(problems, 'errors and warnings in the console of another device').toEqual([])
    }
  },
})

/** Gives a page its fake server, voice and account. Returns the list that collects console errors. */
async function prepare(page: Page, { recognition, voices, visitor, failures }: Options, synced?: Api['synced']) {
  apis.set(page, await fakeApi(page, visitor, synced))
  const problems: string[] = []
  page.on('pageerror', (e) => problems.push(e.message))
  const expected = (text: string) => failures.some((s) => text.startsWith(`Failed to load resource: the server responded with a status of ${s} `))
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && !expected(m.text()) && problems.push(m.text()))
  await page.addInitScript(mockSpeech, { recognition, voices })
  if (!visitor) await page.addInitScript((email) => {
    if (sessionStorage.signedIn) return
    sessionStorage.signedIn = '1'
    localStorage.setItem('clw:account', JSON.stringify({ id: '00000000-0000-4000-8000-000000000001', email }))
  }, LEARNER)
  // Tests never depend on YouTube being reachable
  await page.route(/youtube(-nocookie)?\.com|ytimg\.com/, (r) => r.fulfill({ status: 200, body: '' }))
  // The font for Chinese comes in pieces, whenever a character needs one. Read from the disk, they also arrive while a test
  // is offline; the app does without them, but Chrome would report each in the console
  await page.route(/\/cn-fontsource-975-maru-sc-(regular|bold)\/\w+\.woff2/, (r) => r.fulfill({ path: `node_modules${new URL(r.request().url()).pathname.split('node_modules')[1]}` }))
  return problems
}

/** Prepares localStorage before the first load; later reloads keep whatever the app saved. */
export async function seed(page: Page, state: object, other: { theme?: string; lang?: 'vi' | 'zh' } = {}) {
  await page.addInitScript(([key, state, other]) => {
    if (sessionStorage.seeded) return
    sessionStorage.seeded = '1'
    localStorage.setItem(key, state)
    if (other.theme) localStorage.setItem('clw:theme', other.theme)
    if (other.lang) localStorage.setItem('clw:lang', other.lang)
  }, [KEY, JSON.stringify(state), other] as const)
}

export const stored = (page: Page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? '{}'), KEY)
export const spoken = (page: Page) => page.evaluate(() => window.__spoken.map((x) => x.text))
export const hear = (page: Page, text: string) => page.evaluate((t) => { window.__heard = t }, text)
export const listening = (page: Page) => page.evaluate(() => !!window.__endListening)
/** Lets the browser stop listening by itself, some seconds after the last word. Needs page.clock.install(). */
export async function pause(page: Page, heard: string) {
  await page.clock.runFor(5000)
  await page.evaluate((t) => window.__endListening!(t), heard)
}

/** Presses the main button of the open confirmation. */
export const agree = (page: Page, action: string) => page.getByRole('dialog').getByRole('button', { name: action, exact: true }).click()

export async function eraseAll(page: Page) {
  await page.getByRole('button', { name: 'Xóa toàn bộ dữ liệu' }).click()
  await page.getByRole('dialog').getByLabel('Gõ XÓA để xác nhận').fill('XÓA')
  await agree(page, 'Xóa toàn bộ dữ liệu')
}

/** With the account menu open. */
export async function signOut(page: Page) {
  await page.locator('.user-menu').getByRole('button', { name: 'Đăng xuất' }).click()
  await agree(page, 'Đăng xuất')
}

/** Second step of registering and of resetting the password. */
export async function enterCode(page: Page, code = CODE) {
  await page.getByLabel('Mã xác nhận').fill(code)
  await page.getByRole('button', { name: 'Xác nhận' }).click()
}

export const expectNoOverflow = (page: Page) =>
  expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 'horizontal overflow in px').toBeLessThanOrEqual(0)

/** Local date as yyyy-mm-dd, n days from today. */
export const day = (n = 0) => {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-')
}
