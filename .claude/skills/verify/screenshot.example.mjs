// Usage, from the project folder: node <copy of this file> [base URL]
// The copy must be inside the project (for example in test-results/, which git ignores) so that Playwright is found.
import { chromium } from '@playwright/test'

const BASE = process.argv[2] ?? 'http://localhost:5173'
const PATH = '/danh-sach-tu'
const DATA = {} // saved state to start with, see State in src/store.tsx
const steps = async (_page) => {} // open a dialog, type something…

const browser = await chromium.launch({ channel: 'chrome' })
await Promise.all([
  ['dark', 1536, 'vi'], ['light', 1536, 'vi'], ['dark', 375, 'vi'], ['light', 1536, 'zh'],
].map(async ([theme, width, lang]) => {
  const page = await browser.newPage({ viewport: { width, height: 800 } })
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && console.log(`${theme} ${width}:`, m.text()))
  await page.addInitScript(([data, theme, lang]) => {
    localStorage.setItem('chinese-learning-web:v1', data)
    localStorage.setItem('clw:theme', theme)
    localStorage.setItem('clw:lang', lang)
  }, [JSON.stringify(DATA), theme, lang])
  await page.goto(BASE + PATH)
  await page.waitForTimeout(500)
  await steps(page)
  const file = `test-results/look-${theme}-${width}-${lang}.png`
  await page.screenshot({ path: file })
  console.log(file)
}))
await browser.close()
