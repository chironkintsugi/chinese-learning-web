import { day, expect, seed, test } from './fixtures'

const DAY = 86_400_000
const card = (inDays: number) => ({ due: Date.now() + inDays * DAY, days: 5, ease: 2.5 })
const next = (page: import('@playwright/test').Page) => page.getByRole('region', { name: 'Học tiếp' })

test('a newcomer gets a first step and a guide instead of zeros', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Bắt đầu từ đâu?' })).toBeVisible()
  await expect(page.locator('.stats')).toHaveCount(0)
  await expect(page.locator('h1')).toHaveText(/^Chào mừng,/)
  await expect(next(page)).toContainText('HSK1 · Phần 1')
  await next(page).getByRole('link', { name: 'Học từ mới' }).click()
  await expect(page).toHaveURL('/vocabulary/hsk-1-1/practice')
})

test('due words come first, then the lesson that was begun', async ({ page }) => {
  const begun = { minutes: { [day()]: { dictation: 5 } }, dictation: { 'animation-1': { 0: 100, 1: 100 } } }
  await seed(page, { ...begun, cards: { 你: card(-1), 好: card(-1), 我: card(-1) } })
  await page.goto('/')
  await expect(next(page)).toContainText('từ cần ôn')
  await expect(page.locator('.stats')).toBeVisible()
  await next(page).getByRole('link', { name: 'Ôn ngay' }).click()
  await expect(page).toHaveURL('/vocabulary/review/practice')
  await expect(page.locator('main')).not.toContainText('Không có từ nào cần ôn')
})

test('practicing counts for the streak without checking in', async ({ page }) => {
  await seed(page, { minutes: { [day()]: { vocab: 2 }, [day(-1)]: { dictation: 5 } } })
  await page.goto('/')
  await expect(page.locator('.stats')).toContainText('2 ngày')
  await expect(page.locator('[aria-current="date"] .day')).toHaveClass(/done/)
  await expect(page.getByRole('button', { name: 'NHẬN', exact: true })).toBeEnabled()
})

test('every lesson on the page can be practiced, and other learners are called samples', async ({ page }) => {
  await page.goto('/')
  const links = page.locator('.lesson > a')
  await expect(links).toHaveCount(10)
  for (const to of await links.evaluateAll((all) => all.map((a) => a.getAttribute('href')))) expect(to).toMatch(/^\/dictation\//)
  await expect(page.locator('a[href="/feedback"], a[href="/community"]')).toHaveCount(0)
  await expect(page.locator('.board')).toContainText('dữ liệu mẫu')
})

test('a begun lesson goes on where it stopped', async ({ page }) => {
  await seed(page, { minutes: { [day()]: { dictation: 5 } }, dictation: { 'animation-1': { 0: 100, 1: 100 } } })
  await page.goto('/')
  await expect(next(page)).toContainText('Dictation · đã xong 2/6 câu')
  await next(page).getByRole('link', { name: 'Luyện tiếp' }).click()
  await expect(page).toHaveURL('/dictation/animation-1')
  await expect(page.getByText('Câu 3 / 6')).toBeVisible()
})

test('the chart opens on what was practiced most', async ({ page }) => {
  await seed(page, { minutes: { [day()]: { dictation: 5, speaking: 2 }, [day(-1)]: { speaking: 9 } } })
  await page.goto('/')
  await expect(page.locator('.chart-panel').getByRole('button', { name: 'Luyện nói' })).toHaveAttribute('aria-pressed', 'true')
})
