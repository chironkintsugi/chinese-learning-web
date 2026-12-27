import type { Page } from '@playwright/test'
import { agree, day, expect, expectNoOverflow, seed, signOut, stored, test } from './fixtures'

/** Holds back the answers of one request until it is told to go on. */
async function hold(page: Page, url: string) {
  let release = () => {}
  const free = new Promise<void>((done) => { release = done })
  await page.route(url, async (route) => { await free; await route.fallback() })
  return release
}

test('signing out asks first, by keyboard, waits visibly and is sent once', async ({ page, api }) => {
  const release = await hold(page, '**/api/auth/logout')
  await page.goto('/stats')
  await page.locator('.user-button').click()
  await page.locator('.user-menu').getByRole('button', { name: 'Đăng xuất' }).focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog', { name: 'Đăng xuất?' })
  await expect(dialog.getByRole('button', { name: 'Đăng xuất' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  expect(api.session).not.toBeNull()

  await page.locator('.user-button').click()
  await page.locator('.user-menu').getByRole('button', { name: 'Đăng xuất' }).click()
  await dialog.getByRole('button', { name: 'Đăng xuất' }).dblclick()
  await expect(dialog.getByRole('button', { name: 'Đăng xuất' })).toHaveAttribute('aria-busy', 'true')
  await page.keyboard.press('Escape') // too late: it is on its way
  await expect(dialog).toBeVisible()
  release()
  await expect(page.locator('.landing')).toBeVisible()
  expect(api.calls.filter((c) => c === 'POST /auth/logout')).toHaveLength(1)
})

test('signing out from the menu of a phone', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 740 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Mở menu' }).click()
  await page.locator('.user-button').click()
  await signOut(page)
  await expect(page.locator('.landing')).toBeVisible()
})

test('erasing everything needs the word, typed in any way', async ({ page, api }) => {
  await seed(page, { checkins: [day()] })
  await page.goto('/profile')
  await page.getByRole('button', { name: 'Xóa toàn bộ dữ liệu' }).click()
  const dialog = page.getByRole('dialog')
  const word = dialog.getByLabel('Gõ XÓA để xác nhận')
  const erase = dialog.getByRole('button', { name: 'Xóa toàn bộ dữ liệu' })
  await expect(word).toBeFocused()
  await expect(erase).toBeDisabled()
  await word.fill('xó')
  await page.keyboard.press('Enter')
  await expect(erase).toBeDisabled()
  const [file] = await Promise.all([page.waitForEvent('download'), dialog.getByRole('button', { name: 'Tải bản sao lưu' }).click()])
  expect(file.suggestedFilename()).toMatch(/\.json$/)
  expect(api.calls).not.toContain('DELETE /me/data')
  expect((await stored(page)).checkins).toEqual([day()])
  await word.fill(' xoa ')
  await page.keyboard.press('Enter')
  await expect(dialog).toHaveCount(0)
  await expect.poll(async () => (await stored(page)).checkins).toEqual([])
})

test('in a dangerous dialog Enter cancels, and nothing is deleted', async ({ page }) => {
  await seed(page, { lists: [{ id: '1', name: 'Du lịch', words: [{ id: '爱', pinyin: 'ài', vi: 'yêu' }] }] })
  await page.goto('/word-lists/1')
  await page.getByRole('button', { name: 'Xóa', exact: true }).click()
  const dialog = page.getByRole('dialog', { name: 'Xóa danh sách này?' })
  await expect(dialog).toContainText('Du lịch')
  await expect(dialog).toContainText('1 từ')
  await page.keyboard.press('Enter')
  await expect(dialog).toHaveCount(0)
  expect((await stored(page)).lists).toHaveLength(1)
})

test('the dialog for erasing fits a phone and is translated', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 740 })
  await seed(page, { checkins: [day()] }, { lang: 'zh', theme: 'light' })
  await page.goto('/profile')
  await page.getByRole('button', { name: '删除全部数据' }).click()
  await expectNoOverflow(page)
  await page.getByRole('dialog').getByLabel('输入 删除 以确认').fill('删除')
  await agree(page, '删除全部数据')
  await expect.poll(async () => (await stored(page)).checkins).toEqual([])
})

test('a new device shows that the numbers are on their way, not zeros', async ({ page }) => {
  const release = await hold(page, '**/api/sync')
  await page.goto('/')
  await expect(page.locator('.stats .skeleton')).toHaveCount(4)
  await expect(page.getByRole('region', { name: 'Học tiếp' }).getByRole('link')).toHaveCount(0) // nor a wrong advice
  release()
  // It turns out that there is nothing yet
  await expect(page.getByRole('heading', { name: 'Bắt đầu từ đâu?' })).toBeVisible()
  await expect(page.locator('main .skeleton')).toHaveCount(0)
})

test.describe('when the server cannot be reached', () => {
  test.use({ failures: [500] })

  test('the dialog stays, says so, and a second try works', async ({ page, api }) => {
    await page.goto('/profile')
    await expect(page.getByRole('heading', { name: 'Cách đăng nhập' })).toBeVisible()
    await page.getByRole('button', { name: 'Đăng xuất khỏi mọi thiết bị' }).click()
    api.down = true
    await agree(page, 'Đăng xuất')
    await expect(page.getByRole('dialog').getByRole('alert')).toContainText('Không kết nối được máy chủ.')
    api.down = false
    await agree(page, 'Đăng xuất')
    await expect(page.locator('.landing')).toBeVisible()
  })

  test('nothing waits forever: home and profile say what is missing', async ({ page, api }) => {
    api.down = true
    await page.goto('/')
    await expect(page.getByText('Chưa tải được tiến độ từ tài khoản.')).toBeVisible()
    await expect(page.locator('.skeleton')).toHaveCount(0)
    await page.goto('/profile')
    await expect(page.getByText('Chưa tải được phần này từ tài khoản.')).toBeVisible()
    api.down = false
    await page.getByRole('button', { name: 'Thử lại', exact: true }).click()
    await expect(page.getByRole('button', { name: 'Đổi mật khẩu' })).toBeVisible()
  })
})
