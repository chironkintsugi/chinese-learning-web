import type { Page } from '@playwright/test'
import { agree, expect, expectNoOverflow, seed, stored, test } from './fixtures'

const word = (id: string, addedAt: number) => ({ id, pinyin: 'ài', vi: 'yêu', addedAt, updatedAt: addedAt })
const LIST = { id: '1', name: 'Du lịch', updatedAt: 5, words: [word('护照', 3), word('爱', 2), word('好', 1)] }
const toast = (page: Page, text: string) => page.getByRole('region', { name: 'Thông báo' }).getByRole('listitem').filter({ hasText: text })
/** Reloading syncs at once; otherwise a change waits two seconds. */
const syncs = (page: Page, path: string) => Promise.all([page.waitForResponse('**/api/sync'), page.goto(path)])

test('a deleted list comes back on every device, with its words, after the deletion was synced', async ({ page, api, openDevice }) => {
  test.slow() // two browsers and many page loads
  const { page: other } = await openDevice()
  await seed(page, { lists: [LIST, { id: '2', name: 'Khác', updatedAt: 5, words: [] }] })
  await syncs(page, '/word-lists/1')
  await syncs(other, '/word-lists/1')
  await expect(other.getByRole('heading', { name: 'Du lịch' })).toBeVisible()

  await page.getByRole('button', { name: 'Xóa', exact: true }).click()
  await agree(page, 'Xóa danh sách')
  await expect(page.locator('.list-grid h2')).toHaveText(['Khác'])
  await toast(page, 'Đã xóa danh sách Du lịch').hover() // stays while the deletion is sent
  await expect.poll(() => api.data().all('lists').find((l) => l.id === '1')?.deleted).toBe(true)
  await syncs(other, '/word-lists')
  await expect(other.locator('.list-grid h2')).toHaveText(['Khác'])

  await page.getByRole('button', { name: 'Hoàn tác' }).click()
  await expect(toast(page, 'Đã xóa danh sách')).toHaveCount(0)
  await expect(page.locator('.list-grid h2')).toHaveText(['Du lịch', 'Khác'])
  await expect.poll(() => api.data().all('lists').find((l) => l.id === '1')?.deleted).toBe(false)
  await syncs(other, '/word-lists/1')
  await expect(other.locator('.word-list b')).toHaveText(['护照', '爱', '好'])
})

test('a removed word comes back to its place, also on another device', async ({ page, api, openDevice }) => {
  test.slow() // two browsers and many page loads
  const { page: other } = await openDevice()
  await seed(page, { lists: [LIST] })
  await syncs(page, '/word-lists/1')
  await page.getByRole('button', { name: 'Bỏ 爱 khỏi danh sách' }).click()
  await expect(page.locator('.word-list b')).toHaveText(['护照', '好'])
  await toast(page, 'Đã bỏ khỏi danh sách: 爱').hover()
  await expect.poll(() => api.data().all('words').find((w) => w.word === '爱')?.deleted).toBe(true)
  await syncs(other, '/word-lists/1')
  await expect(other.locator('.word-list b')).toHaveText(['护照', '好'])

  await page.getByRole('button', { name: 'Hoàn tác' }).click()
  await expect(page.locator('.word-list b')).toHaveText(['护照', '爱', '好'])
  await expect.poll(() => api.data().all('words').find((w) => w.word === '爱')?.deleted).toBe(false)
  await syncs(other, '/word-lists/1')
  await expect(other.locator('.word-list b')).toHaveText(['护照', '爱', '好'])
})

test('a deleted scenario comes back', async ({ page }) => {
  const scenario = (id: string, title: string, updatedAt: number) => ({ id, title, context: 'x', hsk: 1, emoji: '🎬', hue: 1, partner: 'A', role: 'B', turns: [{ say: '你好', vi: 'x', hints: [], sample: '你好' }], close: ['再见', 'x'], custom: true, updatedAt })
  await seed(page, { scenarios: [scenario('a', 'Mua vé', 2), scenario('b', 'Gọi món', 1)] })
  await page.goto('/speaking')
  await page.getByRole('button', { name: 'Xóa Gọi món' }).click()
  await agree(page, 'Xóa kịch bản')
  await expect(page.getByRole('button', { name: 'Xóa Gọi món' })).toHaveCount(0)
  await page.getByRole('button', { name: 'Hoàn tác' }).click()
  await expect(page.getByRole('button', { name: 'Xóa Gọi món' })).toBeVisible()
  expect((await stored(page)).scenarios.map((s: { id: string }) => s.id)).toEqual(['a', 'b'])
})

test('messages go away by themselves, but not under the mouse or the focus', async ({ page }) => {
  await page.clock.install()
  await seed(page, { lists: [LIST] })
  await page.goto('/word-lists/1')
  await page.getByRole('button', { name: 'Bỏ 爱 khỏi danh sách' }).click()
  const shown = toast(page, 'Đã bỏ khỏi danh sách')
  await shown.hover()
  await page.clock.runFor(20_000)
  await expect(shown).toBeVisible()
  await page.mouse.move(5, 5)
  await shown.getByRole('button', { name: 'Hoàn tác' }).focus()
  await page.clock.runFor(20_000)
  await expect(shown).toBeVisible()
  await page.getByRole('link', { name: 'Quay lại danh sách' }).focus()
  await page.clock.runFor(9000)
  await expect(shown).toHaveCount(0)
})

test('at most three messages, also while a dialog is open, and within a phone', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 740 })
  await seed(page, { lists: ['Một', 'Hai', 'Ba', 'Một danh sách có cái tên rất dài để xem chữ có xuống dòng không'].map((name, i) => ({ id: `${i}`, name, words: [] })) })
  await page.goto('/dictionary?q=学习')
  await page.getByRole('button', { name: 'Lưu 学习 vào danh sách từ' }).click()
  for (const box of await page.getByRole('dialog').getByRole('checkbox').all()) await box.check()
  const all = page.locator('.toast')
  await expect(all).toHaveCount(3)
  await expect(all.first()).toContainText('Đã lưu vào Hai')
  await expectNoOverflow(page)
  await page.keyboard.press('Escape')
  await all.first().getByRole('button', { name: 'Đóng thông báo' }).click()
  await expect(all).toHaveCount(2)
})
