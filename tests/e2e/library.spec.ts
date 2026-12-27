import { agree, day, expect, seed, spoken, stored, test } from './fixtures'

test('dictionary: fast typing keeps every letter, details, back button', async ({ page }) => {
  await page.goto('/dictionary')
  const input = page.getByLabel('Tìm trong từ điển')
  await input.pressSequentially('nihao', { delay: 20 })
  await expect(input).toHaveValue('nihao')
  await expect(page.locator('.entry b').first()).toHaveText('你好')
  await input.fill('漂亮')
  await expect(page.locator('.entry-body')).toContainText('美丽') // synonym
  await expect(page.locator('.entry-body')).toContainText('难看') // antonym
  await page.getByRole('button', { name: 'Nghe phát âm' }).click()
  expect((await spoken(page)).at(-1)).toBe('漂亮')
  await input.fill('zzzzqq')
  await expect(page.getByText('Không tìm thấy từ nào.')).toBeVisible()
  await expect(page.getByRole('link', { name: 'CVDICT' })).toBeVisible() // the license requires this credit
})

test('free plan stops at 50 words', async ({ page }) => {
  const words = Array.from({ length: 50 }, (_, i) => ({ id: `w${i}`, pinyin: 'x', vi: 'x' }))
  await seed(page, { lists: [{ id: 'a', name: 'A', words }] })
  await page.goto('/dictionary?q=学习')
  await page.getByRole('button', { name: 'Lưu 学习 vào danh sách từ' }).click()
  await expect(page.getByRole('dialog')).toContainText('Nâng cấp Premium')
})

test('video with subtitles becomes a lesson and survives a reload', async ({ page }) => {
  await page.goto('/video')
  await page.getByRole('button', { name: /Thêm video/ }).click()
  const dialog = page.getByRole('dialog')
  await dialog.getByLabel('Link YouTube').fill('sai')
  await dialog.getByRole('button', { name: 'Thêm video' }).click()
  await expect(dialog.getByRole('alert')).toContainText('chưa đúng')
  await dialog.getByLabel('Link YouTube').fill('https://youtu.be/dQw4w9WgXcQ')
  await dialog.getByLabel(/Phụ đề/).fill('0:01 你好！\nXin chào!\n0:04 今天天气很好。')
  await dialog.getByRole('button', { name: 'Thêm video' }).click()
  await expect(page).toHaveURL(/\/dictation\/yt-dQw4w9WgXcQ$/)
  await page.goto('/shadowing/yt-dQw4w9WgXcQ')
  await expect(page.locator('.model-text')).toContainText('你好')
  await page.goto('/video')
  await page.locator('.own-video').getByRole('button', { name: /^Xóa/ }).click()
  await expect(page.getByRole('dialog')).toContainText('điểm luyện')
  await agree(page, 'Xóa video')
  await expect(page.locator('.own-video')).toHaveCount(0)
})

test('premium demo says no money is taken and can be turned off', async ({ page }) => {
  await page.goto('/premium')
  await page.getByRole('button', { name: '1 Năm' }).click()
  await page.getByRole('button', { name: 'Đăng Ký Ngay' }).click()
  await expect(page.getByRole('dialog')).toContainText('không thu tiền')
  await page.getByRole('button', { name: 'Kích hoạt thử' }).click()
  await expect(page.locator('.user-text')).toContainText('Premium')
  const days = ((await stored(page)).premiumUntil - Date.now()) / 864e5
  expect(days).toBeGreaterThan(363)
  expect(days).toBeLessThan(367)
  await page.getByRole('button', { name: 'Tắt Premium' }).click()
  await agree(page, 'Tắt Premium')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  expect((await stored(page)).premiumUntil).toBe(0)
})

test('leaderboard and stats use real practice time', async ({ page }) => {
  await seed(page, { checkins: [day()], minutes: { [day()]: { dictation: 150 } } })
  await page.goto('/leaderboard')
  await expect(page.locator('.podium .place-2')).toHaveClass(/is-me/)
  await page.getByRole('button', { name: 'Điểm' }).click()
  await expect(page.locator('.is-me')).toContainText('310 XP') // 150 min * 2 + 10 for the check-in
  await page.goto('/stats')
  await expect(page.locator('.stats')).toContainText('2h 30m')
  await expect(page.locator('.heat .heat-4')).toHaveCount(1)
  await page.locator('.heat .heat-4').hover()
  await expect(page.locator('.heat-foot')).toContainText('150')
})
