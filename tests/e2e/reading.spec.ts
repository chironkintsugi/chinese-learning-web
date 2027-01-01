import type { Page } from '@playwright/test'
import type { SaveArticle, TopicSlug } from '@schinese/shared'
import { day, expect, expectNoOverflow, seed, spoken, stored, test } from './fixtures'

const id = (n: number) => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`
const FIRST = { hanzi: '我们昨天去学校了。', pinyin: 'wǒ men zuó tiān qù xué xiào le'.split(' '), vi: 'Hôm qua chúng tôi đã đến trường.' }
const SECOND = { hanzi: '老师很高兴！', pinyin: 'lǎo shī hěn gāo xìng'.split(' '), vi: 'Cô giáo rất vui!' }
const THIRD = { hanzi: '孩子长大了。', pinyin: 'hái zi zhǎng dà le'.split(' '), vi: 'Đứa trẻ đã lớn.', para: true as const }

/** Articles of a colleague, whose name no learner may see. */
type Api = Parameters<Parameters<typeof test>[2]>[0]['api']
const publish = (api: Api, n: number, title: string, main: TopicSlug, level: number, more: Partial<SaveArticle> = {}) => {
  const lan = api.admin.team.find((m) => m.first === 'Lan') ?? api.admin.join('lan@example.com', 'editor', 'Lan')
  api.admin.write(lan, id(n), { title, topics: { main, more: [] }, level, levelBy: 'person', source: 'SCHINESE', rights: 'own', sentences: [FIRST, SECOND, THIRD], ...more })
  return api.admin.publish(id(n))
}
const cards = (page: Page) => page.locator('.lib-body .list-grid > li')
const toggle = (page: Page, name: string) => page.getByRole('switch', { name })
const word = (page: Page, name: string) => page.locator('.read-words button').filter({ hasText: name })

test('articles are found by level, topic and title, and the way back keeps the search', async ({ page, api }) => {
  publish(api, 1, '学校的一天', 'education', 1)
  publish(api, 2, '足球比赛', 'sports', 3)
  publish(api, 3, '学校运动会', 'sports', 3, { sentences: [{ ...FIRST, vi: '' }] })
  api.admin.write(api.admin.team[0], id(4), { title: '草稿' })
  await page.goto('/')
  await page.locator('.sidebar').getByRole('link', { name: 'Bài đọc' }).click()
  await expect(page).toHaveURL('/reading')
  await expect(cards(page)).toHaveCount(3)
  await expect(page.locator('main')).not.toContainText('草稿')
  await expect(page.locator('main')).not.toContainText('Lan')
  await expect(cards(page).filter({ hasText: '学校运动会' })).toContainText('Chưa dịch đủ')

  const levels = page.getByRole('group', { name: 'Lọc theo cấp độ' })
  await levels.getByRole('button', { name: 'HSK 3', exact: true }).click()
  await expect(cards(page)).toHaveCount(2)
  await page.getByRole('button', { name: /^Lọc theo chủ đề/ }).click()
  await page.getByRole('group', { name: 'Lọc theo chủ đề' }).getByRole('button', { name: /Thể thao.*2/ }).click()
  await page.getByLabel('Tìm theo tiêu đề').fill('学校')
  await expect(cards(page)).toHaveCount(1)
  await expect(page).toHaveURL(/hsk=3/)
  const address = page.url()
  await cards(page).getByRole('link').click()
  await expect(page.getByRole('heading', { level: 1, name: '学校运动会' })).toBeVisible()
  await expect(page).toHaveTitle(/^学校运动会/)
  await page.getByRole('link', { name: 'Tất cả bài đọc' }).click()
  await expect(page).toHaveURL(address)
  await expect(page.getByLabel('Tìm theo tiêu đề')).toHaveValue('学校')

  await page.getByLabel('Tìm theo tiêu đề').fill('没有')
  await expect(page.getByText('Không có bài nào khớp với bộ lọc.')).toBeVisible()
  await page.getByRole('button', { name: 'Xóa bộ lọc' }).click()
  await expect(cards(page)).toHaveCount(3)
  await expect(page).toHaveURL('/reading')
  await expect(page.getByLabel('Tìm theo tiêu đề')).toHaveValue('')
})

test('a long list comes in parts, an empty one says so', async ({ page, api }) => {
  await page.goto('/reading')
  await expect(page.getByText('Chưa có bài đọc nào. Hãy quay lại sau nhé.')).toBeVisible()
  for (let i = 0; i < 30; i++) publish(api, i, `第${i}`, 'food', 1)
  await page.reload()
  await expect(cards(page)).toHaveCount(24)
  await page.getByRole('button', { name: 'Xem thêm' }).click()
  await expect(cards(page)).toHaveCount(30)
})

test('a learner reads with pinyin and translation, looks a word up, hears it and saves it', async ({ page, api }) => {
  publish(api, 1, '下一篇', 'food', 2)
  publish(api, 2, '学校的一天', 'education', 1, { sourceUrl: 'https://example.com' })
  await page.goto(`/reading/${id(2)}`)
  await expect(page.locator('.read-para')).toHaveCount(2)
  await expect(page.locator('main')).not.toContainText('Lan')
  await expect(page.getByRole('link', { name: 'SCHINESE', exact: true })).toHaveAttribute('href', 'https://example.com')

  // Both choices stay on this device
  await expect(word(page, '学校')).toContainText('xuéxiào')
  await expect(page.getByText(FIRST.vi)).toHaveCount(0)
  await toggle(page, 'Phiên âm').click()
  await toggle(page, 'Dịch').click()
  await expect(page.getByText(FIRST.vi)).toBeVisible()
  await page.reload()
  await expect(page.getByText(FIRST.vi)).toBeVisible()
  await expect(word(page, '学校')).toHaveText('学校')

  await word(page, '学校').click()
  const lookup = page.locator('.read-lookup')
  await expect(lookup).toContainText('xuéxiào')
  await expect(lookup).toContainText('trường')
  await expect(word(page, '学校')).toHaveAttribute('aria-pressed', 'true')
  await expect.poll(() => spoken(page)).toContain('学校')
  await lookup.getByRole('button', { name: 'Lưu 学校 vào danh sách từ' }).click()
  await page.getByLabel('Tên danh sách mới').fill('Đọc')
  await page.getByRole('button', { name: 'Tạo và lưu' }).click()
  await expect.poll(async () => (await stored(page)).lists?.[0]?.words[0]).toMatchObject({ id: '学校' })
  await page.keyboard.press('Escape')
  await expect(lookup.getByRole('link', { name: 'Từ điển' })).toHaveAttribute('href', `/dictionary?q=${encodeURIComponent('学校')}`)
  await lookup.getByRole('button', { name: 'Đóng' }).click()
  await expect(lookup).toHaveCount(0)

  await page.getByRole('button', { name: 'Nghe câu 2' }).click()
  await expect.poll(() => spoken(page)).toContain(SECOND.hanzi)

  await page.locator('.read-next').getByRole('link', { name: /下一篇/ }).click()
  await expect(page.getByRole('heading', { level: 1, name: '下一篇' })).toBeVisible()
})

test('an article is marked as read, found by that, and known on another device', async ({ page, api, openDevice }) => {
  const { page: other, api: otherApi } = await openDevice()
  for (const a of [api, otherApi]) {
    publish(a, 1, '学校的一天', 'education', 1)
    publish(a, 2, '足球比赛', 'sports', 3)
  }
  await page.goto(`/reading/${id(1)}`)
  await page.getByRole('button', { name: 'Đánh dấu đã đọc' }).click()
  await expect(page.locator('.read-end')).toContainText('Đã đọc')
  // At once, before the server has heard of it
  await page.getByRole('link', { name: 'Tất cả bài đọc' }).click()
  await expect(cards(page).filter({ hasText: '学校的一天' })).toContainText('Đã đọc')
  const choose = async (p: Page, name: string) => {
    await p.getByRole('button', { name: /^Lọc theo đã đọc hay chưa/ }).click()
    await p.getByRole('group', { name: 'Lọc theo đã đọc hay chưa' }).getByRole('button', { name, exact: true }).click()
  }
  await choose(page, 'Chưa đọc')
  await expect(page).toHaveURL('/reading?read=no')
  await expect(cards(page)).toHaveText([/足球比赛/])
  await choose(page, 'Đã đọc')
  await expect(cards(page)).toHaveText([/学校的一天/])

  await other.goto('/reading?read=yes')
  await expect(cards(other)).toHaveText([/学校的一天.*Đã đọc/])
  await cards(other).getByRole('link').click()
  await other.getByRole('button', { name: 'Bỏ đánh dấu đã đọc' }).click()
  await expect(other.getByRole('button', { name: 'Đánh dấu đã đọc', exact: true })).toBeVisible()
  await expect.poll(() => api.data().all('reads')).toMatchObject([{ article: id(1), deleted: true }])

  await Promise.all([page.waitForResponse('**/api/sync'), page.reload()])
  await expect(page.getByText('Không có bài nào khớp với bộ lọc.')).toBeVisible()
  await page.getByRole('button', { name: 'Xóa bộ lọc' }).click()
  await expect(cards(page)).toHaveCount(2)
  await expect(page.locator('.lib-body')).not.toContainText('Đã đọc')
})

test('reading time counts as practice, but not a glance or an empty chair', async ({ page, api }) => {
  publish(api, 1, '学校的一天', 'education', 1)
  await page.clock.install()
  const minutes = async () => (await stored(page)).minutes?.[day()]?.reading ?? 0
  await page.goto(`/reading/${id(1)}`)
  await expect(page.getByRole('heading', { level: 1, name: '学校的一天' })).toBeVisible()
  await page.clock.runFor(6000)
  await page.getByRole('link', { name: 'Tất cả bài đọc' }).click()
  await expect(cards(page)).toHaveCount(1)
  expect(await minutes()).toBe(0)

  await cards(page).getByRole('link').click()
  await expect(page.getByRole('heading', { level: 1, name: '学校的一天' })).toBeVisible()
  await page.clock.runFor(45_000)
  await expect.poll(minutes).toBeCloseTo(0.5, 1)
  await page.clock.runFor(20 * 60_000) // nobody has moved for a long time
  await expect.poll(minutes).toBeGreaterThan(1.4)
  expect(await minutes()).toBeLessThan(2.2)
  await page.mouse.move(300, 300)
  await page.clock.runFor(20_000)
  const before = await minutes()
  await page.getByRole('link', { name: 'Tất cả bài đọc' }).click() // the rest is saved when leaving
  await expect.poll(minutes).toBeGreaterThan(before + 0.2)
  await expect.poll(async () => { await page.clock.runFor(1000); return api.data().all('minutes') }).toMatchObject([{ skill: 'reading' }])
})

test.describe('without a Mandarin voice', () => {
  test.use({ voices: [] })
  test('the text stays, and the page says why nothing is heard', async ({ page, api }) => {
    publish(api, 1, '学校的一天', 'education', 1)
    await page.goto(`/reading/${id(1)}`)
    await expect(page.getByText('Máy chưa có giọng đọc tiếng Trung nên bạn chỉ thấy chữ.')).toBeVisible()
    await expect(page.getByRole('button', { name: /^Nghe câu/ })).toHaveCount(0)
    await word(page, '学校').click()
    await expect(page.locator('.read-lookup')).toContainText('trường')
    expect(await spoken(page)).toEqual([])
  })
})

test.describe('with an answer of the server that is an error', () => {
  test.use({ failures: [404, 500] })
  test('an article that is gone, and a server that does not answer', async ({ page, api }) => {
    publish(api, 1, '学校的一天', 'education', 1).archived = true
    await page.goto(`/reading/${id(1)}`)
    await expect(page.getByRole('heading', { name: 'Không tìm thấy bài đọc' })).toBeVisible()
    await page.goto('/reading')
    api.admin.articles[0].archived = false
    api.down = true
    await page.reload()
    await expect(page.getByRole('alert')).toContainText('Chưa tải được bài đọc')
    api.down = false
    await page.getByRole('button', { name: 'Thử lại' }).click()
    await expect(cards(page)).toHaveCount(1)
  })
})

test('on a phone the word that was tapped is explained above the menu', async ({ page, api }) => {
  publish(api, 1, '学校的一天', 'education', 1, { sentences: Array.from({ length: 60 }, (_, i) => ({ ...(i % 2 ? SECOND : FIRST), ...(i % 5 ? {} : { para: true as const }) })) })
  await page.setViewportSize({ width: 375, height: 740 })
  await seed(page, {}, { lang: 'zh' })
  await page.goto(`/reading/${id(1)}`)
  await expect(page.getByRole('button', { name: '播放第 1 句' })).toBeVisible()
  await word(page, '老师').first().click()
  const bottom = async () => {
    const [lookup, nav] = await Promise.all(['.read-lookup', '.bottom-nav'].map((s) => page.locator(s).boundingBox()))
    return !!lookup && !!nav && lookup.y >= 0 && lookup.y + lookup.height <= nav.y
  }
  await expect.poll(bottom).toBe(true)
  await expectNoOverflow(page)
})
