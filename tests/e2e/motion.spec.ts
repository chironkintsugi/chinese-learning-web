import type { Page } from '@playwright/test'
import { expect, seed, test } from './fixtures'

/** Counts how often the page itself was made to appear. */
const watch = (page: Page) => page.addInitScript(() => {
  const w = window as unknown as { shown: number }
  w.shown = 0
  const { animate } = Element.prototype
  Element.prototype.animate = function (...args) {
    if (this.tagName === 'MAIN') w.shown++
    return animate.apply(this, args)
  }
})
const shown = (page: Page) => page.evaluate(() => (window as unknown as { shown: number }).shown)
const animation = (page: Page, selector: string) => page.locator(selector).first().evaluate((el) => getComputedStyle(el).animationName)

test('another page appears softly, a search on the same page does not', async ({ page }) => {
  await watch(page)
  await page.goto('/word-lists')
  await page.getByRole('link', { name: 'Từ điển' }).click()
  await expect(page.getByLabel('Tìm trong từ điển')).toBeVisible()
  const before = await shown(page)
  expect(before).toBeGreaterThan(0)
  await page.getByLabel('Tìm trong từ điển').fill('你好')
  await expect(page).toHaveURL(/q=/)
  await expect(page.locator('.entry-body')).toBeVisible()
  expect(await shown(page)).toBe(before)
})

test('a heavy page answers the click with its frame and placeholders, then shows the lessons', async ({ page }) => {
  await page.goto('/word-lists')
  // The placeholders are there only for a moment, so the page notes what it has shown
  await page.evaluate(() => {
    const w = window as unknown as { seen: string[] }
    w.seen = []
    new MutationObserver(() => {
      const now = document.querySelector('.skeleton.card') ? 'placeholders' : document.querySelector('.lesson') ? 'lessons' : ''
      if (now && w.seen.at(-1) !== now) w.seen.push(now)
    }).observe(document.body, { childList: true, subtree: true })
  })
  await page.getByRole('link', { name: 'Dictation' }).click()
  await expect(page.locator('.lesson').first()).toBeVisible()
  await expect(page.locator('.skeleton.card')).toHaveCount(0)
  await page.getByRole('button', { name: 'HSK 1', exact: true }).click() // a filter must not bring them back
  await expect(page).toHaveURL(/hsk=1/)
  expect(await page.evaluate(() => (window as unknown as { seen: string[] }).seen)).toEqual(['placeholders', 'lessons'])
})

test('checking in celebrates once, not on every visit', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'NHẬN', exact: true }).click()
  await expect(page.locator('.day.just')).toHaveCount(1)
  expect(await animation(page, '.day.just svg')).toBe('pop')
  await page.reload()
  await expect(page.locator('.day.done')).toHaveCount(1)
  await expect(page.locator('.day.just')).toHaveCount(0)
})

test.describe('with reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } })
  test('nothing moves, and everything still works', async ({ page }) => {
    await watch(page)
    await seed(page, { lists: [{ id: '1', name: 'Du lịch', words: [] }] })
    await page.goto('/word-lists')
    expect(await animation(page, '.list-grid li')).toBe('none')
    await page.getByRole('button', { name: 'Tạo danh sách từ' }).click()
    expect(await animation(page, 'dialog')).toBe('none')
    await page.getByLabel('Tên danh sách').fill('Mới')
    await page.keyboard.press('Enter')
    await expect(page.getByRole('heading', { name: 'Mới' })).toBeVisible()
    await expect(page.locator('.toast')).toContainText('Đã tạo danh sách')
    expect(await shown(page)).toBe(0)
  })
})
