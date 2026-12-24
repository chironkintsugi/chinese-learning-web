import { expect, test as base, type Page } from '@playwright/test'

export { expect }
export const KEY = 'chinese-learning-web:v1'

declare global {
  interface Window {
    /** What the fake recognizer returns: '' = silence, 'ERR' = service error. */
    __heard: string
    /** Every text sent to speech synthesis. */
    __spoken: { text: string; rate: number; pitch: number }[]
  }
}

/** Fake Chinese voice and speech recognizer; real ones need a voice pack and a network service. */
function mockSpeech(supported: boolean) {
  window.__heard = ''
  window.__spoken = []
  const voices = [{ lang: 'zh-CN', name: 'Mock' }]
  const synth = Object.assign(new EventTarget(), {
    getVoices: () => voices,
    cancel() {},
    speak(u: any) {
      window.__spoken.push({ text: u.text, rate: u.rate, pitch: u.pitch })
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
    start() {}
    stop() {
      setTimeout(() => {
        if (window.__heard === 'ERR') this.onerror?.({ error: 'network' })
        else if (window.__heard) this.onresult?.({ results: [[{ transcript: window.__heard }]] })
        this.onend?.()
      }, 50)
    }
    abort() { this.onend?.() }
  }
  for (const name of ['SpeechRecognition', 'webkitSpeechRecognition']) Object.defineProperty(window, name, { value: supported ? Recognition : undefined })
}

type Options = {
  /** false: a browser without speech recognition. */
  recognition: boolean
}

export const test = base.extend<Options>({
  recognition: [true, { option: true }],
  page: async ({ page, recognition }, use) => {
    const problems: string[] = []
    page.on('pageerror', (e) => problems.push(e.message))
    page.on('console', (m) => ['error', 'warning'].includes(m.type()) && problems.push(m.text()))
    await page.addInitScript(mockSpeech, recognition)
    // Tests never depend on YouTube being reachable
    await page.route(/youtube(-nocookie)?\.com|ytimg\.com/, (r) => r.fulfill({ status: 200, body: '' }))
    await use(page)
    expect(problems, 'errors and warnings in the browser console').toEqual([])
  },
})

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

export const expectNoOverflow = (page: Page) =>
  expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 'horizontal overflow in px').toBeLessThanOrEqual(0)

/** Local date as yyyy-mm-dd, n days from today. */
export const day = (n = 0) => {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-')
}
