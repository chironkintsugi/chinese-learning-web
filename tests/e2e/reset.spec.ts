import { type Page } from '@playwright/test'
import { CODE, day, enterCode, expect, LEARNER, PASSWORD, seed, stored, test } from './fixtures'

const code = (page: Page) => page.getByLabel('Mã xác nhận')
const password = (page: Page) => page.getByRole('textbox', { name: 'Mật khẩu mới' })
const alert = (page: Page) => page.getByRole('alert')
const finish = (page: Page) => page.getByRole('button', { name: 'Đổi mật khẩu và đăng nhập' }).click()
const resetting = (page: Page) => page.evaluate(() => sessionStorage.getItem('clw:resetting'))

async function ask(page: Page, email = LEARNER!) {
  await page.getByLabel('Email').fill(email)
  await page.getByRole('button', { name: 'Gửi mã' }).click()
}

test.describe('signed out', () => {
  test.use({ visitor: true })

  test('by keyboard, with a reload before the code, to the page that was asked for and with unsent progress', async ({ page, api }) => {
    await seed(page, { checkins: [day()] })
    await page.goto('/dictionary?q=学习')
    await page.getByLabel('Email').fill(LEARNER!)
    await page.getByRole('link', { name: 'Quên mật khẩu?' }).focus()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL('/reset-password')
    await expect(page.getByLabel('Email')).toHaveValue(LEARNER!)
    await expect(page.getByLabel('Email')).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(code(page)).toBeFocused()
    await page.reload()
    await expect(page.getByText(LEARNER!)).toBeVisible()
    await expect(code(page)).toBeFocused()
    await page.keyboard.type(CODE)
    await expect(password(page)).toHaveCount(0)
    await page.keyboard.press('Enter')
    await expect(password(page)).toBeFocused()
    await expect(password(page)).toHaveAttribute('autocomplete', 'new-password')
    await page.keyboard.type('something new')
    await page.keyboard.press('Enter')
    await expect(page.locator('.sidebar')).toBeVisible()
    expect(decodeURI(page.url())).toContain('/dictionary?q=学习')
    expect(api.accounts.get(LEARNER!)).toBe('something new')
    expect(await resetting(page)).toBeNull()
    await expect.poll(() => api.data().all('checkins')).toEqual([{ day: day() }])
  })

  test('the way back and another email', async ({ page, api }) => {
    api.accounts.set('binh@example.com', '0123456789')
    await page.goto('/stats')
    await page.getByRole('link', { name: 'Quên mật khẩu?' }).click()
    await ask(page)
    await enterCode(page)
    await password(page).fill('something new')
    await page.getByRole('button', { name: 'Dùng email khác' }).click()
    await expect(page.getByLabel('Email')).toHaveValue(LEARNER!)
    await ask(page)
    await expect(code(page)).toHaveValue('')
    await enterCode(page)
    await expect(password(page)).toHaveValue('')
    await page.reload() // neither the code nor the password is remembered
    await expect(code(page)).toHaveValue('')

    // Going back and typing another address does not lead to the code of the first
    await page.goBack()
    await page.getByLabel('Email').fill('binh@example.com')
    await page.getByRole('link', { name: 'Quên mật khẩu?' }).click()
    await expect(page.getByLabel('Email')).toHaveValue('binh@example.com')
    await page.getByRole('link', { name: 'Quay lại đăng nhập' }).click()
    await page.getByLabel('Email').fill('binh@example.com')
    await page.getByRole('textbox', { name: 'Mật khẩu' }).fill('0123456789')
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL('/stats')
  })

  test.describe('when the server refuses', () => {
    test.use({ failures: [400, 404, 429, 500, 503] })

    test('explains every failure of the first step and keeps what was typed', async ({ page, api }) => {
      await page.goto('/reset-password')
      await ask(page, 'nobody@example.com')
      await expect(alert(page)).toContainText('Chưa có tài khoản nào dùng email này.')
      await expect(alert(page).getByRole('link', { name: 'Tạo tài khoản' })).toHaveAttribute('href', '/register')
      api.mail = false
      await ask(page)
      await expect(alert(page)).toContainText('Chưa gửi được email.')
      api.mail = true
      api.down = true
      await page.getByRole('button', { name: 'Gửi mã' }).click()
      await expect(alert(page)).toContainText('Không kết nối được máy chủ.')
      await expect(page.getByLabel('Email')).toHaveValue(LEARNER!)
      api.down = false
      await page.route('**/api/auth/password/reset', (r) => r.fulfill({ status: 429, json: { error: { code: 'too_many_requests', message: '' } } }), { times: 1 })
      await page.getByRole('button', { name: 'Gửi mã' }).click()
      await expect(alert(page)).toContainText('Bạn đã thử quá nhiều lần.')
      await page.getByRole('button', { name: 'Gửi mã' }).click()
      await expect(code(page)).toBeVisible()
    })

    test('explains every failure of the later steps, and a new code works', async ({ page, api }) => {
      await page.goto('/reset-password')
      await ask(page)
      await enterCode(page, '000000')
      await expect(alert(page)).toHaveText('Mã chưa đúng. Hãy kiểm tra lại.')
      await expect(password(page)).toHaveCount(0)
      await enterCode(page)
      await password(page).fill('short')
      await finish(page)
      expect(api.calls).not.toContain('POST /auth/password/reset/confirm') // stopped by the browser: too short
      await password(page).fill('something new')
      api.down = true
      await finish(page)
      await expect(alert(page)).toContainText('Không kết nối được máy chủ.')
      await expect(password(page)).toHaveValue('something new')
      api.down = false
      api.resets.clear() // too old, guessed too often, or used by another reset
      await finish(page)
      await expect(alert(page)).toContainText('Hãy lấy mã mới.')
      await page.getByRole('button', { name: 'Gửi lại mã' }).click()
      await expect(page.getByRole('status')).toContainText('Đã gửi mã mới.')
      await expect(alert(page)).toBeHidden()
      await expect(code(page)).toHaveValue('')
      await enterCode(page)
      await expect(password(page)).toHaveValue('something new')
      await finish(page)
      await expect(page.locator('.sidebar')).toBeVisible()
      await expect(page).toHaveURL('/')
    })

    test('an account deleted meanwhile', async ({ page, api }) => {
      await page.goto('/reset-password')
      await ask(page)
      await enterCode(page)
      await password(page).fill('something new')
      api.accounts.delete(LEARNER!)
      await finish(page)
      await expect(alert(page)).toContainText('Hãy lấy mã mới.')
      await page.getByRole('button', { name: 'Gửi lại mã' }).click()
      await expect(alert(page).getByRole('link', { name: 'Tạo tài khoản' })).toBeVisible()
    })
  })
})

test('signed in: from the password dialog, only for the own email, and back to the profile', async ({ page, api }) => {
  await seed(page, { checkins: [day()] })
  // A code that somebody else had asked for in this tab is not offered
  await page.addInitScript(() => {
    if (!sessionStorage.once) sessionStorage.setItem('clw:resetting', JSON.stringify({ id: 'x', email: 'other@example.com' }))
    sessionStorage.once = '1'
  })
  await page.goto('/profile')
  await page.getByRole('button', { name: 'Đổi mật khẩu' }).click()
  await page.getByRole('dialog').getByRole('link', { name: 'Quên mật khẩu?' }).click()
  await expect(page.getByLabel('Email')).toHaveValue(LEARNER!)
  await expect(page.getByLabel('Email')).toHaveAttribute('readonly')
  await page.getByRole('link', { name: 'Quay lại' }).click()
  await expect(page).toHaveURL('/profile')
  await page.goBack()
  await page.getByRole('button', { name: 'Gửi mã' }).click()
  await expect(page.getByRole('button', { name: 'Dùng email khác' })).toHaveCount(0)
  await enterCode(page)
  await password(page).fill('something new')
  await finish(page)
  await expect(page).toHaveURL('/profile')
  await expect(page.getByRole('heading', { name: 'Cách đăng nhập' })).toBeVisible()
  expect(api.accounts.get(LEARNER!)).not.toBe(PASSWORD)
  expect((await stored(page)).checkins).toEqual([day()])
})
