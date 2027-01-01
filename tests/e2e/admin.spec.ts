import type { Page } from '@playwright/test'
import { TOPICS } from '@schinese/shared'
import { agree, expect, expectNoOverflow, LEARNER, PASSWORD, test } from './fixtures'

const ME = LEARNER!
const LAN = 'lan@example.com'
const EDITOR_MENU = ['Tổng quan', 'Danh sách bài nghe', 'Danh sách bài', 'Tải nhiều bài', 'Chủ đề', 'Bộ phân loại']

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

test('an editor finds the area in the account menu, sees only what editors may open and comes back', async ({ page, api }) => {
  api.admin.join(ME, 'editor')
  await page.goto('/')
  await page.locator('.user-button').click()
  await page.locator('.user-menu').getByRole('link', { name: 'Trang quản trị' }).click()
  await expect(heading(page, 'Tổng quan')).toBeVisible()
  await expect(page).toHaveTitle(/^Tổng quan/)
  await expect(page.getByText('Bạn là biên tập viên.')).toBeVisible()
  await expect(menu(page)).toHaveText(EDITOR_MENU)
  for (const path of ['/admin/team', '/admin/log']) {
    await page.goto(path)
    await expect(heading(page, 'Không tìm thấy trang')).toBeVisible()
    await expect(menu(page)).toHaveText(EDITOR_MENU)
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
    await expect(menu(page)).toHaveText(EDITOR_MENU)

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

const topicRow = (page: Page, name: string) => page.locator('.staff-topics li').filter({ has: page.getByText(name, { exact: true }) })
const word = (page: Page, text: string) => page.locator('.staff-chips').getByRole('button', { name: text, exact: true })
const FOOTBALL = '昨天的足球比赛很精彩，我们的球队赢了，球员和教练都很高兴。'

test('an editor reads topics and classifier but changes nothing', async ({ page, api }) => {
  api.admin.join(ME, 'editor')
  api.admin.topic('food').hidden = true
  await page.goto('/admin')
  await page.locator('main').getByRole('link', { name: /^Chủ đề/ }).click()
  await expect(topicRow(page, 'Ẩm thực')).toContainText('Đã ẩn')
  await expect(page.locator('.staff-topics li')).toHaveCount(22)
  await expect(page.locator('main').getByRole('button')).toHaveCount(0)
  await topicRow(page, 'Thể thao').click()
  await expect(heading(page, 'Thể thao')).toBeVisible()
  await expect(page).toHaveTitle(/^Thể thao/)
  await expect(page.locator('.staff-chips li').first()).toBeVisible()
  await expect(page.locator('.staff-chips').getByRole('button')).toHaveCount(0)
  await expect(page.getByRole('button', { name: /Sửa|Ẩn|Gộp|Thêm từ/ })).toHaveCount(0)
  await menu(page).getByText('Bộ phân loại').click()
  await page.getByLabel('Bài tiếng Trung').fill(FOOTBALL)
  await expect(page.getByRole('status')).toContainText('Chắc chắn: Thể thao')
  await expect(page.locator('main').getByRole('spinbutton')).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Lưu' })).toHaveCount(0)
  expect(asked(api).sort()).toEqual(['GET /admin/ai', 'GET /admin/topics'])
})

test.describe('topics', () => {
  test.use({ failures: [409, 500] })
  test.beforeEach(({ api }) => { api.admin.join(ME, 'admin') })

  test('are put into another order with the keyboard', async ({ page, api }) => {
    await page.goto('/admin/topics')
    const names = page.locator('.staff-topics b')
    await page.getByRole('button', { name: 'Sắp xếp' }).click()
    await expect(page.getByRole('button', { name: 'Đưa lên: Ẩm thực' })).toBeDisabled()
    await page.getByRole('button', { name: 'Đưa lên: Sức khỏe' }).focus()
    await page.keyboard.press('Enter')
    await expect(names.nth(1)).toHaveText('Sức khỏe')
    await expect(page.getByRole('button', { name: 'Đưa lên: Sức khỏe' })).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(names.nth(0)).toHaveText('Sức khỏe')
    // Cannot go further up, so the focus waits on the other button
    await expect(page.getByRole('button', { name: 'Đưa xuống: Sức khỏe' })).toBeFocused()
    expect(asked(api)).toEqual(['GET /admin/topics'])
    await page.getByRole('button', { name: 'Lưu thứ tự' }).click()
    await expect(page.locator('.toast')).toContainText('Đã lưu thứ tự chủ đề')
    await page.reload()
    await expect(names.first()).toHaveText('Sức khỏe')

    // Given up: nothing changes
    await page.getByRole('button', { name: 'Sắp xếp' }).click()
    await page.getByRole('button', { name: 'Thứ tự mặc định' }).click()
    await expect(names.first()).toHaveText('Ẩm thực')
    await page.getByRole('button', { name: 'Huỷ' }).click()
    await expect(names.first()).toHaveText('Sức khỏe')
  })

  test('are renamed, hidden and restored', async ({ page, api }) => {
    await page.goto('/admin/topics/food')
    await expect(page.getByRole('button', { name: 'Khôi phục' })).toHaveCount(0)
    await page.getByRole('button', { name: 'Sửa', exact: true }).click()
    const dialog = page.getByRole('dialog')
    await expect(dialog.getByLabel('Tên tiếng Việt')).toBeFocused()
    await dialog.getByLabel('Tên tiếng Việt').fill('Món ăn')
    await dialog.getByLabel('Biểu tượng cảm xúc').fill('food')
    await agree(page, 'Lưu')
    await expect(dialog.getByRole('alert')).toHaveText('Hãy nhập đúng một biểu tượng cảm xúc.')
    await dialog.getByLabel('Biểu tượng cảm xúc').fill('🍲')
    await dialog.getByLabel('Màu').press('ArrowRight')
    await agree(page, 'Lưu')
    await expect(heading(page, 'Món ăn')).toBeVisible()
    await expect(page).toHaveTitle(/^Món ăn/)
    expect(api.admin.topic('food')).toMatchObject({ nameVi: 'Món ăn', emoji: '🍲', color: 25 })

    await page.getByRole('button', { name: 'Ẩn' }).click()
    await agree(page, 'Ẩn')
    await expect(page.getByText('Chủ đề đang ẩn nên không được gợi ý cho bài đọc.')).toBeVisible()
    await page.getByRole('button', { name: 'Khôi phục' }).click()
    await expect(dialog.getByRole('button', { name: 'Huỷ' })).toBeFocused()
    await agree(page, 'Khôi phục')
    await expect(heading(page, 'Ẩm thực')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Khôi phục' })).toHaveCount(0)
    await expect(page.getByText('Chủ đề đang ẩn')).toHaveCount(0)
  })

  test('are merged and taken apart; the words then speak for the other one', async ({ page }) => {
    await page.goto('/admin/topics/sports')
    await page.getByRole('button', { name: 'Gộp' }).click()
    const dialog = page.getByRole('dialog')
    await dialog.getByRole('button', { name: /^Gộp vào/ }).click()
    await expect(dialog.getByRole('group', { name: 'Gộp vào' }).getByRole('button')).toHaveCount(TOPICS.length - 1)
    await dialog.getByRole('button', { name: /Sức khỏe/ }).click()
    await agree(page, 'Gộp')
    await expect(page.getByText('Từ của chủ đề này đang tính điểm cho: Sức khỏe')).toBeVisible()

    await menu(page).getByText('Bộ phân loại').click()
    await page.getByLabel('Bài tiếng Trung').fill(FOOTBALL)
    await expect(page.getByRole('status')).toContainText('Chắc chắn: Sức khỏe')
    await menu(page).getByText('Chủ đề').click()
    await expect(topicRow(page, 'Thể thao')).toContainText('Gộp vào Sức khỏe')
    // No chains
    await topicRow(page, 'Sức khỏe').filter({ hasNotText: 'Gộp vào' }).click()
    await expect(page.getByText('Đang nhận từ của các chủ đề gộp vào đây: Thể thao')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Gộp' })).toHaveCount(0)

    await page.getByRole('link', { name: 'Quay lại chủ đề' }).click()
    await topicRow(page, 'Thể thao').click()
    await page.getByRole('button', { name: 'Tách ra' }).click()
    await agree(page, 'Tách ra')
    await expect(page.getByRole('button', { name: 'Gộp' })).toBeVisible()
  })

  test('words are found, added, weighted and taken away', async ({ page, api }) => {
    await page.goto('/admin/topics/sports')
    await expect(page.locator('.staff-chips li')).toHaveCount(120)
    await page.getByRole('button', { name: 'Xem thêm' }).click()
    await expect(page.locator('.staff-chips li').nth(120)).toBeVisible()
    await page.getByRole('button', { name: 'Thêm từ' }).click()
    const dialog = page.getByRole('dialog')
    await dialog.getByRole('textbox').fill('测试词， ai测试\nbóng')
    await expect(dialog).toContainText('Chưa dùng được: bóng')
    await dialog.getByRole('button', { name: '2', exact: true }).click()
    await agree(page, 'Thêm')
    await expect(dialog.getByRole('alert')).toContainText('Mỗi từ chỉ gồm chữ Hán')
    await dialog.getByRole('textbox').fill('测试词， ai测试 测试词')
    await agree(page, 'Thêm')
    await expect(page.locator('.toast')).toContainText('Đã lưu 2 từ')
    expect(api.admin.topics.words).toEqual([{ slug: 'sports', word: '测试词', weight: 2 }, { slug: 'sports', word: 'AI测试', weight: 2 }])
    // What was changed stands first
    await expect(page.locator('.staff-chips li').first()).toHaveText('测试词2')

    await page.getByRole('searchbox', { name: 'Tìm từ' }).fill('教练')
    await word(page, '教练').click()
    await dialog.getByRole('button', { name: 'Bỏ' }).click()
    await agree(page, 'Lưu')
    await expect(page.getByText('Không có từ nào.')).toBeVisible()
    await page.getByRole('button', { name: /^Đã bỏ/ }).click()
    await expect(page.getByRole('button', { name: /^Đã bỏ/ })).toHaveText('Đã bỏ 1')
    await word(page, '教练').click()
    await dialog.getByRole('button', { name: '1', exact: true }).click()
    await agree(page, 'Lưu')
    await expect(page.getByRole('button', { name: /^Đã bỏ/ })).toHaveText('Đã bỏ 0')
    expect(api.admin.topics.words).toHaveLength(2)
  })

  test('an unknown topic is named as such, and a failed change stays open', async ({ page, api }) => {
    await page.goto('/admin/topics/does-not-exist')
    await expect(heading(page, 'Không tìm thấy chủ đề')).toBeVisible()
    await page.goto('/admin/topics/food')
    await page.getByRole('button', { name: 'Ẩn' }).click()
    api.down = true
    await agree(page, 'Ẩn')
    await expect(page.getByRole('dialog').getByRole('alert')).toHaveText('Không kết nối được máy chủ. Hãy thử lại sau.')
    api.down = false
    await agree(page, 'Ẩn')
    await expect(page.getByRole('dialog')).toHaveCount(0)
    await expect(page.getByText('Chủ đề đang ẩn')).toBeVisible()
  })
})

test.describe('classifier', () => {
  test.use({ failures: [500] })
  test.beforeEach(({ api }) => { api.admin.join(ME, 'admin') })

  test('sorts a text at once, says why, and sends it nowhere', async ({ page, api }) => {
    await page.goto('/admin/classifier')
    const status = page.getByRole('status')
    await expect(status).toHaveText('Dán một bài vào để xem kết quả.')
    const text = page.getByLabel('Bài tiếng Trung')
    await text.fill(FOOTBALL)
    await expect(status).toContainText('Chắc chắn: Thể thao')
    const first = page.getByRole('list', { name: 'Chủ đề được gợi ý' }).getByRole('listitem').first()
    await expect(first).toContainText('Thể thao')
    await expect(first).toContainText('教练')
    await text.fill('教练')
    await expect(status).toContainText('Chưa chắc, cần người chọn chủ đề')
    await expect(status).toContainText('mới có 1 từ khác nhau, cần ít nhất 3.')
    await text.fill('Xin chào')
    await expect(status).toContainText('Không có từ nào quen thuộc')
    await text.fill('球'.repeat(10_001))
    await expect(status).toContainText('Bài có 10.001 chữ Hán, tối đa 10.000.')
    expect(asked(api).sort()).toEqual(['GET /admin/ai', 'GET /admin/topics'])
  })

  test('numbers count in the box before they are saved', async ({ page, api }) => {
    await page.goto('/admin/classifier')
    const status = page.getByRole('status')
    const words = page.getByRole('spinbutton', { name: /Số từ khác nhau/ })
    const save = page.getByRole('button', { name: 'Lưu' })
    await page.getByLabel('Bài tiếng Trung').fill(FOOTBALL)
    await expect(status).toContainText('Chắc chắn')
    await expect(save).toBeDisabled()
    await words.fill('20')
    await expect(status).toContainText('cần ít nhất 20.')
    await words.fill('0')
    await expect(page.getByRole('alert')).toHaveText('Nhập số từ 1 đến 20.')
    await expect(save).toBeDisabled()
    await words.fill('4')
    api.down = true
    await save.click()
    await expect(page.getByRole('alert')).toHaveText('Không kết nối được máy chủ. Hãy thử lại sau.')
    await expect(words).toHaveValue('4')
    api.down = false
    await save.click()
    await expect(page.locator('.toast')).toContainText('Đã lưu bộ phân loại')
    expect(api.admin.topics.classifier).toEqual({ minWords: 4 })
    await page.reload()
    await expect(words).toHaveValue('4')
    await page.getByRole('button', { name: 'Số mặc định' }).click()
    await save.click()
    await expect(save).toBeDisabled()
    expect(api.admin.topics.classifier).toEqual({})
  })
})

test('the log tells what was done to topics', async ({ page, api }) => {
  const me = api.admin.join(ME, 'admin')
  api.admin.note('classifier.changed', me, null)
  api.admin.note('topic.words', me, null, { topic: 'food', words: 12 })
  api.admin.note('topic.merged', me, null, { topic: 'city', into: 'society' })
  api.admin.note('topic.hidden', me, null, { topic: 'from-the-future' })
  await page.goto('/admin/log')
  await expect(page.locator('.staff-log p')).toHaveText([
    `${ME} đã ẩn chủ đề from-the-future`, `${ME} đã gộp chủ đề Đô thị vào chủ đề Xã hội`,
    `${ME} đã sửa 12 từ của chủ đề Ẩm thực`, `${ME} đã đổi các con số của bộ phân loại`,
  ])
})
