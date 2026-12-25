import type { Page } from '@playwright/test'
import { day, expect, seed, stored, test } from './fixtures'

const word = (id: string) => ({ id, pinyin: 'ài', vi: 'yêu' })
/** Reloading syncs at once; otherwise a change waits two seconds. */
const syncs = async (page: Page, path = '/') => {
  await Promise.all([page.waitForResponse('**/api/sync'), page.goto(path)])
}
const pending = (page: Page) => page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('clw:sync')!).pending).length)

for (const first of ['A', 'B']) {
  test(`two browsers with different progress end with both, ${first} first`, async ({ page, openDevice }) => {
    const { page: other } = await openDevice()
    await seed(page, { checkins: [day(-1)], minutes: { [day()]: { vocab: 5 } }, best: { quiz: 70 }, lists: [{ id: '1', name: 'Du lịch', words: [word('爱'), word('好')] }], dictation: { 'animation-1': { 0: 90, 1: 40 } } })
    await seed(other, { checkins: [day()], minutes: { [day()]: { vocab: 5 } }, best: { quiz: 50, matching: 9 }, favorites: ['hoat-hinh-1'], dictation: { 'animation-1': { 0: 60, 1: null } } })
    const [a, b] = first === 'A' ? [page, other] : [other, page]
    for (const p of [a, b, a, b, a]) await syncs(p) // more often than needed: minutes must not grow
    for (const p of [a, b]) {
      await expect.poll(async () => (await stored(p)).checkins?.length).toBe(2)
      expect(await stored(p)).toMatchObject({
        minutes: { [day()]: { vocab: 10 } }, best: { quiz: 70, matching: 9 }, favorites: ['animation-1'], dictation: { 'animation-1': { 0: 90, 1: null } },
        lists: [{ id: '1', name: 'Du lịch', words: [{ id: '爱' }, { id: '好' }] }],
      })
    }
  })
}

test('a word deleted in one browser disappears from another that was offline', async ({ page, openDevice }) => {
  page.on('dialog', (d) => d.accept())
  const { page: other } = await openDevice()
  await seed(page, { lists: [{ id: '1', name: 'Du lịch', words: [word('爱'), word('好')] }] })
  await syncs(page, '/word-lists/1')
  await syncs(other, '/word-lists/1')
  await expect(other.getByRole('button', { name: 'Bỏ 爱 khỏi danh sách' })).toBeVisible()
  await other.context().setOffline(true)

  await Promise.all([page.waitForResponse('**/api/sync'), page.getByRole('button', { name: 'Bỏ 爱 khỏi danh sách' }).click()])
  await other.context().setOffline(false) // the app notices by itself
  await expect(other.getByRole('button', { name: 'Bỏ 爱 khỏi danh sách' })).toHaveCount(0)
  await expect(other.getByRole('button', { name: 'Bỏ 好 khỏi danh sách' })).toBeVisible()
})

test('a change is sent by itself, and at once when the tab is hidden', async ({ page, api }) => {
  await syncs(page, '/dictation')
  await page.getByRole('button', { name: /Lưu|yêu thích/ }).first().click()
  await expect.poll(() => api.data().all('favorites')).toHaveLength(1)
  await expect.poll(() => pending(page)).toBe(0)
  const before = api.calls.length
  await page.getByRole('button', { name: /Lưu|yêu thích/ }).nth(1).click()
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { value: true, configurable: true })
    document.dispatchEvent(new Event('visibilitychange'))
  })
  await expect.poll(() => api.calls.length, { timeout: 1000 }).toBe(before + 1)
})

test('two tabs of one browser do not overwrite each other', async ({ page, api, context }) => {
  await seed(page, { checkins: [day(-1)] })
  await syncs(page, '/')
  await expect.poll(() => pending(page)).toBe(0)
  const tab = await context.newPage()
  await tab.route('**/blank', (r) => r.fulfill({ contentType: 'text/html', body: '' }))
  await tab.goto('/blank') // same storage without a second app
  await tab.evaluate(() => {
    const [state, sync] = ['chinese-learning-web:v1', 'clw:sync'].map((k) => JSON.parse(localStorage.getItem(k)!))
    localStorage.setItem('chinese-learning-web:v1', JSON.stringify({ ...state, best: { quiz: 33 } }))
    localStorage.setItem('clw:sync', JSON.stringify({ ...sync, pending: { 'best\tquiz': 1 } }))
  })
  await expect.poll(() => api.data().all('best')).toEqual([{ game: 'quiz', score: 33 }])
  expect((await stored(page)).checkins).toEqual([day(-1)])
})

test.describe('when the connection breaks', () => {
  test.use({ failures: [401, 409, 500] })

  test('nothing is lost and nothing is counted twice', async ({ page, api, openDevice }) => {
    await seed(page, { minutes: { [day()]: { vocab: 5 } }, best: { quiz: 70 } })
    // The server takes the data over, but its answer never arrives
    let lost = 0
    await page.route('**/api/sync', async (route) => {
      if (lost++) return route.fallback()
      api.data().sync(route.request().postDataJSON())
      await route.fulfill({ status: 500, body: '' })
    })
    await page.goto('/')
    await expect.poll(() => lost).toBe(1)
    expect(await pending(page)).toBeGreaterThan(0)
    await syncs(page)
    await expect.poll(() => pending(page)).toBe(0)
    const { page: other } = await openDevice()
    await syncs(other)
    await expect.poll(async () => stored(other)).toMatchObject({ minutes: { [day()]: { vocab: 5 } }, best: { quiz: 70 } })
    await syncs(page)
    expect((await stored(page)).minutes).toEqual({ [day()]: { vocab: 5 } })
  })

  test('another account gets nothing from the first, whose unsent changes wait', async ({ page, api }) => {
    await seed(page, { checkins: [day()] })
    await syncs(page)
    await expect.poll(() => pending(page)).toBe(0)
    api.accounts.set('binh@example.com', '0123456789')
    // The session ends, and there is one more change that cannot be sent any more
    api.session = null
    await page.evaluate(() => {
      const [state, sync] = ['chinese-learning-web:v1', 'clw:sync'].map((k) => JSON.parse(localStorage.getItem(k)!))
      localStorage.setItem('chinese-learning-web:v1', JSON.stringify({ ...state, best: { quiz: 33 } }))
      localStorage.setItem('clw:sync', JSON.stringify({ ...sync, pending: { 'best\tquiz': 1 } }))
    })
    const signIn = async (email: string, password: string) => {
      await page.goto('/login')
      await page.getByLabel('Email').fill(email)
      await page.getByRole('textbox', { name: 'Mật khẩu' }).fill(password)
      await Promise.all([page.waitForResponse('**/api/sync'), page.getByRole('button', { name: 'Đăng nhập' }).click()])
    }
    await page.reload()
    await expect(page.locator('.landing')).toBeVisible()
    await signIn('binh@example.com', '0123456789')
    await expect.poll(() => stored(page)).toMatchObject({ checkins: [], best: {} })
    expect([api.data('binh@example.com').all('checkins'), api.data('binh@example.com').all('best')]).toEqual([[], []])

    await page.locator('.user-button').click()
    await page.getByRole('button', { name: 'Đăng xuất', exact: true }).click()
    await expect(page.locator('.landing')).toBeVisible()
    await signIn('learner@example.com', 'password of the learner')
    await expect.poll(() => stored(page)).toMatchObject({ checkins: [day()], best: { quiz: 33 } })
    await expect.poll(() => api.data().all('best')).toEqual([{ game: 'quiz', score: 33 }])
  })
})
