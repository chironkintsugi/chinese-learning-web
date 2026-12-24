import { readFile } from 'node:fs/promises'
import { expect, LEARNER, seed, stored, test } from './fixtures'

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
  await expect(page.locator('.user-text')).toContainText('An')
  const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Tải bản sao lưu' }).click()])
  const backup = { name: 'backup.json', mimeType: 'application/json', buffer: await readFile(await file.path()) }
  await page.getByRole('button', { name: 'Xóa toàn bộ dữ liệu' }).click()
  await expect(page.locator('.user-text')).toContainText(LEARNER!)
  await page.getByLabel('Khôi phục từ file').setInputFiles(backup)
  await expect(page.locator('.user-text')).toContainText('An')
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

test.describe('signed out', () => {
  test.use({ visitor: true })

  test('register, reload, sign out and sign in, with local progress untouched', async ({ page, api }) => {
    await seed(page, { checkins: ['2026-01-05'], cards: { 爱: { due: 1, days: 3, ease: 2.5 } } })
    await page.goto('/')
    const before = await stored(page)
    await page.getByRole('link', { name: 'Đăng nhập' }).click()
    await page.getByRole('link', { name: 'Tạo tài khoản' }).click()
    await page.getByLabel('Email').fill('an@example.com')
    await page.getByRole('textbox', { name: 'Mật khẩu' }).fill('0123456789')
    await page.getByRole('button', { name: 'Tạo tài khoản' }).click()
    await expect(page.locator('.sidebar')).toBeVisible()

    await page.goto('/profile')
    await page.reload()
    await page.locator('.user-button').click()
    await expect(page.locator('.user-menu')).toContainText('an@example.com')
    await page.getByRole('button', { name: 'Đăng xuất' }).click()
    await expect(page.locator('.landing')).toBeVisible()
    await expect(page).toHaveURL('/')
    expect(api.session).toBeNull()

    await page.getByRole('link', { name: 'Đăng nhập' }).click()
    await page.getByLabel('Email').fill('an@example.com')
    await page.getByRole('textbox', { name: 'Mật khẩu' }).fill('0123456789')
    await page.keyboard.press('Enter')
    await expect(page.locator('.sidebar')).toBeVisible()
    expect(await stored(page)).toEqual(before)
    expect(before.checkins).toEqual(['2026-01-05'])
  })

  test('every page asks to sign in and is opened afterwards', async ({ page }) => {
    for (const path of ['/dictation', '/profile', '/vocabulary/hsk-1', '/does-not-exist']) {
      await page.goto(path)
      await expect(page).toHaveURL('/login')
      await expect(page.locator('.sidebar')).toHaveCount(0)
    }
    await page.goto('/dictionary?q=学习')
    await page.getByRole('link', { name: 'Tạo tài khoản' }).click()
    await page.getByLabel('Email').fill('an@example.com')
    await page.getByRole('textbox', { name: 'Mật khẩu' }).fill('0123456789')
    await page.getByRole('button', { name: 'Tạo tài khoản' }).click()
    await expect(page.locator('.sidebar')).toBeVisible()
    expect(decodeURI(page.url())).toContain('/dictionary?q=学习')
  })

  test('the server is never asked before signing in', async ({ page, api }) => {
    await page.goto('/')
    await page.goto('/login')
    await expect(page.getByRole('heading', { name: 'Đăng nhập' })).toBeVisible()
    expect(api.calls).toEqual([])
  })
})

test('the sample name of older versions is replaced by the email', async ({ page }) => {
  await seed(page, { checkins: ['2026-01-05'], profile: { first: 'Richard', last: 'Nguyen', email: '', avatar: '' } })
  await page.goto('/')
  await expect(page.locator('.user-text')).toContainText(LEARNER!)
  await expect(page.locator('h1')).toContainText('Chào mừng trở lại, Bạn!')
  expect((await stored(page)).checkins).toEqual(['2026-01-05'])
})

test('a session that ended elsewhere closes the app after a reload', async ({ page, api }) => {
  api.session = null
  await page.goto('/profile')
  await expect(page).toHaveURL('/login')
  await page.goto('/')
  await expect(page.locator('.landing')).toBeVisible()
})

test('data saved while the old version hid the app opens normally', async ({ page }) => {
  await seed(page, { checkins: ['2026-01-05'], signedOut: true })
  await page.goto('/')
  await expect(page.locator('.sidebar')).toBeVisible()
  expect((await stored(page)).checkins).toEqual(['2026-01-05'])
})

test.describe('when signing in fails', () => {
  test.use({ failures: [401, 409, 500] })

  test.describe('signed out', () => {
    test.use({ visitor: true })
    test('explains a wrong password, a taken email and a stopped server', async ({ page, api }) => {
      const send = async (button: string, password: string) => {
        await page.getByLabel('Email').fill('an@example.com')
        await page.getByRole('textbox', { name: 'Mật khẩu' }).fill(password)
        await page.getByRole('button', { name: button }).click()
      }
      await page.goto('/register')
      await send('Tạo tài khoản', 'short')
      expect(api.calls).toEqual([]) // stopped by the browser: too short
      await send('Tạo tài khoản', '0123456789')
      await page.locator('.user-button').click()
      await page.getByRole('button', { name: 'Đăng xuất' }).click()
      await expect(page.locator('.landing')).toBeVisible()

      await page.goto('/register')
      await send('Tạo tài khoản', 'another password')
      await expect(page.getByRole('alert')).toHaveText('Email này đã có tài khoản. Hãy đăng nhập.')
      await page.getByRole('link', { name: 'Đăng nhập' }).click()
      await expect(page.getByRole('alert')).toBeHidden()
      await send('Đăng nhập', 'wrong')
      await expect(page.getByRole('alert')).toHaveText('Email hoặc mật khẩu không đúng.')
      api.down = true
      await send('Đăng nhập', '0123456789')
      await expect(page.getByRole('alert')).toContainText('Không kết nối được máy chủ.')
      api.down = false
      await send('Đăng nhập', '0123456789')
      await expect(page.locator('.sidebar')).toBeVisible()
    })
  })

  test('stays signed in, and says so, when signing out does not reach the server', async ({ page, api }) => {
    api.down = true
    await page.goto('/')
    await page.locator('.user-button').click()
    await page.getByRole('button', { name: 'Đăng xuất' }).click()
    await expect(page.getByRole('alert')).toContainText('Chưa đăng xuất được.')
    await expect(page.locator('.user-menu')).toContainText(LEARNER!)
  })
})
