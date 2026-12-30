import type { Page } from '@playwright/test'
import { BUILT_IN_LESSONS } from '@schinese/shared'
import { expect, expectNoOverflow, hear, LEARNER, seed, stored, test } from './fixtures'

// Lessons that staff have published, as learners meet them.

const ID = '00000000-0000-4000-8000-0000000000c1'
const OTHER = '00000000-0000-4000-8000-0000000000c2'
const LESSON = {
  title: '早上好', emoji: '🌅', category: 'shopping' as const, level: 7, source: 'Lan Trần', sourceUrl: 'https://example.com/lan', rights: 'permission' as const,
  sentences: [{ hanzi: '你好！', pinyin: ['nǐ', 'hǎo'], vi: 'Xin chào!' }, { hanzi: '再见。', pinyin: ['zài', 'jiàn'], vi: 'Tạm biệt.' }],
}
type Api = Parameters<Parameters<typeof test>[2]>[0]['api']
/** Lan writes it, and learners have it. */
const publish = (api: Api, id = ID, change: object = {}) => {
  const lan = api.admin.team.find((m) => m.first === 'Lan') ?? api.admin.join('lan@example.com', 'admin', 'Lan')
  api.admin.writeLesson(lan, id, { ...LESSON, ...change })
  return api.admin.publishLesson(id)
}
const card = (page: Page, name = LESSON.title) => page.locator('main .lesson').filter({ hasText: name })
const input = (page: Page) => page.locator('.dictation-input')

test('a published lesson stands in the libraries', async ({ page, api }) => {
  publish(api)
  api.admin.writeLesson(api.admin.team[0], OTHER, { ...LESSON, title: '草稿' })
  await page.goto('/shadowing')
  await expect(card(page)).toContainText('2 câu · Chưa bắt đầu')
  await expect(card(page, '草稿')).toHaveCount(0)
  await page.getByRole('button', { name: 'HSK 7-9' }).click()
  await expect(page.locator('main .lesson')).toHaveCount(1)
  await page.goto('/topics/shopping')
  await expect(card(page)).toBeVisible()
  await page.goto('/video')
  await expect(card(page).first()).toBeVisible() // among "Bài học mới"
})

test('a published lesson is practiced, saved and suggested like the others', async ({ page, api }) => {
  publish(api)
  await page.goto('/dictation')
  await card(page).getByRole('button', { name: /^Lưu/ }).click()
  await card(page).getByRole('link').click()
  await expect(page).toHaveURL(`/dictation/${ID}`)
  await expect(page.locator('.pp-hsk')).toHaveText('HSK7-9')
  await expect(page.locator('.subs').getByRole('link', { name: 'Lan Trần' })).toHaveAttribute('href', 'https://example.com/lan')
  await input(page).fill('ni hao')
  await page.keyboard.press('Enter')
  await expect(page.locator('.nth')).toHaveText('#2')
  await page.getByRole('navigation', { name: 'Chế độ luyện' }).getByRole('link', { name: 'Shadowing' }).click()
  await hear(page, '你好')
  const record = page.locator('.record-panel')
  await record.click()
  await expect(record).toHaveClass(/\bon\b/)
  await record.click()
  await expect(page.locator('.shadow-result')).toContainText('100%')
  expect(await stored(page)).toMatchObject({ dictation: { [ID]: { 0: 100 } }, shadowing: { [ID]: { 0: 100 } }, favorites: [ID] })

  await page.goto('/')
  await expect(page.locator('.next')).toContainText('đã xong 1/2 câu')
  await page.goto(`/lessons/${ID}`)
  await expect(page.locator('main')).toContainText('Nguồn: Lan Trần')
  await expect(page.locator('main')).not.toContainText('Bài mẫu')
})

test.describe('a lesson that is taken away', () => {
  test.use({ failures: [404] })

  test('disappears, keeps its scores and counts again when it comes back', async ({ page, api }) => {
    publish(api)
    await seed(page, { dictation: { [ID]: { 0: 90, 1: 100 } }, favorites: [ID] })
    await page.goto('/dictation')
    await expect(page.locator('.lib-stats')).toContainText('1 đã hoàn thành')
    api.admin.lessons[0].hidden = true
    // This page still shows it, but the sentences are gone
    await card(page).getByRole('link').click()
    await expect(page.getByRole('heading', { name: 'Không tìm thấy bài học' })).toBeVisible()
    await page.goto('/dictation')
    await expect(page.locator('.lib-stats')).toContainText('0 đã hoàn thành')
    await expect(card(page)).toHaveCount(0)
    expect(await stored(page)).toMatchObject({ dictation: { [ID]: { 0: 90, 1: 100 } }, favorites: [ID] })
    api.admin.lessons[0].hidden = false
    await page.reload()
    await expect(page.locator('.lib-stats')).toContainText('1 đã hoàn thành')
    await page.goto('/video')
    await expect(card(page).first()).toBeVisible()
  })
})

test('a lesson that said "Sắp có" is filled in: the saved star stays, and it counts', async ({ page, api }) => {
  await seed(page, { favorites: ['shopping-2'] })
  await page.goto('/lessons/shopping-2')
  await expect(page.getByText('Bài này sắp có')).toBeVisible()
  publish(api, 'shopping-2')
  await page.goto('/topics/shopping')
  await expect(page.locator('main .lesson').nth(1)).toContainText(LESSON.title)
  await expect(card(page).getByRole('button', { name: /^(Bỏ lưu|Lưu)/ })).toHaveAttribute('aria-pressed', 'true')
  await page.goto('/dictation/shopping-2')
  await input(page).fill('ni hao')
  await page.keyboard.press('Enter')
  await expect(page.locator('.nth')).toHaveText('#2')
  expect(await stored(page)).toMatchObject({ dictation: { 'shopping-2': { 0: 100 } }, favorites: ['shopping-2'] })
  await page.goto('/lessons/shopping-2')
  await expect(page.locator('main')).toContainText('Nguồn: Lan Trần')
})

test.describe('a corrected lesson of the app', () => {
  test.use({ failures: [500] })
  const ORIGINAL = '森林里有一只小狮子，他很喜欢唱歌。'

  test('replaces it with all scores, works without a connection, and gives way when it is restored', async ({ page, api }) => {
    const sentences = BUILT_IN_LESSONS['animation-1'].map(() => LESSON.sentences[0])
    publish(api, 'animation-1', { category: 'animation', sentences })
    const scores = { dictation: { 'animation-1': { 0: 90, 1: 100 } }, favorites: ['animation-1'] }
    await seed(page, scores)
    await page.goto('/topics/animation')
    await expect(card(page)).toHaveCount(1)
    await expect(page.locator('main .lesson').first()).toContainText(LESSON.title)
    await expect(card(page)).toContainText('Dictation 2/6')
    await expect(page.locator('main')).not.toContainText('小狮子学唱歌')
    await page.goto('/dictation/animation-1')
    await expect(page.locator('.subs')).toContainText('你好！')

    // Not opened before on this device, and no connection
    publish(api, 'animation-1', { category: 'animation', sentences, title: '早安' })
    await page.goto('/topics/animation')
    await expect(card(page, '早安')).toBeVisible()
    api.down = true
    await page.goto('/dictation/animation-1')
    await expect(page.locator('.nth')).toHaveText('#3')
    await expect(page.locator('.subs')).not.toContainText('你好！')

    api.down = false
    api.admin.lessons.length = 0
    await page.goto('/topics/animation')
    await expect(page.locator('main .lesson').first()).toContainText('小狮子学唱歌')
    await expect(page.locator('main .lesson').first()).toContainText('Dictation 2/6')
    await page.goto('/shadowing/animation-1')
    await expect(page.locator('main')).toContainText(ORIGINAL)
    expect(await stored(page)).toMatchObject(scores)
  })
})

test('an unknown address is named as such', async ({ page }) => {
  for (const path of [`/dictation/${ID}`, `/lessons/${ID}`, '/shadowing/nothing', '/lessons/nothing']) {
    await page.goto(path)
    await expect(page.getByRole('heading', { name: 'Không tìm thấy bài học' }), path).toBeVisible()
  }
})

test.describe('without a connection', () => {
  test.use({ failures: [500] })

  test('built-in lessons work, the list is remembered, and the rest says what it needs', async ({ page, api }) => {
    publish(api)
    await page.goto('/dictation')
    await expect(card(page)).toBeVisible()
    api.down = true
    await page.reload()
    await expect(card(page)).toBeVisible()
    await page.goto('/dictation/daily-life-5')
    await input(page).fill('ni mingtian you shijian ma')
    await expect(page.locator('.answer')).toContainText('100%')
    await page.goto(`/dictation/${ID}`)
    await expect(page.getByRole('alert')).toContainText('Bài này cần kết nối mạng trong lần mở đầu tiên.')
    // Neither can it say that this one does not exist
    await page.goto(`/dictation/${OTHER}`)
    await expect(page.getByRole('alert')).toContainText('Chưa tải được bài học')
    publish(api, OTHER, { title: '晚上好' })
    api.down = false
    await page.getByRole('button', { name: 'Thử lại' }).click()
    await expect(page.getByRole('heading', { name: '晚上好' })).toBeVisible()
    await expect(input(page)).toBeVisible()
  })
})

test('a correction arrives without disturbing somebody who practices', async ({ page, api }) => {
  publish(api)
  await page.goto(`/dictation/${ID}`)
  await input(page).fill('ni')
  publish(api, ID, { title: '早安', sentences: [{ ...LESSON.sentences[0], hanzi: '您好！', pinyin: ['nín', 'hǎo'] }, LESSON.sentences[1]] })
  const asked = page.waitForResponse('**/api/lessons')
  await page.evaluate(() => { const real = Date.now; Date.now = () => real() + 3_600_000; document.dispatchEvent(new Event('visibilitychange')) })
  await asked
  await expect(input(page)).toHaveValue('ni')
  await expect(page.getByRole('heading', { name: LESSON.title })).toBeVisible()
  await page.reload()
  await expect(page.getByRole('heading', { name: '早安' })).toBeVisible()
  await page.keyboard.press('Alt+r')
  await expect(page.locator('main')).toContainText('您')
})

test('scores of a published lesson show on a second device', async ({ page, api, openDevice }) => {
  publish(api)
  await page.goto(`/dictation/${ID}`)
  await input(page).fill('ni hao')
  await page.keyboard.press('Enter')
  await expect(page.locator('.nth')).toHaveText('#2')
  await expect.poll(() => api.data(LEARNER!).all('scores').length, { timeout: 15_000 }).toBe(1)
  const other = await openDevice()
  publish(other.api)
  await other.page.goto('/dictation')
  await expect(card(other.page)).toContainText('Dictation 1/2')
})

test('many lessons with long names fit on a phone', async ({ page, api }) => {
  for (let i = 0; i < 60; i++) publish(api, ID.replace('c1', String(10 + i)), { title: `${i}长长的标题`.repeat(12), source: 'x'.repeat(300) })
  await page.setViewportSize({ width: 375, height: 740 })
  await page.goto('/dictation')
  await expect(page.locator('main .lesson')).toHaveCount(74, { timeout: 15_000 })
  await expectNoOverflow(page)
  await page.goto(`/dictation/${ID.replace('c1', '10')}`)
  await expect(input(page)).toBeVisible()
  await expectNoOverflow(page)
})
