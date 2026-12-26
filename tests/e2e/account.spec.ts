import { readFile } from 'node:fs/promises'
import { agree, enterCode, eraseAll, expect, LEARNER, PASSWORD, seed, signOut, stored, test } from './fixtures'

test('progress saved under the old Vietnamese ids is kept', async ({ page }) => {
  await seed(page, { favorites: ['hoat-hinh-1'], dictation: { 'giao-tiep-5': { 0: 86 } }, best: { 'trac-nghiem': 70 } })
  await page.goto('/games')
  await expect(page.locator('.sidebar')).toBeVisible()
  await expect.poll(() => stored(page)).toMatchObject({ favorites: ['animation-1'], dictation: { 'daily-life-5': { 0: 86 } }, best: { quiz: 70 } })
})

test('profile: edit, back up, erase, restore', async ({ page, api }) => {
  await seed(page, { checkins: ['2026-01-05'] })
  await page.goto('/profile')
  await page.getByLabel('Tên', { exact: true }).fill('An')
  await page.getByRole('button', { name: 'Cập nhật' }).click()
  await expect(page.locator('.user-text')).toContainText('An')
  const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Tải bản sao lưu' }).click()])
  const backup = { name: 'backup.json', mimeType: 'application/json', buffer: await readFile(await file.path()) }
  await eraseAll(page)
  await expect(page.getByText('Đã xóa dữ liệu học tập.')).toBeVisible()
  expect(api.data().all('checkins')).toEqual([])
  await expect.poll(async () => (await stored(page)).checkins).toEqual([])
  // The name belongs to the account and is not erased
  await expect(page.locator('.user-text')).toContainText('An')
  await page.getByLabel('Khôi phục từ file').setInputFiles(backup)
  await expect(page.getByRole('dialog')).toContainText('backup.json')
  await agree(page, 'Thay dữ liệu')
  await expect.poll(async () => (await stored(page)).checkins).toEqual(['2026-01-05'])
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

  test('register, reload, sign out and sign in, with the progress kept in the account', async ({ page, api }) => {
    await seed(page, { checkins: ['2026-01-05'], cards: { 爱: { due: 1, days: 3, ease: 2.5 } } })
    await page.goto('/')
    const before = await stored(page)
    await page.getByRole('link', { name: 'Đăng nhập' }).click()
    await page.getByRole('link', { name: 'Tạo tài khoản' }).click()
    await page.getByLabel('Email').fill('an@example.com')
    await page.getByRole('textbox', { name: 'Mật khẩu' }).fill('0123456789')
    await page.getByRole('button', { name: 'Tạo tài khoản' }).click()
    await enterCode(page)
    await expect(page.locator('.sidebar')).toBeVisible()

    await page.goto('/profile')
    await page.reload()
    await page.locator('.user-button').click()
    await expect(page.locator('.user-menu')).toContainText('an@example.com')
    await signOut(page)
    await expect(page.locator('.landing')).toBeVisible()
    await expect(page).toHaveURL('/')
    expect(api.session).toBeNull()
    expect(await stored(page)).toMatchObject({ checkins: [], cards: {} })

    await page.getByRole('link', { name: 'Đăng nhập' }).click()
    await page.getByLabel('Email').fill('an@example.com')
    await page.getByRole('textbox', { name: 'Mật khẩu' }).fill('0123456789')
    await page.keyboard.press('Enter')
    await expect(page.locator('.sidebar')).toBeVisible()
    await expect.poll(() => stored(page)).toMatchObject({ checkins: before.checkins, cards: before.cards })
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
    await enterCode(page)
    await expect(page.locator('.sidebar')).toBeVisible()
    expect(decodeURI(page.url())).toContain('/dictionary?q=学习')
  })

  test('the start page never asks the server, the sign-in page only what it offers', async ({ page, api }) => {
    await page.goto('/')
    await expect(page.locator('.landing')).toBeVisible()
    expect(api.calls).toEqual([])
    await page.goto('/login')
    await expect(page.getByRole('heading', { name: 'Đăng nhập' })).toBeVisible()
    await expect.poll(() => [...new Set(api.calls)]).toEqual(['GET /session'])
    await expect(page.getByRole('link', { name: 'Tiếp tục với Google' })).toHaveCount(0)
  })

  test('a reload while waiting for the code keeps the place, and the data can be changed', async ({ page, api }) => {
    await page.goto('/register')
    await page.getByLabel('Email').fill('wrong@example.com')
    await page.getByRole('textbox', { name: 'Mật khẩu' }).fill('0123456789')
    await page.getByRole('button', { name: 'Tạo tài khoản' }).click()
    await expect(page.getByText('wrong@example.com')).toBeVisible()
    await page.reload()
    await expect(page.getByText('wrong@example.com')).toBeVisible()
    await page.getByRole('button', { name: 'Gửi lại mã' }).click()
    await expect(page.getByRole('status')).toContainText('Đã gửi mã mới.')
    await page.getByRole('button', { name: 'Nhập lại thông tin' }).click()
    await expect(page.getByLabel('Email')).toHaveValue('wrong@example.com')
    await page.getByLabel('Email').fill('an@example.com')
    await page.getByRole('textbox', { name: 'Mật khẩu' }).fill('0123456789')
    await page.getByRole('button', { name: 'Tạo tài khoản' }).click()
    await page.reload()
    const input = page.getByLabel('Mã xác nhận')
    const boxes = page.locator('.code-input span')
    await expect(input).toBeFocused()
    await input.pressSequentially('12ab3x')
    await expect(boxes).toHaveText(['1', '2', '3', '', '', ''])
    await page.keyboard.press('ArrowLeft')
    await page.keyboard.press('Backspace')
    await expect(boxes).toHaveText(['1', '2', '', '', '', ''])
    await input.fill('Mã: 123 456 789') // pasted with other characters
    await expect(boxes).toHaveText(['1', '2', '3', '4', '5', '6'])
    await page.keyboard.press('Enter')
    await expect(page.locator('.sidebar')).toBeVisible()
    expect(api.session).toBe('an@example.com')
  })

  test('sign in with Google opens the page that was asked for', async ({ page, api }) => {
    api.google = true
    api.atGoogle = () => { api.session = 'an@example.com'; return '/login' }
    await page.goto('/dictionary?q=学习')
    await page.getByRole('link', { name: 'Tạo tài khoản' }).click()
    await page.getByRole('link', { name: 'Tiếp tục với Google' }).click()
    await expect(page.locator('.sidebar')).toBeVisible()
    expect(decodeURI(page.url())).toContain('/dictionary?q=学习')
    await page.locator('.user-button').click()
    await expect(page.locator('.user-menu')).toContainText('an@example.com')
  })

  test('explains what went wrong at Google, and a second try works', async ({ page, api }) => {
    api.google = true
    await page.goto('/stats')
    await page.getByRole('link', { name: 'Tiếp tục với Google' }).click()
    await expect(page.getByRole('alert')).toContainText('Bạn đã hủy ở trang Google.')
    for (const [code, text] of [
      ['google_email_taken', 'đang liên kết với một tài khoản Google khác'], ['google_expired', 'đã hết hạn'], ['google_failed', 'Không kết nối được với Google'],
      ['google_unverified', 'Google chưa xác minh'], ['<b>made-up</b>', 'Không kết nối được máy chủ'],
    ]) {
      await page.goto(`/login?error=${encodeURIComponent(code)}`)
      await expect(page.getByRole('alert')).toContainText(text)
    }
    api.atGoogle = () => { api.session = 'an@example.com'; return '/login' }
    await page.getByRole('link', { name: 'Tiếp tục với Google' }).click()
    await expect(page).toHaveURL('/stats')
  })
})

test('profile: name and picture come from the account and are saved there', async ({ page, api }) => {
  api.profile = { first: 'Bình', last: 'Trần', avatar: '', saved: true }
  await seed(page, { profile: { first: 'Old', last: 'Name', email: '', avatar: '' } })
  await page.goto('/profile')
  const shown = page.locator('.user-text')
  await expect(shown).toContainText('Bình Trần')
  await expect(page.getByLabel('Tên', { exact: true })).toHaveValue('Bình')
  await expect(page.getByLabel('Email')).toHaveValue(LEARNER!)

  await page.getByLabel('Họ', { exact: true }).fill('Lê')
  await page.getByRole('button', { name: 'Cập nhật' }).click()
  await expect(page.getByText('Đã cập nhật hồ sơ.')).toBeVisible()
  await expect(shown).toContainText('Bình Lê')
  const picture = await page.evaluate(async () => {
    const c = document.createElement('canvas')
    c.width = c.height = 300
    c.getContext('2d')!.fillRect(0, 0, 300, 300)
    return c.toDataURL('image/png').split(',')[1]
  })
  await page.getByLabel('Đổi ảnh').setInputFiles({ name: 'me.png', mimeType: 'image/png', buffer: Buffer.from(picture, 'base64') })
  await expect(page.getByText('Đã đổi ảnh.')).toBeVisible()
  await expect.poll(() => api.profile).toMatchObject({ first: 'Bình', last: 'Lê', avatar: expect.stringMatching(/^data:image\/jpeg;base64,/) })

  // Another browser changes the name; a reload shows it here
  api.data().put('profile', { ...api.data().all('profile')[0], first: 'Bảo', updatedAt: Date.now() })
  await page.reload()
  await expect(shown).toContainText('Bảo Lê')
  await page.getByRole('button', { name: 'Gỡ ảnh' }).click()
  await expect(page.getByText('Đã gỡ ảnh.')).toBeVisible()
  await expect.poll(() => api.profile).toEqual({ first: 'Bảo', last: 'Lê', avatar: '', saved: true })
})

test('profile: a name from before profiles were in the account is shown, and moves there by itself', async ({ page, api }) => {
  api.profile.first = 'Google'
  const avatar = 'data:image/jpeg;base64,/9j/4A=='
  await seed(page, { profile: { first: 'An', last: 'Nguyễn', email: 'old@example.com', avatar } })
  await page.goto('/profile')
  await expect(page.getByLabel('Tên', { exact: true })).toHaveValue('An')
  await expect.poll(() => api.profile).toEqual({ first: 'An', last: 'Nguyễn', avatar, saved: true })
  await page.getByRole('button', { name: 'Gỡ ảnh' }).click()
  await expect(page.getByText('Đã gỡ ảnh.')).toBeVisible()
  await expect.poll(() => api.profile).toEqual({ first: 'An', last: 'Nguyễn', avatar: '', saved: true })
})

test('profile: the name from Google is shown until another one is saved', async ({ page, api }) => {
  api.profile = { first: 'An', last: 'Nguyễn', avatar: '', saved: false }
  await page.goto('/')
  await expect(page.locator('h1')).toContainText('Chào mừng trở lại, An Nguyễn!')
})

test('profile: change the password', async ({ page, api }) => {
  await page.goto('/profile')
  await page.getByRole('button', { name: 'Đổi mật khẩu' }).click()
  const dialog = page.getByRole('dialog', { name: 'Đổi mật khẩu' })
  await expect(dialog.getByRole('textbox', { name: 'Mật khẩu hiện tại' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await page.getByRole('button', { name: 'Đổi mật khẩu' }).click()
  await dialog.getByRole('textbox', { name: 'Mật khẩu hiện tại' }).fill(PASSWORD)
  await dialog.getByRole('textbox', { name: 'Mật khẩu mới' }).fill('short')
  await page.keyboard.press('Enter')
  expect(api.calls).not.toContain('POST /me/password') // stopped by the browser: too short
  await dialog.getByRole('textbox', { name: 'Mật khẩu mới' }).fill('something new')
  await page.keyboard.press('Enter')
  await expect(page.getByText('Đã đổi mật khẩu.')).toBeVisible()
  await expect(dialog).toHaveCount(0)
  expect(api.accounts.get(LEARNER!)).toBe('something new')
})

test('profile: sign out everywhere', async ({ page, api }) => {
  await seed(page, { checkins: ['2026-01-05'] })
  await page.goto('/profile')
  await page.getByRole('button', { name: 'Đăng xuất khỏi mọi thiết bị' }).click()
  await agree(page, 'Huỷ')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  expect(api.session).toBe(LEARNER)
  await page.getByRole('button', { name: 'Đăng xuất khỏi mọi thiết bị' }).click()
  await agree(page, 'Đăng xuất')
  await expect(page.locator('.landing')).toBeVisible()
  expect(api.session).toBeNull()
  expect((await stored(page)).checkins).toEqual([])
  expect(api.data().all('checkins')).toEqual([{ day: '2026-01-05' }])
})

test('profile: delete the account, with the progress in this browser kept', async ({ page, api }) => {
  await seed(page, { checkins: ['2026-01-05'] })
  await page.goto('/profile')
  await page.getByRole('button', { name: 'Xóa tài khoản' }).click()
  const dialog = page.getByRole('dialog', { name: 'Xóa tài khoản' })
  await expect(dialog).toContainText(LEARNER!)
  await dialog.getByRole('textbox', { name: 'Mật khẩu hiện tại' }).fill(PASSWORD)
  await dialog.getByRole('button', { name: 'Xóa vĩnh viễn' }).click()
  await expect(page.locator('.landing')).toBeVisible()
  expect(api.accounts.has(LEARNER!)).toBe(false)
  expect(await page.evaluate(() => localStorage.getItem('clw:account'))).toBeNull()
  expect((await stored(page)).checkins).toEqual(['2026-01-05'])
})

test('profile: an account without a password sets one, or is deleted, after confirming with Google', async ({ page, api }) => {
  api.google = true
  api.signIn = { password: false, google: LEARNER }
  api.atGoogle = (_link, confirm) => {
    api.confirmed = true
    return `/profile?confirmed=${confirm}`
  }
  await page.goto('/profile')
  await page.getByRole('button', { name: 'Xóa tài khoản' }).click()
  const deleting = page.getByRole('dialog', { name: 'Xóa tài khoản' })
  await expect(deleting.getByRole('button', { name: 'Xóa vĩnh viễn' })).toHaveCount(0)
  await deleting.getByRole('link', { name: 'Xác nhận với Google' }).click()
  await expect(deleting.getByRole('button', { name: 'Xóa vĩnh viễn' })).toBeVisible()
  await deleting.getByRole('button', { name: 'Huỷ' }).click()
  await expect(page).toHaveURL('/profile')
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Cách đăng nhập' })).toBeVisible()
  await expect(deleting).toHaveCount(0)

  await page.getByRole('link', { name: 'Đặt mật khẩu' }).click()
  const setting = page.getByRole('dialog', { name: 'Đặt mật khẩu' })
  await expect(setting.getByRole('textbox', { name: 'Mật khẩu hiện tại' })).toHaveCount(0)
  await setting.getByRole('textbox', { name: 'Mật khẩu mới' }).fill('something new')
  await setting.getByRole('button', { name: 'Đặt mật khẩu' }).click()
  await expect(page.getByText('Đã đặt mật khẩu.')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Hủy liên kết' })).toBeVisible()
})

test('profile: link and unlink Google', async ({ page, api }) => {
  api.google = true
  api.atGoogle = (link) => {
    if (link) api.signIn.google = 'an@gmail.example'
    return '/profile?google=linked'
  }
  await page.goto('/profile')
  const methods = page.locator('section', { has: page.getByRole('heading', { name: 'Cách đăng nhập' }) })
  await expect(methods).toContainText('Chưa liên kết')
  await methods.getByRole('link', { name: 'Liên kết' }).click()
  await expect(page.getByText('Đã liên kết Google.')).toBeVisible()
  await expect(page).toHaveURL('/profile') // a reload does not say it again
  await expect(methods).toContainText('an@gmail.example')
  await methods.getByRole('button', { name: 'Hủy liên kết' }).click()
  await agree(page, 'Hủy liên kết')
  await expect(page.getByText('Đã hủy liên kết Google.')).toBeVisible()
  await expect(methods).toContainText('Chưa liên kết')
  await page.goto('/profile?error=google_in_use')
  await expect(methods.getByRole('status')).toContainText('đang thuộc về một tài khoản khác')
})

test('profile: the last way to sign in cannot be removed', async ({ page, api }) => {
  api.google = true
  api.signIn = { password: false, google: LEARNER }
  await page.goto('/profile')
  await expect(page.getByText('Google là cách đăng nhập duy nhất nên chưa thể hủy.')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Hủy liên kết' })).toHaveCount(0)
})

test('profile: without Google on the server nothing offers it', async ({ page }) => {
  await page.goto('/profile')
  await expect(page.getByRole('heading', { name: 'Cách đăng nhập' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Liên kết' })).toHaveCount(0)
})

test('the sample name of older versions is replaced by the email', async ({ page }) => {
  await seed(page, { checkins: ['2026-01-05'], profile: { first: 'Richard', last: 'Nguyen', email: '', avatar: '' } })
  await page.goto('/')
  await expect(page.locator('.user-text')).toContainText(LEARNER!)
  await expect(page.locator('h1')).toContainText('Chào mừng trở lại, Bạn!')
  expect((await stored(page)).checkins).toEqual(['2026-01-05'])
})

test('a session that ended elsewhere asks to sign in again, also at the start page', async ({ page, api }) => {
  api.session = null
  await page.goto('/profile')
  await expect(page).toHaveURL('/login')
  await page.goto('/')
  await expect(page).toHaveURL('/login')
  await expect(page.getByText('Phiên đăng nhập đã hết.')).toBeVisible()
})

test('data saved while the old version hid the app opens normally', async ({ page }) => {
  await seed(page, { checkins: ['2026-01-05'], signedOut: true })
  await page.goto('/')
  await expect(page.locator('.sidebar')).toBeVisible()
  expect((await stored(page)).checkins).toEqual(['2026-01-05'])
})

test.describe('when the server refuses', () => {
  test.use({ failures: [400, 401, 403, 409, 500, 503] })

  test('profile: keeps what was typed when saving fails, and explains wrong passwords', async ({ page, api }) => {
    // The profile of the account is not known yet, so saving would overwrite it unseen
    api.down = true
    await page.goto('/profile')
    await page.getByLabel('Tên', { exact: true }).fill('An')
    await page.getByRole('button', { name: 'Cập nhật' }).click()
    await expect(page.getByText('Không kết nối được máy chủ.')).toBeVisible()
    await expect(page.getByLabel('Tên', { exact: true })).toHaveValue('An')
    await expect(page.locator('.user-text')).toContainText(LEARNER!)
    api.down = false
    await page.getByRole('button', { name: 'Cập nhật' }).click()
    await expect(page.locator('.user-text')).toContainText('An')
    await page.reload()
    await expect(page.getByRole('heading', { name: 'Cách đăng nhập' })).toBeVisible()
    await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('clw:sync')!).pending)).toEqual({})
    api.down = true
    await page.getByRole('button', { name: 'Đăng xuất khỏi mọi thiết bị' }).click()
    await agree(page, 'Đăng xuất')
    await expect(page.getByRole('alert')).toContainText('Không kết nối được máy chủ.')
    await agree(page, 'Huỷ')
    api.down = false

    await page.getByRole('button', { name: 'Đổi mật khẩu' }).click()
    await page.getByRole('textbox', { name: 'Mật khẩu hiện tại' }).fill('wrong')
    await page.getByRole('textbox', { name: 'Mật khẩu mới' }).fill('something new')
    await page.keyboard.press('Enter')
    await expect(page.getByRole('dialog').getByRole('alert')).toHaveText('Mật khẩu hiện tại không đúng.')
    await page.getByRole('button', { name: 'Huỷ' }).click()
    await page.getByRole('button', { name: 'Xóa tài khoản' }).click()
    await page.getByRole('textbox', { name: 'Mật khẩu hiện tại' }).fill('wrong')
    await page.keyboard.press('Enter')
    await expect(page.getByRole('dialog').getByRole('alert')).toHaveText('Mật khẩu hiện tại không đúng.')
    expect(api.accounts.get(LEARNER!)).toBe(PASSWORD)
  })

  test('profile: a name saved while the server is stopped reaches the account later', async ({ page, api }) => {
    await page.goto('/profile')
    await expect(page.getByRole('heading', { name: 'Cách đăng nhập' })).toBeVisible()
    api.down = true
    await page.getByLabel('Tên', { exact: true }).fill('An')
    await page.getByRole('button', { name: 'Cập nhật' }).click()
    await expect(page.getByText('Đã cập nhật hồ sơ.')).toBeVisible()
    await page.reload()
    await expect(page.locator('.user-text')).toContainText('An')
    expect(api.profile.saved).toBe(false)
    api.down = false
    await page.reload()
    await expect.poll(() => api.profile).toMatchObject({ first: 'An', saved: true })
  })

  test('profile: a confirmation at Google that is too old has to be repeated', async ({ page, api }) => {
    api.google = true
    api.signIn = { password: false, google: LEARNER }
    await page.goto('/profile?confirmed=delete')
    await page.getByRole('button', { name: 'Xóa vĩnh viễn' }).click()
    await expect(page.getByRole('dialog').getByRole('alert')).toContainText('Hãy xác nhận lại.')
    await expect(page.getByRole('dialog').getByRole('link', { name: 'Xác nhận với Google' })).toBeVisible()
    await page.goto('/profile?confirmed=password')
    await page.getByRole('textbox', { name: 'Mật khẩu mới' }).fill('something new')
    await page.keyboard.press('Enter')
    await expect(page.getByRole('dialog').getByRole('link', { name: 'Xác nhận với Google' })).toBeVisible()
    expect(api.session).toBe(LEARNER)
  })

  test.describe('signed out', () => {
    test.use({ visitor: true })
    test('explains a wrong code and a mail that was not sent, and sends a new code', async ({ page, api }) => {
      await page.goto('/register')
      await page.getByLabel('Email').fill('an@example.com')
      await page.getByRole('textbox', { name: 'Mật khẩu' }).fill('0123456789')
      api.mail = false
      await page.getByRole('button', { name: 'Tạo tài khoản' }).click()
      await expect(page.getByRole('alert')).toContainText('Chưa gửi được email.')
      api.mail = true
      await page.getByRole('button', { name: 'Tạo tài khoản' }).click()
      await enterCode(page, '000000')
      await expect(page.getByRole('alert')).toHaveText('Mã chưa đúng. Hãy kiểm tra lại.')
      await page.getByRole('button', { name: 'Gửi lại mã' }).click()
      await expect(page.getByRole('status')).toContainText('Đã gửi mã mới.')
      await expect(page.getByRole('alert')).toBeHidden()
      await enterCode(page)
      await expect(page.locator('.sidebar')).toBeVisible()
    })
    test('explains a wrong password, a taken email and a stopped server', async ({ page, api }) => {
      const send = async (button: string, password: string) => {
        await page.getByLabel('Email').fill('an@example.com')
        await page.getByRole('textbox', { name: 'Mật khẩu' }).fill(password)
        await page.getByRole('button', { name: button }).click()
      }
      await page.goto('/register')
      await send('Tạo tài khoản', 'short')
      expect(api.calls).not.toContain('POST /auth/register') // stopped by the browser: too short
      await send('Tạo tài khoản', '0123456789')
      await enterCode(page)
      await page.locator('.user-button').click()
      await signOut(page)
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
    await signOut(page)
    await expect(page.getByRole('dialog').getByRole('alert')).toContainText('Không kết nối được máy chủ.')
    await agree(page, 'Huỷ')
    await page.locator('.user-button').click()
    await expect(page.locator('.user-menu')).toContainText(LEARNER!)
  })
})
