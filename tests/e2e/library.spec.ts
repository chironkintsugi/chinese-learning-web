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
  // Choosing a level neither sends the form nor lets Esc close the dialog
  const level = dialog.getByRole('button', { name: /^Cấp độ/ })
  await level.click()
  await page.keyboard.press('Escape')
  await expect(dialog.locator('.menu')).toHaveCount(0)
  await level.click()
  await dialog.getByRole('button', { name: 'HSK 5', exact: true }).click()
  await expect(level).toContainText('HSK 5')
  await dialog.getByLabel('Link YouTube').fill('https://youtu.be/dQw4w9WgXcQ')
  await dialog.getByLabel(/Phụ đề/).fill('0:01 你好！\nXin chào!\n0:04 今天天气很好。')
  await dialog.getByRole('button', { name: 'Thêm video' }).click()
  await expect(page).toHaveURL(/\/dictation\/yt-dQw4w9WgXcQ$/)
  expect((await stored(page)).videos[0].lesson.hsk).toBe(5)
  await page.goto('/shadowing/yt-dQw4w9WgXcQ')
  await expect(page.locator('.model-text')).toContainText('你好')
  await page.goto('/video')
  await page.locator('.own-video').getByRole('button', { name: /^Xóa/ }).click()
  await expect(page.getByRole('dialog')).toContainText('điểm luyện')
  await agree(page, 'Xóa video')
  await expect(page.locator('.own-video')).toHaveCount(0)
})

test('adding a video again keeps its subtitles', async ({ page }) => {
  const sentences = [{ hanzi: '你好！', pinyin: ['nǐ', 'hǎo'], vi: '', start: 1, end: 3 }]
  const lesson = { id: 'yt-dQw4w9WgXcQ', hsk: 5, minutes: 1, title: 'Bài cũ', youtubeId: 'dQw4w9WgXcQ', hanzi: '', emoji: '🎬', hue: 210, sentences }
  await seed(page, { videos: [{ id: 'dQw4w9WgXcQ', title: 'Bài cũ', lesson }] })
  await page.goto('/video')
  const again = async (title: string) => {
    await page.getByRole('button', { name: /Thêm video/ }).click()
    const dialog = page.getByRole('dialog')
    await dialog.getByLabel('Link YouTube').fill('https://youtu.be/dQw4w9WgXcQ')
    await expect(dialog.locator('.notice')).toContainText('Phụ đề cũ được giữ lại')
    await dialog.getByLabel(/Tên video/).fill(title)
    await dialog.getByRole('button', { name: 'Cập nhật video' }).click()
    await expect(dialog).toBeHidden()
    return (await stored(page)).videos
  }
  expect(await again('')).toMatchObject([{ title: 'Bài cũ', lesson }])
  expect(await again('Bài mới')).toMatchObject([{ title: 'Bài mới', lesson: { ...lesson, title: 'Bài mới' } }])
})

test('a video that cannot be played is read out instead', async ({ page }) => {
  await page.route(/youtube\.com\/iframe_api/, (r) => r.fulfill({
    contentType: 'text/javascript',
    body: 'window.YT = { Player: function (el, o) { setTimeout(() => o.events.onError({ data: 150 }), 50); this.destroy = () => {} } }; window.onYouTubeIframeAPIReady()',
  }))
  const sentences = [{ hanzi: '你好！', pinyin: ['nǐ', 'hǎo'], vi: '', start: 1, end: 3 }]
  await seed(page, { videos: [{ id: 'dQw4w9WgXcQ', title: 'A', lesson: { id: 'yt-dQw4w9WgXcQ', hsk: 1, minutes: 1, title: 'A', youtubeId: 'dQw4w9WgXcQ', hanzi: '', emoji: '🎬', hue: 210, sentences } }] })
  await page.goto('/dictation/yt-dQw4w9WgXcQ')
  await expect(page.locator('.error')).toContainText('giọng của máy')
  await page.getByRole('button', { name: 'Phát câu', exact: true }).click()
  await expect.poll(() => spoken(page)).toEqual(['你好！'])
})

test('Vietnamese without accents finds words', async ({ page }) => {
  await page.goto('/dictionary?from=vi')
  await page.getByLabel('Tìm trong từ điển').fill('bac si')
  await expect(page.locator('.entry').first()).toContainText('医生')
})

test('dictionary: the direction is chosen, kept in the address and suggested when it is the wrong one', async ({ page }) => {
  const input = page.getByLabel('Tìm trong từ điển')
  const direction = (name: string) => page.getByRole('group', { name: 'Chiều tra' }).getByRole('button', { name })
  const first = page.locator('.entry b').first()
  await page.goto('/dictionary')
  await expect(direction('Trung → Việt')).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.dict-intro li').first()).toHaveText('Tra bằng chữ Hán')
  await expect(page.locator('.dict-intro button')).toHaveCount(0) // notes, not filters

  // Switching right after typing loses nothing
  await input.fill('ban')
  await direction('Việt → Trung').click()
  await expect(page).toHaveURL('/dictionary?q=ban&from=vi')
  await expect(input).toHaveValue('ban')
  await input.fill('quả táo')
  await expect(first).toHaveText('苹果')
  await expect(page).toHaveURL(/from=vi/)
  await page.reload()
  await expect(direction('Việt → Trung')).toHaveAttribute('aria-pressed', 'true')
  await expect(first).toHaveText('苹果')

  await direction('Trung → Việt').click()
  await expect(page.getByText('Không tìm thấy từ nào.')).toBeVisible()
  await page.getByRole('button', { name: 'Tìm theo chiều Việt → Trung' }).click()
  await expect(first).toHaveText('苹果')

  // Words in an entry are Chinese
  await page.locator('.entry-body').getByRole('button', { name: '颗', exact: true }).click()
  await expect(direction('Trung → Việt')).toHaveAttribute('aria-pressed', 'true')
  await expect(first).toHaveText('颗')
  await expect(page).not.toHaveURL(/from=/)
})

test('dictionary: how the characters of a word are written', async ({ page }) => {
  await page.goto('/dictionary?q=学习')
  const entry = page.locator('.entry-body')
  await expect(entry.getByText('Nét 0/8')).toBeVisible({ timeout: 15_000 }) // the dictionary and the strokes load first
  await entry.getByRole('button', { name: 'Xem thứ tự nét' }).click()
  await entry.getByRole('group', { name: 'Chọn chữ để viết' }).getByRole('button', { name: '习' }).click()
  await expect(entry.getByText('Nét 0/3')).toBeVisible()
  await expect(page.getByRole('link', { name: 'Make Me a Hanzi' })).toBeVisible() // the license requires this credit
  await page.getByLabel('Tìm trong từ điển').fill('3C')
  await expect(page.locator('.entry b').first()).toHaveText('3C')
  await expect(entry).toBeVisible()
  await expect(page.locator('.pad')).toHaveCount(0)
  expect((await stored(page)).minutes ?? {}).toEqual({}) // looking something up is not practice
})

test('premium demo says no money is taken and can be turned off', async ({ page }) => {
  await page.goto('/premium')
  await expect(page.locator('.offer')).toContainText('Giá mẫu')
  await page.getByRole('button', { name: '1 Năm' }).click()
  await page.getByRole('button', { name: 'Dùng thử miễn phí' }).click()
  await expect(page.getByRole('dialog')).toContainText('không thu tiền')
  await page.getByRole('button', { name: 'Kích hoạt thử' }).click()
  await expect(page.locator('.user-text')).toContainText('Premium')
  await expect(page.locator('.sidebar .premium')).toHaveText('Premium đang bật')
  const days = ((await stored(page)).premiumUntil - Date.now()) / 864e5
  expect(days).toBeGreaterThan(363)
  expect(days).toBeLessThan(367)
  await page.getByRole('button', { name: 'Tắt Premium' }).click()
  await agree(page, 'Tắt Premium')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  expect((await stored(page)).premiumUntil).toBe(0)
})

test('lessons that cannot be practiced yet show only on request', async ({ page }) => {
  const sentences = [{ hanzi: '你好！', pinyin: ['nǐ', 'hǎo'], vi: '', start: 1, end: 3 }]
  const lesson = { id: 'yt-dQw4w9WgXcQ', hsk: 5, minutes: 1, title: 'Bài của tôi', youtubeId: 'dQw4w9WgXcQ', hanzi: '', emoji: '🎬', hue: 210, sentences }
  await seed(page, { favorites: ['shopping-3'], videos: [{ id: 'dQw4w9WgXcQ', title: 'Bài của tôi', lesson }] })
  await page.goto('/dictation')
  await expect(page.locator('.lesson').first()).toContainText('Bài của tôi')
  await expect(page.locator('.lesson.locked')).toHaveCount(1) // the favorite
  await page.getByRole('switch', { name: 'Hiện bài sắp có' }).click()
  await expect(page).toHaveURL(/soon=1/)
  await expect.poll(() => page.locator('.lesson.locked').count()).toBeGreaterThan(40)
  await page.goto('/topics/family')
  await expect(page.locator('.lesson')).toHaveCount(1)
  await page.getByRole('switch', { name: 'Hiện bài sắp có' }).click()
  await expect(page.locator('.lesson')).toHaveCount(5)
  await page.locator('.lesson a').nth(1).click()
  await expect(page.locator('.notice')).toContainText('sắp có')
  await page.locator('.lesson a').first().click()
  await expect(page).toHaveURL('/dictation/family-1')
})

test('the lessons are filtered by topic and level, and the filter stays in reach', async ({ page }) => {
  await page.goto('/dictation')
  const topic = page.getByRole('button', { name: 'Lọc theo chủ đề' })
  const menu = page.getByRole('group', { name: 'Lọc theo chủ đề' })
  await topic.click()
  await expect(menu.getByRole('button', { name: 'Tất cả chủ đề' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toHaveCount(0)
  await expect(topic).toBeFocused()
  await topic.click()
  await page.locator('.hero h1').click() // anywhere else closes it
  await expect(menu).toHaveCount(0)
  await topic.click()
  await menu.getByRole('button', { name: /^Giao tiếp đời sống/ }).click()
  await expect(topic).toContainText('Giao tiếp đời sống')
  await expect(page).toHaveURL(/topic=daily-life/)
  await expect(page.locator('.head h2')).toContainText('Giao tiếp đời sống')
  await expect(page.locator('.lesson')).toHaveCount(await page.locator('.count').innerText().then(Number))
  await page.goBack()
  await expect(topic).toContainText('Tất cả chủ đề')
  await page.getByRole('switch', { name: 'Hiện bài sắp có' }).click()
  await expect(page).toHaveURL(/soon=1/)
  await topic.click()
  await expect(menu.getByRole('button')).toHaveCount(14)
  await page.keyboard.press('ArrowDown')
  await expect(menu.getByRole('button').nth(1)).toBeFocused()
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: 'HSK 3', exact: true }).click()
  await expect(page).toHaveURL('/dictation?soon=1&hsk=3')
  await expect(page.locator('.lesson .hsk').first()).toHaveText('HSK 3')
  await expect.poll(() => page.locator('.lesson').count()).toBeGreaterThan(5)
  await page.mouse.move(800, 500)
  await page.mouse.wheel(0, 400)
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(200)
  await expect(topic).toBeInViewport({ ratio: 1 })
  await expect(page.locator('.hero')).not.toBeInViewport()
  // At most 65px of the screen
  expect((await page.locator('.lib-filters').boundingBox())!.height).toBeLessThanOrEqual(65)
})

test('leaderboard and stats use real practice time', async ({ page }) => {
  await seed(page, { checkins: [day()], minutes: { [day()]: { dictation: 150 } } })
  await page.goto('/leaderboard')
  await expect(page.locator('.podium .place-2')).toHaveClass(/is-me/)
  await expect(page.locator('.ranks')).toContainText('dữ liệu mẫu')
  await page.getByRole('button', { name: 'Điểm' }).click()
  await expect(page.locator('.is-me')).toContainText('310 XP') // 150 min * 2 + 10 for the check-in
  await page.goto('/stats')
  await expect(page.locator('.stats')).toContainText('2h 30m')
  await expect(page.locator('.heat .heat-4')).toHaveCount(1)
  await page.locator('.heat .heat-4').hover()
  await expect(page.locator('.heat-foot')).toContainText('150')
})

test('going back returns to the same place, and the tab names the page', async ({ page }) => {
  await page.goto('/dictation?soon=1')
  await expect(page).toHaveTitle('Luyện Dictation – SCHINESE')
  await expect(page.locator('.lesson').nth(30)).toBeAttached()
  await page.evaluate(() => window.scrollTo(0, 1200))
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(1200)
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))))
  await page.locator('.sidebar').getByRole('link', { name: 'Thống kê' }).click()
  await expect(page).toHaveTitle('Tiến trình học tập – SCHINESE')
  expect(await page.evaluate(() => scrollY)).toBe(0)
  await page.goBack()
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(1200)
})
