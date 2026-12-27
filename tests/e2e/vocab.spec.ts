import { LEVELS, WORDS, wordsOf } from '../../src/vocab'
import { agree, expect, seed, stored, test } from './fixtures'

const set = wordsOf(LEVELS[0].parts[0].words)

test('flashcards: flip, rate, forgotten words come back', async ({ page }) => {
  await page.goto('/vocabulary/hsk-1-1/practice')
  await page.getByRole('button', { name: 'Bắt đầu luyện tập' }).click()
  const counter = page.locator('.drill-top h1')
  await expect(counter).toHaveText('1 / 20')
  await page.keyboard.press('1') // no rating before the card is flipped
  await expect(counter).toHaveText('1 / 20')
  await page.keyboard.press('Space')
  await expect(page.locator('.ratings')).toContainText('4 ngày')
  await page.keyboard.press('3')
  await expect(counter).toHaveText('2 / 20')
  expect((await stored(page)).cards[set[0].id].days).toBe(1)
  await page.keyboard.press('Space')
  await expect(page.locator('.ratings')).toBeVisible()
  await page.keyboard.press('1')
  await expect(counter).toHaveText('3 / 21')
})

test('typing: accepts pinyin without tones and suggests a rating', async ({ page }) => {
  await page.goto('/vocabulary/hsk-1-1/practice')
  await page.locator('.mode', { hasText: 'Gõ từ' }).click()
  await page.getByRole('button', { name: 'Bắt đầu luyện tập' }).click()
  const input = page.locator('.answer-form input')
  await input.fill(set[0].pinyin.normalize('NFD').replace(/[\u0300-\u036f]/g, ''))
  await page.keyboard.press('Enter')
  await expect(page.locator('.verdict')).toContainText('Chính xác')
  await expect(page.locator('.suggested')).toContainText('Tốt')
  await page.keyboard.press('Enter')
  await input.fill('zzz')
  await page.keyboard.press('Enter')
  await expect(page.locator('.verdict')).toContainText('Chưa đúng')
  await expect(page.locator('.suggested')).toContainText('Lại')
})

test('mixed mode runs to the end and due words show up for review', async ({ page }) => {
  await seed(page, { skipClozeIntro: true })
  await page.goto('/vocabulary/hsk-1-1/practice')
  await page.locator('.mode', { hasText: 'Hỗn hợp' }).click()
  await page.getByRole('button', { name: 'Bắt đầu luyện tập' }).click()
  for (let i = 0; i < 20; i++) {
    await expect(page.locator('.drill-top h1')).toHaveText(`${i + 1} / 20`)
    const answer = page.locator('.answer-form').getByRole('button', { name: 'Hiện đáp án' })
    if (await answer.count()) await answer.click()
    else await page.keyboard.press('Space')
    await expect(page.locator('.ratings')).toBeVisible()
    await page.keyboard.press('4')
  }
  await expect(page.getByRole('heading', { name: 'Hoàn thành buổi luyện!' })).toBeVisible()
  expect(Object.keys((await stored(page)).cards)).toHaveLength(20)
})

test('words that left their level with HSK 3.0 are still reviewed', async ({ page }) => {
  const card = { due: 0, days: 1, ease: 2.5 }
  await seed(page, { cards: { 北京: card, 红: card } })
  await page.goto('/vocabulary')
  await expect(page.locator('.due-banner')).toContainText('Bạn có 2 từ cần ôn')
  await page.getByRole('link', { name: 'Ôn ngay' }).click()
  await page.getByRole('button', { name: 'Bắt đầu luyện tập' }).click()
  await expect(page.locator('.drill-top h1')).toHaveText('1 / 2')
  await page.goto('/vocabulary/learned')
  await expect(page.locator('.word-list li')).toHaveCount(2)
})

test('sets carry the name of their topic', async ({ page }) => {
  await page.goto('/vocabulary/hsk-1')
  const [first, second] = LEVELS[0].parts
  await expect(page.locator('.parts li').first()).toContainText(first.topic)
  await expect(page.locator('.parts li').nth(1)).toContainText(`Phần 2 · ${second.words.length} từ`)
  await page.goto('/games/quiz?set=hsk-1-2')
  await expect(page.getByRole('combobox', { name: 'Phần' }).locator('option:checked')).toHaveText(`2. ${second.topic}`)
})

test.describe('when a file does not load', () => {
  test.use({ failures: [500] })
  test('words of a higher level load when needed, also after a failure', async ({ page }) => {
    const asked: string[] = []
    page.on('request', (r) => { if (r.url().includes('hsk-')) asked.push(r.url()) })
    await page.goto('/vocabulary')
    await expect(page.locator('.level-card')).toHaveCount(7)
    expect(asked.filter((u) => u.endsWith('.txt'))).toEqual([])

    await page.route('**/hsk-4*.txt', (route) => route.fulfill({ status: 500, body: '' }))
    await page.goto('/vocabulary/hsk-4-1/practice')
    await expect(page.getByRole('alert')).toContainText('Không tải được từ')
    await page.goto('/games/quiz?set=hsk-4-1')
    await expect(page.getByRole('alert')).toContainText('Không tải được từ')
    // What a server without the file may answer
    await page.route('**/hsk-4*.txt', (route) => route.fulfill({ contentType: 'text/html', body: '<!doctype html>' }))
    await page.getByRole('button', { name: 'Thử lại' }).click()
    await expect(page.getByRole('alert')).toBeVisible()
    await page.unroute('**/hsk-4*.txt')
    await page.getByRole('button', { name: 'Thử lại' }).click()
    await page.locator('.start').click()
    await expect(page.locator('.options button')).toHaveCount(4)
    await page.goto('/vocabulary/hsk-4-1/practice')
    await page.getByRole('button', { name: 'Bắt đầu luyện tập' }).click()
    await expect(page.locator('.word-card .hanzi')).toHaveText(LEVELS[3].parts[0].words[0].id)
  })
})

test('a level with many sets folds its topics', async ({ page }) => {
  const { parts } = LEVELS[6]
  const card = { due: Date.now() + 9e8, days: 5, ease: 2.5 }
  const [first, next] = [...new Set(parts.map((p) => p.topic))]
  await seed(page, { cards: Object.fromEntries(parts.filter((p) => p.topic === first).flatMap((p) => p.words.map((w) => [w.id, card]))) })
  await page.goto('/vocabulary/hsk-7')
  const open = page.locator('.group-head[aria-expanded="true"]')
  await expect(open).toHaveCount(1)
  await expect(open).toContainText(next) // the topic to go on with
  await page.locator('.group-head').first().click()
  await expect(open).toHaveCount(2)
  await expect(page.locator('.parts li').first()).toContainText(first)
  await page.getByRole('button', { name: 'Đang học' }).click()
  await expect(page.locator('.group-head')).toHaveCount(1)
})

test('somebody who has learned every word', async ({ page }) => {
  const ids = LEVELS.flatMap((l) => l.words.map((w) => w.id))
  const now = Date.now()
  await seed(page, { cards: Object.fromEntries(ids.map((id, i) => [id, { due: i < 5 ? 1 : now + 9e8 + i, days: 30, ease: 2.5 }])) })
  await page.goto('/vocabulary/learned')
  await expect(page.locator('.hero')).toContainText(`${ids.length} từ`)
  await expect(page.locator('.word-list li')).toHaveCount(100)
  await page.getByRole('button', { name: 'Xem thêm từ' }).click()
  await expect(page.locator('.word-list li')).toHaveCount(200)
  await page.goto('/vocabulary')
  await expect(page.locator('.due-banner')).toContainText('Bạn có 5 từ cần ôn')
  await page.goto('/vocabulary/hsk-7')
  await expect(page.locator('.level-progress')).toContainText('100% đã thuộc')
  await page.goto('/')
  await expect(page.locator('.next')).toContainText('Bạn có 5 từ cần ôn')
})

test('review page lists only due words', async ({ page }) => {
  const [a, b] = set
  await seed(page, { cards: { [a.id]: { due: 1, days: 1, ease: 2.5 }, [b.id]: { due: Date.now() + 9e8, days: 30, ease: 2.5 } } })
  await page.goto('/vocabulary')
  await expect(page.locator('.due-banner')).toContainText('1 từ')
  await page.goto('/vocabulary/review/practice')
  await page.getByRole('button', { name: 'Bắt đầu luyện tập' }).click()
  await expect(page.locator('.word-card .hanzi')).toHaveText(a.id)
  await page.goto('/vocabulary/learned')
  await expect(page.locator('.word-list li')).toHaveCount(2)
})

test('word lists: create, rename, practice saved words, delete', async ({ page }) => {
  await page.goto('/word-lists')
  await page.getByRole('button', { name: 'Tạo danh sách từ' }).first().click()
  await page.getByRole('textbox', { name: 'Tên danh sách' }).fill('Du lịch')
  await page.getByRole('button', { name: 'Lưu', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Du lịch' })).toBeVisible()
  await page.getByRole('button', { name: 'Đổi tên' }).click()
  await page.getByRole('textbox', { name: 'Tên danh sách' }).fill('Sân bay')
  await page.getByRole('button', { name: 'Lưu', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Sân bay' })).toBeVisible()
  const listUrl = page.url()

  await page.goto('/dictionary?q=登机牌') // in no HSK level, so it has no example sentence
  expect(WORDS.has('登机牌')).toBe(false)
  await page.getByRole('button', { name: 'Lưu 登机牌 vào danh sách từ' }).click()
  await page.getByRole('checkbox', { name: /Sân bay/ }).check()
  await page.keyboard.press('Escape')
  await expect(page.locator('.nav .badge')).toHaveText('1')

  await page.goto(listUrl)
  await page.getByRole('link', { name: 'Luyện tập', exact: true }).click()
  await page.getByRole('button', { name: 'Bắt đầu luyện tập' }).click()
  await expect(page.locator('.word-card .hanzi')).toHaveText('登机牌')

  await page.goto(listUrl)
  await page.getByRole('button', { name: 'Xóa', exact: true }).click()
  await expect(page.getByRole('dialog')).toContainText('Sân bay')
  await agree(page, 'Xóa danh sách')
  await expect(page).toHaveURL(/word-lists$/)
  expect((await stored(page)).lists).toEqual([])
})
