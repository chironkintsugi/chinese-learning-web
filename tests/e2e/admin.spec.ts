import type { Page } from '@playwright/test'
import { agree, expect, expectNoOverflow, LEARNER, PASSWORD, test } from './fixtures'

const ME = LEARNER!
const LAN = 'lan@example.com'

/** The different requests to the admin area; React sends some twice in development. */
const asked = (api: { calls: string[] }) => [...new Set(api.calls.filter((c) => c.includes(' /admin')))]
const heading = (page: Page, name: string) => page.locator('main').getByRole('heading', { level: 1, name, exact: true })
const row = (page: Page, email: string) => page.locator('.staff-list li').filter({ hasText: email })
const menu = (page: Page) => page.getByRole('navigation', { name: 'Điều hướng chính' }).getByRole('link')

test('to a learner the admin area does not exist', async ({ page, api }) => {
  const loaded: string[] = []
  page.on('request', (r) => loaded.push(new URL(r.url()).pathname))
  await page.goto('/')
  await page.locator('.user-button').click()
  await expect(page.locator('.user-menu').getByRole('link', { name: 'Hồ sơ' })).toBeVisible()
  await expect(page.locator('.user-menu').getByRole('link', { name: 'Trang quản trị' })).toHaveCount(0)
  expect(loaded).not.toContain('/src/admin/AdminPages.tsx')
  for (const path of ['/admin', '/admin/team', '/Admin/log', '/admin/does-not-exist']) {
    await page.goto(path)
    await expect(heading(page, 'Không tìm thấy trang')).toBeVisible()
    await expect(menu(page).first()).toHaveText('Trang chủ')
    await expect(page).toHaveTitle(/^Không tìm thấy trang/)
  }
  expect(asked(api)).toEqual([])
})

test.describe('signed out', () => {
  test.use({ visitor: true })

  test('an admin signs in and arrives where they wanted to go', async ({ page, api }) => {
    api.admin.join(ME, 'admin')
    await page.goto('/admin/log')
    await expect(page).toHaveURL('/login')
    await page.getByLabel('Email').fill(ME)
    await page.getByRole('textbox', { name: 'Mật khẩu' }).fill(PASSWORD)
    await page.keyboard.press('Enter')
    await expect(heading(page, 'Nhật ký')).toBeVisible()
    await expect(page).toHaveURL('/admin/log')
    await expect(page).toHaveTitle(/^Nhật ký/)
    await expect(page.getByText('Chưa có hoạt động nào.')).toBeVisible()
  })
})

test('an editor finds the area in the account menu, sees only the overview and comes back', async ({ page, api }) => {
  api.admin.join(ME, 'editor')
  await page.goto('/')
  await page.locator('.user-button').click()
  await page.locator('.user-menu').getByRole('link', { name: 'Trang quản trị' }).click()
  await expect(heading(page, 'Tổng quan')).toBeVisible()
  await expect(page).toHaveTitle(/^Tổng quan/)
  await expect(page.getByText('Bạn là biên tập viên.')).toBeVisible()
  await expect(menu(page)).toHaveText(['Tổng quan'])
  for (const path of ['/admin/team', '/admin/log']) {
    await page.goto(path)
    await expect(heading(page, 'Không tìm thấy trang')).toBeVisible()
    await expect(menu(page)).toHaveText(['Tổng quan'])
  }
  await page.getByRole('link', { name: 'Về trang học' }).click()
  await expect(page.locator('h1')).toContainText('Chào mừng')
  await expect(menu(page).first()).toHaveText('Trang chủ')
  expect(asked(api)).toEqual([])
})

test.describe('team', () => {
  test.use({ failures: [400, 403, 404, 409] })
  test.beforeEach(({ api }) => {
    api.admin.join(ME, 'admin')
    api.accounts.set(LAN, 'another password')
  })

  test('add, change and remove somebody; the password is asked once and the log knows everything', async ({ page, api }) => {
    await page.goto('/admin')
    await page.locator('main').getByRole('link', { name: 'Đội ngũ' }).click()
    await expect(row(page, ME)).toContainText('Quản trị viên')
    await expect(row(page, ME)).toContainText('Bạn')
    // The only admin
    await expect(row(page, ME)).toContainText('Cần ít nhất một quản trị viên')
    await expect(row(page, ME).getByRole('button')).toHaveCount(0)

    await page.getByRole('button', { name: 'Thêm người' }).click()
    const dialog = page.getByRole('dialog')
    await expect(dialog.getByLabel('Email của tài khoản')).toBeFocused()
    await page.keyboard.type(' Lan@Example.com')
    await dialog.getByRole('button', { name: 'Quản trị viên' }).click()
    await expect(dialog).toContainText('Làm được mọi việc trong khu quản trị')
    expect(asked(api)).toEqual(['GET /admin/team'])
    await dialog.getByLabel('Email của tài khoản').press('Enter')

    const password = dialog.getByLabel('Mật khẩu của bạn')
    await expect(password).toBeFocused()
    expect(api.admin.team).toHaveLength(1)
    await page.keyboard.type('wrong')
    await page.keyboard.press('Enter')
    await expect(dialog.getByRole('alert')).toHaveText('Mật khẩu hiện tại không đúng.')
    await password.fill(PASSWORD)
    await page.keyboard.press('Enter')
    await expect(dialog).toHaveCount(0)
    await expect(page.locator('.toast')).toContainText(LAN)
    await expect(row(page, LAN)).toContainText('Quản trị viên')
    await expect(row(page, ME).getByRole('button')).toHaveCount(2)

    await row(page, LAN).getByRole('button', { name: 'Đổi vai trò' }).click()
    await expect(page.getByRole('dialog', { name: 'Chuyển thành biên tập viên?' })).toContainText(LAN)
    await agree(page, 'Đổi vai trò')
    await expect(row(page, LAN)).toContainText('Biên tập viên')

    await row(page, LAN).getByRole('button', { name: 'Gỡ' }).click()
    await expect(dialog.getByRole('button', { name: 'Huỷ' })).toBeFocused() // Enter does no harm
    await page.keyboard.press('Enter')
    await expect(dialog).toHaveCount(0)
    await row(page, LAN).getByRole('button', { name: 'Gỡ' }).click()
    await agree(page, 'Gỡ')
    await expect(row(page, LAN)).toHaveCount(0)
    expect(api.calls.filter((c) => c === 'POST /admin/confirm')).toHaveLength(2)

    await menu(page).getByText('Nhật ký').click()
    await expect(page.locator('.staff-log p')).toHaveText([
      `${ME} đã gỡ ${LAN} khỏi đội ngũ, trước là biên tập viên`,
      `${ME} đã đổi vai trò của ${LAN} từ quản trị viên thành biên tập viên`,
      `${ME} đã thêm ${LAN} làm quản trị viên`,
    ])
  })

  test('the reason is said when somebody cannot be added', async ({ page, api }) => {
    api.admin.confirmed = true
    await page.goto('/admin/team')
    await page.getByRole('button', { name: 'Thêm người' }).click()
    const dialog = page.getByRole('dialog')
    for (const [email, reason] of [
      ['nobody@example.com', 'Chưa có tài khoản nào dùng email này. Người đó cần tự tạo tài khoản trước.'],
      [ME, 'Người này đã có trong đội ngũ.'],
    ]) {
      await dialog.getByLabel('Email của tài khoản').fill(email)
      await agree(page, 'Thêm')
      await expect(dialog.getByRole('alert')).toHaveText(reason)
    }
    // Corrected, it goes on in the same dialog
    await dialog.getByLabel('Email của tài khoản').fill(LAN)
    await agree(page, 'Thêm')
    await expect(row(page, LAN)).toContainText('Biên tập viên')
  })

  test('an account that only uses Google has to set a password first', async ({ page, api }) => {
    api.signIn = { password: false, google: 'an@example.com' }
    await page.goto('/admin/team')
    await page.getByRole('button', { name: 'Thêm người' }).click()
    await page.getByLabel('Email của tài khoản').fill(LAN)
    await agree(page, 'Thêm')
    await expect(page.getByRole('dialog').getByRole('alert')).toHaveText('Tài khoản của bạn chưa có mật khẩu. Hãy đặt mật khẩu trong trang Hồ sơ rồi thử lại.')
    await expect(page.getByLabel('Mật khẩu của bạn')).toHaveCount(0)
    expect(api.admin.team).toHaveLength(1)
  })

  test('giving up the own role leads to a page that can still be opened', async ({ page, api }) => {
    api.admin.confirmed = true
    api.admin.join(LAN, 'admin')
    await page.goto('/admin/team')
    await row(page, ME).getByRole('button', { name: 'Đổi vai trò' }).click()
    await expect(page.getByRole('dialog')).toContainText('Đây là tài khoản của bạn')
    await agree(page, 'Đổi vai trò')
    await expect(page.getByText('Bạn là biên tập viên.')).toBeVisible()
    await expect(menu(page)).toHaveText(['Tổng quan'])

    api.admin.team.find((m) => m.email === ME)!.role = 'admin'
    await page.goto('/admin/team')
    await row(page, ME).getByRole('button', { name: 'Gỡ' }).click()
    await expect(page.getByRole('dialog')).toContainText('Đây là tài khoản của bạn')
    await agree(page, 'Gỡ')
    await expect(page).toHaveURL('/')
    await page.locator('.user-button').click()
    await expect(page.locator('.user-menu').getByRole('link', { name: 'Hồ sơ' })).toBeVisible()
    await expect(page.locator('.user-menu').getByRole('link', { name: 'Trang quản trị' })).toHaveCount(0)
  })

  test('a role that somebody else takes away closes the area', async ({ page, api }) => {
    api.admin.join(LAN, 'admin')
    await page.goto('/admin/team')
    await page.getByRole('button', { name: 'Thêm người' }).click()
    await page.getByLabel('Email của tài khoản').fill('minh@example.com')
    api.admin.leave(ME)
    await agree(page, 'Thêm')
    await expect(heading(page, 'Không tìm thấy trang')).toBeVisible()
    await expect(page.getByRole('dialog')).toHaveCount(0)
    await expect(menu(page).first()).toHaveText('Trang chủ')

    // Between two visits: the browser remembers the role, but asks for nothing before the server has confirmed it
    api.admin.join(ME, 'admin')
    await page.goto('/admin/team')
    await expect(row(page, ME)).toBeVisible()
    api.admin.leave(ME)
    api.calls.length = 0
    await page.reload()
    await expect(heading(page, 'Không tìm thấy trang')).toBeVisible()
    expect(asked(api)).toEqual([])
  })
})

test.describe('session over', () => {
  test.use({ failures: [401] })

  test('signing in again leads back to the page', async ({ page, api }) => {
    api.admin.join(ME, 'admin')
    await page.goto('/admin/team')
    await expect(row(page, ME)).toBeVisible()
    api.session = null
    await menu(page).getByText('Nhật ký').click()
    await expect(page).toHaveURL('/login')
    await page.getByLabel('Email').fill(ME)
    await page.getByRole('textbox', { name: 'Mật khẩu' }).fill(PASSWORD)
    await page.keyboard.press('Enter')
    await expect(heading(page, 'Nhật ký')).toBeVisible()
  })
})

test.describe('without the server', () => {
  test.use({ failures: [500] })

  test('a page says so and can be asked again', async ({ page, api }) => {
    api.admin.join(ME, 'admin')
    api.admin.note('admin.made', null, api.admin.team[0])
    api.down = true
    await page.goto('/admin/log')
    // Not even the role is known yet
    const failed = page.getByRole('alert').filter({ hasText: 'Chưa tải được trang này' })
    await expect(failed).toBeVisible()
    api.down = false
    await failed.getByRole('button', { name: 'Thử lại' }).click()
    await expect(page.locator('.staff-log p')).toHaveText([`${ME} trở thành quản trị viên bằng lệnh trên máy chủ`])

    api.down = true
    await menu(page).getByText('Đội ngũ').click()
    await expect(failed).toBeVisible()
    api.down = false
    await failed.getByRole('button', { name: 'Thử lại' }).click()
    await expect(row(page, ME)).toBeVisible()
  })
})

test('a long log comes in parts, with a line for each day', async ({ page, api }) => {
  const me = api.admin.join(ME, 'admin')
  api.admin.note('something.new', me, null, {}, new Date(2026, 0, 4, 9, 5))
  api.admin.note('member.added', null, null, { role: 'editor' }, new Date(2026, 0, 5, 9, 5))
  for (let i = 0; i < 118; i++) api.admin.note('member.changed', { ...me, first: 'An', last: 'Nguyễn' }, me, { from: 'admin', role: 'editor' }, new Date(2026, 0, 5, 10, i % 60))
  await page.goto('/admin/log')
  const entries = page.locator('.staff-log p')
  const days = page.locator('.staff-day')
  const more = page.getByRole('button', { name: 'Xem thêm' })
  await expect(entries).toHaveCount(50)
  await expect(entries.first()).toHaveText(`An Nguyễn (${ME}) đã đổi vai trò của ${ME} từ quản trị viên thành biên tập viên`)
  await expect(days).toHaveCount(1)
  await more.click()
  await expect(entries).toHaveCount(100)
  await more.click()
  await expect(entries).toHaveCount(120)
  await expect(more).toHaveCount(0)
  await expect(days).toHaveText([/5\/1\/2026/, /4\/1\/2026/])
  await expect(entries.nth(118)).toHaveText('(tài khoản đã xóa) đã thêm (tài khoản đã xóa) làm biên tập viên')
  // An action from a newer server
  await expect(entries.last()).toHaveText(`${ME} something.new`)
})

test('on a phone the menu opens from the bar at the top, and the dialogs fit', async ({ page, api }) => {
  api.admin.join(ME, 'admin', 'Nguyễn Hoàng Bảo Trân', 'Tôn Nữ')
  api.admin.join(`${'long'.repeat(12)}@example.com`, 'admin')
  await page.setViewportSize({ width: 375, height: 740 })
  await page.goto('/admin')
  await expect(page.locator('.topbar')).toContainText('Quản trị')
  await expect(page.getByRole('navigation')).toHaveCount(0) // no bar with pages for learning at the bottom
  await page.getByRole('button', { name: 'Mở menu' }).click()
  await menu(page).getByText('Đội ngũ').click()
  await expect(heading(page, 'Đội ngũ')).toBeInViewport()
  await expect(menu(page).first()).not.toBeInViewport()
  await expectNoOverflow(page)
  for (const button of [page.getByRole('button', { name: 'Thêm người' }), row(page, 'long').getByRole('button', { name: 'Đổi vai trò' }), row(page, 'long').getByRole('button', { name: 'Gỡ' })]) {
    await button.click()
    const dialog = page.getByRole('dialog')
    await expect(dialog.getByRole('button', { name: 'Huỷ' })).toBeInViewport({ ratio: 1 })
    expect(await dialog.evaluate((d) => d.scrollWidth - d.clientWidth), 'overflow of the dialog in px').toBe(0)
    await page.keyboard.press('Escape')
    await expect(dialog).toHaveCount(0)
  }
})
