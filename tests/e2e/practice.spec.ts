import { expect, hear, listening, pause, seed, spoken, stored, test } from './fixtures'

const LESSON = 'animation-1'

test('dictation: feedback while typing, reveal, next sentence, saved score', async ({ page }) => {
  await page.goto('/dictation/daily-life-5') // 你明天有时间吗？
  const input = page.locator('.dictation-input')
  await expect(page.locator('.subs')).not.toContainText('你明天')

  await input.fill('fd')
  await expect(page.locator('.typed:not(.pending)')).toHaveText('fd') // wrong input shows at once
  await input.fill('n')
  await expect(page.locator('.typed.pending')).toHaveText('n')
  await input.fill('ni mingtian you')
  await expect(page.locator('.work-bar')).toContainText('4/7')

  await page.keyboard.press('Control')
  await expect.poll(() => spoken(page)).toHaveLength(1)
  await page.keyboard.press('Control+a')
  expect(await spoken(page)).toHaveLength(1) // only Ctrl on its own replays

  await input.fill('ni mingtian you shi')
  await page.keyboard.press('Alt+r')
  await input.fill('ni mingtian you shi ma')
  await expect(page.locator('.answer')).toContainText('86%') // one of seven characters was revealed
  await page.keyboard.press('Enter')
  await expect(page.locator('.nth')).toHaveText('#2')
  expect((await spoken(page)).at(-1)).toBe('我们去看电影，好吗？')
  expect((await stored(page)).dictation['daily-life-5'][0]).toBe(86)
})

test('shadowing: recording joined sentences gives each one a score', async ({ page }) => {
  await page.goto(`/shadowing/${LESSON}`)
  await hear(page, '森林里有一只小狮子他很喜欢唱个可是他一开口大家就都跑了')
  await page.locator('.chip-btn').click()
  const record = page.locator('.record-panel')
  await record.click()
  await expect(record).toHaveClass(/\bon\b/)
  await record.click()
  await expect(page.locator('.shadow-result')).toContainText('%')
  const scores = (await stored(page)).shadowing[LESSON]
  expect(scores[0]).toBeGreaterThan(90)
  expect(scores[0]).toBeLessThan(100)
  expect(scores[1]).toBe(100)

  await page.locator('.model-text button').first().click()
  await expect.poll(async () => (await spoken(page)).at(-1)).toBe('森林')
  await page.keyboard.press('ArrowRight')
  await expect(page.locator('.nth')).toHaveText('#3') // skips the joined pair
})

test('shadowing: silence and service errors', async ({ page }) => {
  await page.goto(`/shadowing/${LESSON}`)
  const record = page.locator('.record-panel')
  const take = async (heard: string) => {
    await hear(page, heard)
    await record.click()
    await expect(record).toHaveClass(/\bon\b/)
    await record.click()
  }
  await take('')
  await expect(page.locator('.shadow-result')).toContainText('Không nghe rõ')
  await take('ERR')
  await page.getByRole('button', { name: 'Tôi nói tốt rồi' }).click()
  expect((await stored(page)).shadowing[LESSON][0]).toBeNull() // null = self-assessed
})

test('shadowing: what is said after a pause counts too', async ({ page }) => {
  await page.clock.install()
  await page.goto('/shadowing/daily-life-5') // 你明天有时间吗？
  const record = page.locator('.record-panel')
  await record.click()
  await expect(record).toHaveClass(/\bon\b/)
  await pause(page, '你明天')
  await pause(page, '有')
  await hear(page, '时间吗')
  await record.click()
  await expect(page.locator('.shadow-result')).toContainText('100%')
})

test('shadowing: listening does not go on after a service error or on another page', async ({ page }) => {
  await page.clock.install()
  await page.goto('/shadowing')
  await page.locator('a[href="/shadowing/daily-life-5"]').first().click()
  const record = page.locator('.record-panel')
  await record.click()
  await expect(record).toHaveClass(/\bon\b/)
  await pause(page, 'ERR')
  expect(await listening(page)).toBe(false)
  await record.click()
  await expect(page.getByRole('button', { name: 'Tôi nói tốt rồi' })).toBeVisible()

  await record.click()
  await expect(record).toHaveClass(/\bon\b/)
  await pause(page, '你明天')
  expect(await listening(page)).toBe(true)
  await page.clock.runFor(5000) // long enough for another start
  await page.goBack()
  await expect(record).toHaveCount(0)
  await expect.poll(() => listening(page)).toBe(false)
})

test('lesson list: filter, favorite, switch mode', async ({ page }) => {
  await page.goto('/dictation')
  await page.getByRole('button', { name: /^Lưu:/ }).first().click()
  expect((await stored(page)).favorites).toHaveLength(1)
  await page.goto(`/shadowing/${LESSON}`)
  await page.locator(`.seg [href="/dictation/${LESSON}"]`).click()
  await expect(page.locator('.dictation-input')).toBeVisible()
})

test('the end of a lesson sums up and leads to the sentences still to pass, then to another lesson', async ({ page }) => {
  await seed(page, { dictation: { 'daily-life-5': { 0: 80, 1: 40, 2: 100, 3: 100 } } })
  await page.goto('/dictation/daily-life-5')
  await expect(page.locator('.nth')).toHaveText('#2')
  await page.locator('.line').last().click()
  await page.getByRole('button', { name: 'Hoàn thành' }).click()

  const finish = page.locator('.finish')
  await expect(finish).toContainText('Bạn đã đi hết bài')
  await expect(finish).toContainText('80%')
  await expect(finish).toContainText('3/5')
  await finish.getByRole('button', { name: 'Luyện 2 câu chưa đạt' }).click()

  await expect(page.locator('.nth')).toHaveText('#2')
  await page.locator('.dictation-input').fill('我们去看电影好吗')
  await page.keyboard.press('Enter')
  await expect(page.locator('.nth')).toHaveText('#5') // the passed ones in between are left out
  await page.locator('.dictation-input').fill('太好了明天见')
  await page.keyboard.press('Enter')
  await expect(finish).toContainText('Hoàn thành bài học!')
  await expect(finish).toContainText('5/5')
  await finish.getByRole('link', { name: 'Bài tiếp theo' }).click()
  await expect(page.locator('.dictation-input')).toBeVisible()
  await expect(page).not.toHaveURL(/daily-life-5/)
})

test('options stay chosen on this device', async ({ page }) => {
  await page.goto(`/dictation/${LESSON}`)
  await page.getByRole('button', { name: '1.25x' }).click()
  await page.getByRole('switch', { name: 'Ẩn dịch' }).click()
  await page.getByRole('button', { name: 'Video bên trái' }).click()
  await page.reload()
  await expect(page.getByRole('button', { name: '1.25x' })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('switch', { name: 'Ẩn dịch' })).toHaveAttribute('aria-checked', 'true')
  await expect(page.locator('.pp')).toHaveClass(/\bside\b/)
})
