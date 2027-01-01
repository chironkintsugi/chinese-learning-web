import type { Page } from '@playwright/test'
import { agree, day, eraseAll, expect, seed, signOut, stored, test } from './fixtures'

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

test('a restored backup replaces the account and what other browsers have', async ({ page, openDevice }) => {
  await seed(page, { checkins: [day(-1)], best: { quiz: 70 } })
  await syncs(page, '/profile')
  await expect.poll(() => pending(page)).toBe(0)
  const backup = JSON.stringify({ checkins: [day(-2)], favorites: ['hoat-hinh-1'], minutes: { [day()]: { vocab: 5 } }, profile: { first: 'Old', last: '', email: '', avatar: '' } })
  await page.getByLabel('Khôi phục từ file').setInputFiles({ name: 'backup.json', mimeType: 'application/json', buffer: Buffer.from(backup) })
  await agree(page, 'Thay dữ liệu')
  await expect(page.getByText('Đã khôi phục dữ liệu.')).toBeVisible()
  await expect.poll(() => pending(page)).toBe(0)
  const { page: other } = await openDevice()
  await syncs(other)
  for (const p of [page, other]) {
    await expect.poll(() => stored(p)).toMatchObject({ checkins: [day(-2)], favorites: ['animation-1'], minutes: { [day()]: { vocab: 5 } } })
    expect((await stored(p)).best).toEqual({})
    expect((await stored(p)).profile.first).toBe('')
  }
})

test('signing out empties the browser, also in another tab, and the next person finds nothing', async ({ page, api, context }) => {
  await seed(page, { checkins: [day()], best: { quiz: 70 } })
  await syncs(page)
  await expect.poll(() => pending(page)).toBe(0)
  const tab = await context.newPage()
  await tab.route('**/blank', (r) => r.fulfill({ contentType: 'text/html', body: '' }))
  await tab.goto('/blank') // same storage without a second app
  await tab.evaluate(() => {
    const events: (string | null)[] = []
    addEventListener('storage', (e) => { if (e.newValue === null) events.push(e.key) })
    Object.assign(window, { events })
  })
  // Changed a moment ago: signing out sends it first
  await page.goto('/dictation')
  await page.getByRole('button', { name: /Lưu|yêu thích/ }).first().click()
  await page.locator('.user-button').click()
  await signOut(page)
  await expect(page.locator('.landing')).toBeVisible()
  expect(api.data().all('favorites')).toHaveLength(1)
  expect(await tab.evaluate(() => (window as unknown as { events: string[] }).events)).toContain('clw:sync')
  const saved = await page.evaluate(() => JSON.stringify(localStorage))
  for (const trace of [day(), 'learner@example.com', '000000000001', 'quiz']) expect(saved).not.toContain(trace)

  api.accounts.set('binh@example.com', '0123456789')
  await page.goto('/login')
  await page.getByLabel('Email').fill('binh@example.com')
  await page.getByRole('textbox', { name: 'Mật khẩu' }).fill('0123456789')
  await Promise.all([page.waitForResponse('**/api/sync'), page.getByRole('button', { name: 'Đăng nhập' }).click()])
  await expect(page.locator('.sidebar')).toBeVisible()
  expect(await stored(page)).toMatchObject({ checkins: [], favorites: [], best: {} })
  expect([api.data('binh@example.com').all('checkins'), api.data('binh@example.com').all('favorites')]).toEqual([[], []])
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

test('after an update nothing is missing, and tabs from before it reload', async ({ page, api, context }) => {
  const article = '00000000-0000-4000-8000-00000000000a'
  // Another device has already used the new version
  api.data().put('reads', { article, updatedAt: 5, deleted: false })
  api.data().put('minutes', { day: day(), skill: 'reading', minutes: 7 })
  await syncs(page)
  await expect.poll(() => pending(page)).toBe(0)

  const tab = await context.newPage()
  for (const p of [page, tab]) { // same storage without the app
    await p.route('**/blank', (r) => r.fulfill({ contentType: 'text/html', body: '' }))
    await p.goto('/blank')
  }
  await tab.evaluate((today) => {
    // As an older version leaves it: it has seen the rev, but not what it did not know. One change is not sent yet
    const [state, sync] = ['chinese-learning-web:v1', 'clw:sync'].map((k) => JSON.parse(localStorage.getItem(k)!))
    const { reads: _, ...older } = state
    localStorage.setItem('chinese-learning-web:v1', JSON.stringify({ ...older, checkins: [today], minutes: {} }))
    localStorage.setItem('clw:sync', JSON.stringify({ ...sync, pending: { [`checkins\t${today}`]: 1 } }))
    // What those versions react to
    const events: (string | null)[] = []
    addEventListener('storage', (e) => { if (e.key === 'clw:sync' && e.newValue === null) events.push(e.key) })
    Object.assign(window, { events })
  }, day())
  const removed = () => tab.evaluate(() => (window as unknown as { events: string[] }).events.length)
  await syncs(page)
  await expect.poll(() => stored(page)).toMatchObject({ reads: { [article]: 5 }, minutes: { [day()]: { reading: 7 } }, checkins: [day()] })
  await expect.poll(() => api.data().all('checkins')).toEqual([{ day: day() }])
  await expect.poll(removed).toBeGreaterThan(0)
  // Only once: tabs of this version do not make each other reload
  const before = await removed()
  await syncs(page)
  expect(await removed()).toBe(before)
})

/** Leaves no room in localStorage, not even for one more character. */
const fillStorage = (page: Page) => page.evaluate(() => {
  let text = ''
  for (let size = 4_000_000; size >= 1; size = Math.floor(size / 2)) {
    for (;;) {
      try {
        localStorage.setItem('filler', text + 'x'.repeat(size))
        text += 'x'.repeat(size)
      } catch { break }
    }
  }
})

test('with a full browser storage the app goes on, says so, and finds everything again after a reload', async ({ page, api }) => {
  await seed(page, { minutes: { [day()]: { vocab: 5 } } })
  await syncs(page, '/dictation')
  await expect.poll(() => pending(page)).toBe(0)
  await fillStorage(page)
  await page.getByRole('button', { name: /Lưu|yêu thích/ }).first().click()
  await expect.poll(() => api.data().all('favorites')).toHaveLength(1)
  await page.locator('.user-button').click()
  await page.getByRole('link', { name: 'Hồ sơ' }).click()
  await expect(page.getByText('Đã đồng bộ với tài khoản.')).toBeVisible()
  await expect(page.getByRole('alert')).toContainText('Trình duyệt không còn chỗ')
  expect((await stored(page)).favorites).toEqual([])

  await page.evaluate(() => localStorage.removeItem('filler'))
  await syncs(page, '/profile')
  await expect.poll(() => stored(page)).toMatchObject({ favorites: [expect.any(String)], minutes: { [day()]: { vocab: 5 } } })
  await expect(page.getByRole('alert')).toHaveCount(0)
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

  test('erasing in one browser empties another that was offline with unsent changes', async ({ page, api, openDevice }) => {
    const { page: other } = await openDevice()
    await seed(page, { checkins: [day(-1)], best: { quiz: 70 } })
    await syncs(page, '/profile')
    await syncs(other, '/dictation')
    await expect.poll(async () => (await stored(other)).checkins).toEqual([day(-1)])
    await other.context().setOffline(true)
    await other.getByRole('button', { name: /Lưu|yêu thích/ }).first().click()
    await expect.poll(() => pending(other)).toBe(1)

    await eraseAll(page)
    await expect(page.getByText('Đã xóa dữ liệu học tập.')).toBeVisible()
    await other.context().setOffline(false)
    await expect.poll(() => stored(other)).toMatchObject({ checkins: [], best: {}, favorites: [] })
    await syncs(page)
    expect([api.data().all('checkins'), api.data().all('favorites')]).toEqual([[], []])
    // Both go on as usual
    await other.getByRole('button', { name: /Lưu|yêu thích/ }).first().click()
    await expect.poll(() => api.data().all('favorites')).toHaveLength(1)
    await syncs(page)
    await expect.poll(async () => (await stored(page)).favorites).toHaveLength(1)
  })

  test('a device emptied by an erase elsewhere says why, but not after erasing here', async ({ page, api }) => {
    await seed(page, { checkins: [day(-1)] })
    await syncs(page, '/profile')
    await expect.poll(() => pending(page)).toBe(0)
    api.data().erase()
    await syncs(page, '/profile')
    const why = page.getByText(/dữ liệu học ở đây đã được thay/)
    await expect(why).toBeVisible()
    await eraseAll(page)
    await expect(why).toHaveCount(0)
    await expect(page.getByText('Đã đồng bộ với tài khoản.')).toBeVisible()
  })

  test('the server stops in the middle of practice: nothing is disturbed, and the changes arrive by themselves', async ({ page, api }) => {
    await syncs(page, '/dictation')
    await expect.poll(() => pending(page)).toBe(0)
    api.down = true
    const save = page.getByRole('button', { name: /Lưu|yêu thích/ })
    await save.first().click()
    await expect.poll(() => api.calls.at(-1)).toBe('POST /sync')
    await save.nth(1).click()
    await page.locator('.sidebar').getByRole('link', { name: 'Từ vựng' }).click()
    await expect(page.locator('h1')).toBeVisible()
    await page.locator('.user-button').click()
    await page.getByRole('link', { name: 'Hồ sơ' }).click()
    await expect(page.getByText('Chưa đồng bộ được với tài khoản.')).toBeVisible()
    await page.getByRole('button', { name: 'Thử lại ngay' }).click()
    await expect(page.getByRole('button', { name: 'Thử lại ngay' })).toBeEnabled()
    api.down = false
    await expect(page.getByText('Đã đồng bộ với tài khoản.')).toBeVisible({ timeout: 25_000 })
    expect(api.data().all('favorites')).toHaveLength(2)
    expect(await pending(page)).toBe(0)
  })

  test('the app opened while the server is stopped connects by itself later', async ({ page, api }) => {
    await seed(page, { checkins: [day()] })
    api.down = true
    await page.goto('/profile')
    await expect(page.getByText('Chưa đồng bộ được với tài khoản.')).toBeVisible()
    api.down = false
    await expect(page.getByText('Đã đồng bộ với tài khoản.')).toBeVisible({ timeout: 25_000 })
    expect(api.data().all('checkins')).toEqual([{ day: day() }])
  })

  test('a session that ends during practice asks to sign in, returns to the page and sends what was pending', async ({ page, api }) => {
    await syncs(page, '/dictation')
    await expect.poll(() => pending(page)).toBe(0)
    api.session = null
    await page.getByRole('button', { name: /Lưu|yêu thích/ }).first().click()
    await expect(page).toHaveURL('/login')
    await expect(page.getByText('Phiên đăng nhập đã hết.')).toBeVisible()
    expect(await pending(page)).toBe(1)
    await page.getByLabel('Email').fill('learner@example.com')
    await page.getByRole('textbox', { name: 'Mật khẩu' }).fill('password of the learner')
    await page.getByRole('button', { name: 'Đăng nhập' }).click()
    await expect(page).toHaveURL('/dictation')
    await expect.poll(() => api.data().all('favorites')).toHaveLength(1)
    await expect.poll(() => pending(page)).toBe(0)
  })

  test('erasing and restoring change nothing while the server cannot be reached', async ({ page, api }) => {
    await seed(page, { checkins: [day()] })
    await syncs(page, '/profile')
    await expect.poll(() => pending(page)).toBe(0)
    api.down = true
    await eraseAll(page)
    await expect(page.getByText('Không kết nối được máy chủ.')).toBeVisible()
    await agree(page, 'Huỷ')
    await page.getByLabel('Khôi phục từ file').setInputFiles({ name: 'b.json', mimeType: 'application/json', buffer: Buffer.from('{"checkins":[]}') })
    await agree(page, 'Thay dữ liệu')
    await expect.poll(() => api.calls.filter((c) => c === 'DELETE /me/data').length).toBe(2)
    await expect(page.getByText('Không kết nối được máy chủ.')).toBeVisible()
    expect((await stored(page)).checkins).toEqual([day()])
  })

  test('the unsent changes of one person are set aside for them even if the storage is full', async ({ page, api }) => {
    await seed(page, { checkins: [day()], talks: [{ id: 't', scenarioId: 's', title: 'x'.repeat(5000), partner: '', at: 1, used: 0, total: 0, lines: [] }] })
    await syncs(page)
    await expect.poll(() => pending(page)).toBe(0)
    await page.route('**/blank', (r) => r.fulfill({ contentType: 'text/html', body: '' }))
    await page.goto('/blank') // same storage without the app
    await page.evaluate(() => {
      const sync = JSON.parse(localStorage.getItem('clw:sync')!)
      localStorage.setItem('clw:sync', JSON.stringify({ ...sync, pending: { 'best\tquiz': 1 } }))
      localStorage.setItem('clw:account', JSON.stringify({ id: '00000000-0000-4000-8000-000000000002', email: 'b@example.com' }))
    })
    await fillStorage(page)
    // A little room, but not for a second copy
    await page.evaluate(() => localStorage.setItem('filler', localStorage.getItem('filler')!.slice(200)))
    api.down = true
    await page.goto('/')
    await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('clw:unsent:00000000-0000-4000-8000-000000000001') ?? 'null')?.state.checkins)).toEqual([day()])
    expect((await stored(page)).checkins ?? []).toEqual([]) // may not even fit empty
  })

  test('signing out asks before unsent changes are lost', async ({ page, api }) => {
    await page.route('**/api/sync', (r) => r.fulfill({ status: 500, body: '' }))
    await seed(page, { checkins: [day()] })
    await page.goto('/')
    const leave = async (answer: 'Vẫn đăng xuất' | 'Huỷ') => {
      await page.locator('.user-button').click()
      await signOut(page)
      await expect(page.getByRole('dialog')).toContainText('chưa gửi được')
      await expect(page.getByRole('dialog').getByRole('button', { name: 'Huỷ' })).toBeFocused()
      await agree(page, answer)
    }
    await leave('Huỷ')
    await expect(page.getByRole('dialog')).toHaveCount(0)
    expect([api.session, (await stored(page)).checkins]).toEqual(['learner@example.com', [day()]])
    await leave('Vẫn đăng xuất')
    await expect(page.locator('.landing')).toBeVisible()
    expect([api.session, (await stored(page)).checkins]).toEqual([null, []])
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
    await expect(page).toHaveURL('/login')
    await signIn('binh@example.com', '0123456789')
    await expect.poll(() => stored(page)).toMatchObject({ checkins: [], best: {} })
    expect([api.data('binh@example.com').all('checkins'), api.data('binh@example.com').all('best')]).toEqual([[], []])

    await page.locator('.user-button').click()
    await signOut(page)
    await expect(page.locator('.landing')).toBeVisible()
    await signIn('learner@example.com', 'password of the learner')
    await expect.poll(() => stored(page)).toMatchObject({ checkins: [day()], best: { quiz: 33 } })
    await expect.poll(() => api.data().all('best')).toEqual([{ game: 'quiz', score: 33 }])
  })
})
