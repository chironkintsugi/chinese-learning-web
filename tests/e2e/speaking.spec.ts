import { SCENARIOS } from '../../src/scenarios'
import { agree, expect, hear, pause, seed, spoken, stored, test } from './fixtures'

const scene = SCENARIOS[0]

test('a whole conversation by voice is saved to history', async ({ page }) => {
  await page.goto(`/speaking/${scene.id}`)
  await page.getByRole('button', { name: 'Đã hiểu, bắt đầu nào!' }).click()
  await expect.poll(() => spoken(page)).toContain(scene.turns[0].say)
  const mic = page.locator('.talk-mic button')
  for (const [i, turn] of scene.turns.entries()) {
    await expect(page.locator('.msg:not(.mine) .bubble:not(.dots)')).toHaveCount(i + 1)
    await hear(page, turn.sample)
    await expect(mic).toBeEnabled()
    await mic.click()
    await expect(mic).toHaveClass(/\bon\b/)
    await mic.click()
    await expect(page.locator('.msg.mine')).toHaveCount(i + 1)
  }
  await expect(page.locator('.talk-end')).toContainText('Hoàn thành hội thoại')
  const { talks } = await stored(page)
  expect(talks).toHaveLength(1)
  expect(talks[0].lines).toHaveLength(scene.turns.length * 2 + 1)
})

test('thinking for a while before the answer does not lose it', async ({ page }) => {
  await page.clock.install()
  await page.goto(`/speaking/${scene.id}`)
  await page.getByRole('button', { name: 'Đã hiểu, bắt đầu nào!' }).click()
  const mic = page.locator('.talk-mic button')
  await mic.click()
  await expect(mic).toHaveClass(/\bon\b/)
  await pause(page, '')
  await hear(page, scene.turns[0].sample)
  await mic.click()
  await expect(page.locator('.msg.mine')).toContainText(scene.turns[0].sample)
})

test('leaving in the middle keeps what was said, once', async ({ page }) => {
  await page.goto('/speaking')
  await page.locator(`a[href="/speaking/${scene.id}"]`).first().click()
  await page.getByRole('button', { name: 'Đã hiểu, bắt đầu nào!' }).click()
  await page.getByRole('button', { name: 'Gõ thay vì nói' }).click()
  await page.locator('.talk-type input').fill('你好')
  await page.keyboard.press('Enter')
  await expect(page.locator('.msg:not(.mine) .bubble:not(.dots)')).toHaveCount(2)
  await page.goBack()
  await expect(page.locator('.toast')).toContainText('Đã lưu buổi nói')
  const { talks } = await stored(page)
  expect(talks).toHaveLength(1)
  expect(talks[0].lines).toHaveLength(3)
})

test('ending early is not called complete, and is saved once', async ({ page }) => {
  await page.goto(`/speaking/${scene.id}`)
  await page.getByRole('button', { name: 'Đã hiểu, bắt đầu nào!' }).click()
  await page.getByRole('button', { name: 'Gõ thay vì nói' }).click()
  await page.locator('.talk-type input').fill('你好')
  await page.keyboard.press('Enter')
  await page.getByRole('button', { name: 'Kết thúc' }).click()
  await expect(page.locator('.talk-end h2')).toHaveText('Đã kết thúc buổi luyện')
  await page.getByRole('link', { name: 'Quay lại' }).click()
  await expect(page).toHaveURL(/\/speaking$/)
  expect((await stored(page)).talks).toHaveLength(1)
})

test('a recognition error falls back to typing', async ({ page }) => {
  await page.goto(`/speaking/${scene.id}`)
  await page.getByRole('button', { name: 'Đã hiểu, bắt đầu nào!' }).click()
  await hear(page, 'ERR')
  const mic = page.locator('.talk-mic button')
  await expect(mic).toBeEnabled()
  await mic.click()
  await expect(mic).toHaveClass(/\bon\b/)
  await mic.click()
  const input = page.locator('.talk-type input')
  await input.fill('abc')
  await page.keyboard.press('Enter')
  await expect(page.locator('.talk-foot .error')).toContainText('chữ Hán')
  await input.fill('你好')
  await page.keyboard.press('Enter')
  await expect(page.locator('.msg.mine')).toHaveCount(1)
})

test('custom scenario: validate, create, delete', async ({ page }) => {
  await page.goto('/speaking')
  await page.locator('.create-box').click()
  await page.getByRole('button', { name: 'Tạo và luyện ngay' }).click()
  await expect(page.locator('.modal .error')).toContainText('tên')
  await page.getByLabel('Tên tình huống').fill('Mua vé')
  await page.getByLabel('Câu của đối tác, lượt 1').fill('你要去哪儿？')
  await page.getByLabel('Từ gợi ý, lượt 1').fill('上海, 火车票')
  await page.getByRole('button', { name: 'Tạo và luyện ngay' }).click()
  await page.getByRole('button', { name: 'Đã hiểu, bắt đầu nào!' }).click()
  await expect(page.locator('.hints')).toContainText('火车票')
  await page.goto('/speaking')
  await page.getByRole('button', { name: 'Xóa Mua vé' }).click()
  await agree(page, 'Xóa kịch bản')
  await expect(page.locator('.create-box')).toBeVisible()
})

test.describe('without speech recognition', () => {
  test.use({ recognition: false })
  test('typing is the default', async ({ page }) => {
    await page.goto(`/speaking/${scene.id}`)
    await page.getByRole('button', { name: 'Đã hiểu, bắt đầu nào!' }).click()
    await expect(page.locator('.talk-type input')).toBeVisible()
  })
})

test('a practiced scenario is marked', async ({ page }) => {
  await seed(page, { talks: [{ id: '1', scenarioId: scene.id, title: scene.title, partner: scene.partner, at: 1, lines: [], used: 1, total: 2 }] })
  await page.goto('/speaking')
  await expect(page.locator('.scenario', { hasText: 'Đã luyện' })).toHaveCount(1)
})
