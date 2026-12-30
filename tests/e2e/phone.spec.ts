import type { Page } from '@playwright/test'
import { expect, expectNoOverflow, LEARNER, seed, test } from './fixtures'

test.use({ viewport: { width: 375, height: 740 }, isMobile: true, hasTouch: true })

const bar = (page: Page) => page.getByRole('navigation', { name: 'Điều hướng nhanh' })
const box = async (l: ReturnType<Page['locator']>) => (await l.boundingBox())!

test('the bar leads to the main places and opens the menu', async ({ page }) => {
  test.slow() // opens many pages
  await page.goto('/')
  for (const [name, path] of [['Dictation', '/dictation'], ['Từ vựng', '/vocabulary'], ['Từ điển', '/dictionary'], ['Trang chủ', '/']]) {
    await bar(page).getByRole('link', { name }).tap()
    await expect(page).toHaveURL(path)
    await expect(bar(page).getByRole('link', { name })).toHaveAttribute('aria-current', 'page')
    await expect(bar(page).locator('[aria-current]')).toHaveCount(1)
  }
  await bar(page).getByRole('button', { name: 'Menu' }).tap()
  await page.locator('.sidebar').getByRole('link', { name: 'Thống kê' }).tap()
  await expect(page).toHaveURL('/stats')
  await expect(page.locator('.sidebar')).toBeHidden()

  // Nothing stays below the bar at the end of a page
  await page.goto('/')
  await expect(page.locator('.footer')).toBeAttached()
  await expect(async () => {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    const footer = await box(page.locator('.footer'))
    expect(footer.y + footer.height).toBeLessThanOrEqual((await box(bar(page))).y)
  }).toPass()
})

test('typing and recording need no scrolling', async ({ page }) => {
  for (const [path, part] of [['/dictation/daily-life-5', '.dictation-input'], ['/shadowing/animation-1', '.record-panel']]) {
    await page.goto(path)
    const b = await box(page.locator(part))
    expect(b.y + b.height, path).toBeLessThanOrEqual(740)
    await expectNoOverflow(page)
  }
})

test('the bar gives way to practice, games and typing', async ({ page }) => {
  test.slow() // opens many pages
  for (const path of ['/dictation/animation-1', '/speaking/greetings', '/games/quiz', '/vocabulary/hsk-1-1/practice']) {
    await page.goto(path)
    await expect(page.locator('main')).not.toBeEmpty()
    await expect(bar(page), path).toHaveCount(0)
  }
  await page.goto('/dictionary')
  await expect(bar(page)).toBeVisible()
  await page.getByLabel('Tìm trong từ điển').tap()
  await expect(bar(page)).toBeHidden()
  await page.getByLabel('Tìm trong từ điển').blur()
  await expect(bar(page)).toBeVisible()
})

test('a dialog rests on the bottom edge and messages leave its buttons free', async ({ page }) => {
  await page.goto('/word-lists')
  await page.getByRole('button', { name: 'Tạo danh sách từ' }).first().tap()
  const dialog = page.getByRole('dialog')
  await expect.poll(async () => { const b = await box(dialog); return [b.x, b.width, Math.round(b.y + b.height)] }).toEqual([0, 375, 740])
  const save = await box(dialog.getByRole('button', { name: 'Lưu' }))
  const cancel = await box(dialog.getByRole('button', { name: 'Huỷ' }))
  expect([save.width, save.height]).toEqual([343, 44])
  expect(save.y).toBeLessThan(cancel.y)
  await dialog.getByLabel('Tên danh sách').fill('Du lịch')
  await dialog.getByRole('button', { name: 'Lưu' }).tap()

  await page.goto('/dictionary?q=学习')
  await page.getByRole('button', { name: 'Lưu 学习 vào danh sách từ' }).first().tap()
  await dialog.getByLabel('Du lịch').tap()
  const message = page.getByRole('region', { name: 'Thông báo' }).getByRole('listitem')
  await expect(message).toBeVisible()
  expect((await box(message)).y).toBeLessThan(20)
  await dialog.getByRole('button', { name: 'Đóng' }).tap()
  await expect.poll(async () => { const m = await box(message); return m.y + m.height }).toBeLessThan((await box(bar(page))).y)
})

test('a long dialog scrolls within the screen', async ({ page }) => {
  await page.goto('/speaking')
  await page.getByRole('button', { name: 'Tạo kịch bản tùy chỉnh đầu tiên' }).tap()
  const dialog = page.getByRole('dialog')
  for (let i = 0; i < 3; i++) await dialog.getByRole('button', { name: 'Thêm lượt' }).tap()
  await expect.poll(async () => (await box(dialog)).y).toBeGreaterThanOrEqual(40)
  await dialog.getByRole('button', { name: 'Tạo và luyện ngay' }).tap() // scrolls to it
  await expect(dialog.getByRole('alert')).toBeVisible()
  await expectNoOverflow(page)
})

const checkFingers = (path: string) =>
  test(`${path}: everything can be hit with a finger`, async ({ page }) => {
    await seed(page, {})
    await page.goto(path)
    await expect(page.locator('main')).not.toBeEmpty()
    await expect(page.locator('.skeleton')).toHaveCount(0)
    const small = () => page.evaluate(() => {
      const out = new Set<string>()
      const root = document.querySelector('dialog[open]') ?? document
      for (const el of root.querySelectorAll('button, a, input, select')) {
        const { width, height } = el.getBoundingClientRect()
        // Links within a sentence cannot grow, nor can single words of Chinese text
        if (!width || el.closest('.sr-only, .credit, .model-text')) continue
        const area = getComputedStyle(el, '::before')
        if (Math.max(height, area.position === 'absolute' ? parseFloat(area.height) : 0) < 43.5) out.add(`${el.tagName} ${el.className} "${el.textContent}" ${height}`)
      }
      return [...out]
    })
    await expect.poll(small).toEqual([])
  })

for (const path of ['/', '/dictation', '/dictation/animation-1', '/shadowing/animation-1', '/speaking', '/speaking/greetings', '/vocabulary/hsk-1', '/vocabulary/hsk-1-1/words', '/games', '/games/quiz', '/dictionary', '/stats', '/profile', '/premium']) checkFingers(path)

test.describe('admin area', () => {
  test.beforeEach(({ api }) => {
    api.admin.join(LEARNER!, 'admin')
    api.admin.join('lan@example.com', 'editor')
    for (let i = 0; i < 60; i++) api.admin.note('member.added', null, null, { role: 'editor' })
  })
  for (const path of ['/admin', '/admin/team', '/admin/log']) checkFingers(path)
})
