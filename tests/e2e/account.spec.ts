import { readFile } from 'node:fs/promises'
import { expect, seed, stored, test } from './fixtures'

test('progress saved under the old Vietnamese ids is kept', async ({ page }) => {
  await seed(page, { favorites: ['hoat-hinh-1'], dictation: { 'giao-tiep-5': { 0: 86 } }, best: { 'trac-nghiem': 70 } })
  await page.goto('/games')
  await expect(page.locator('.sidebar')).toBeVisible()
  await expect.poll(() => stored(page)).toMatchObject({ favorites: ['animation-1'], dictation: { 'daily-life-5': { 0: 86 } }, best: { quiz: 70 } })
})

test('profile: edit, back up, erase, restore', async ({ page }) => {
  page.on('dialog', (d) => d.accept())
  await page.goto('/profile')
  await page.getByLabel('Tên', { exact: true }).fill('An')
  await page.getByRole('button', { name: 'Cập nhật' }).click()
  await expect(page.locator('.user-text')).toContainText('An Nguyen')
  const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Tải bản sao lưu' }).click()])
  const backup = { name: 'backup.json', mimeType: 'application/json', buffer: await readFile(await file.path()) }
  await page.getByRole('button', { name: 'Xóa toàn bộ dữ liệu' }).click()
  await expect(page.locator('.user-text')).toContainText('Richard')
  await page.getByLabel('Khôi phục từ file').setInputFiles(backup)
  await expect(page.locator('.user-text')).toContainText('An Nguyen')
  await page.getByLabel('Khôi phục từ file').setInputFiles({ ...backup, buffer: Buffer.from('{"a":1}') })
  await expect(page.getByText('File này không phải bản sao lưu của app.')).toBeVisible()
})

test('language and theme switch with real mouse movement', async ({ page }) => {
  test.slow() // reloads the page several times, close to the default limit on a busy machine
  await page.goto('/')
  const pick = async (menu: string, item: string) => {
    await page.locator('.user-button').click()
    const parent = page.locator('.user-menu').getByRole('button', { name: menu })
    await parent.hover()
    const target = page.locator('.submenu').getByRole('button', { name: item, exact: true })
    await expect(target).toBeVisible()
    // Straight diagonal path from the parent item: it crosses the neighboring items on the way
    const [a, b] = [(await parent.boundingBox())!, (await target.boundingBox())!]
    await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2)
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 15 })
    await page.mouse.down()
    await page.mouse.up()
  }
  await pick('Ngôn ngữ', 'CN Tiếng Trung')
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN')
  await expect(page.locator('h1')).toContainText('欢迎回来')
  await page.reload()
  await expect(page.locator('h1')).toContainText('欢迎回来')
  await pick('语言', 'VN 越南语')
  await expect(page.locator('h1')).toContainText('Chào mừng')
  await pick('Giao diện', 'Sáng')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
})

test('signing out keeps the data', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /NHẬN/ }).click()
  await page.locator('.user-button').click()
  await page.getByRole('button', { name: 'Đăng xuất' }).click()
  await expect(page.getByRole('heading', { name: 'Bạn đã đăng xuất' })).toBeVisible()
  await page.getByRole('button', { name: /Vào lại/ }).click()
  expect((await stored(page)).checkins).toHaveLength(1)
})
