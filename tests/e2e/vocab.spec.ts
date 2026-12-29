import { readFileSync } from 'node:fs'
import type { Page } from '@playwright/test'
import { LEVELS, WORDS, wordsOf } from '../../src/vocab'
import { agree, expect, expectNoOverflow, seed, spoken, stored, test } from './fixtures'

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

test('practicing a word before its day does not move its schedule', async ({ page }) => {
  const at = new Date()
  const card = { due: new Date(at.getFullYear(), at.getMonth(), at.getDate() + 3).getTime(), days: 5, ease: 2.5, reviewedAt: 1 }
  await seed(page, { cards: Object.fromEntries(set.map((w) => [w.id, card])) })
  await page.goto('/vocabulary/hsk-1-1/practice')
  await page.getByRole('button', { name: 'Bắt đầu luyện tập' }).click()
  await page.keyboard.press('Space')
  await expect(page.locator('.flip-note')).toContainText('chưa đến hạn')
  await expect(page.locator('.r-easy')).toContainText('3 ngày')
  await page.keyboard.press('4')
  await expect(page.locator('.drill-top h1')).toHaveText('2 / 20')
  expect(Object.values((await stored(page)).cards)).toEqual(set.map(() => card))
})

test('the head of a level counts the sets that the filter leaves', async ({ page }) => {
  await seed(page, { cards: { [set[0].id]: { due: 0, days: 1, ease: 2.5 } } })
  await page.goto('/vocabulary/hsk-1')
  await page.getByRole('button', { name: 'Đang học', exact: true }).click()
  await expect(page.locator('.group-head small').first()).toHaveText(`1 bộ · ${LEVELS[0].parts[0].words.length} từ`)
})

for (const [mode, front, back] of [['Thẻ flashcard', '.pinyin', '.card-meaning'], ['Đảo ngược', '.blank', '.card-word']]) {
  test(`${mode}: the card turns over and back`, async ({ page }) => {
    await page.goto('/vocabulary/hsk-1-1/practice')
    await page.locator('.mode', { hasText: mode }).click()
    await page.getByRole('button', { name: 'Bắt đầu luyện tập' }).click()
    const card = page.locator('.word-card')
    await expect(card.locator(front)).toBeVisible()
    await page.keyboard.press('Space')
    await expect(card.locator(back)).toBeVisible()
    await page.keyboard.press('Space')
    await expect(card.locator(front)).toBeVisible()
    await card.click({ position: { x: 20, y: 200 } })
    await expect(card.locator(front)).toBeHidden()
    await expect(card.locator(back)).toBeVisible()
    await card.click({ position: { x: 20, y: 200 } })
    await expect(card.locator(front)).toBeVisible()
    await expect(card.locator(back)).toBeHidden()
    await page.keyboard.press('Space') // twice in a hurry: over and back
    await page.keyboard.press('Space')
    await expect(card.locator(back)).toBeHidden()
    await expect(card.locator(front)).toBeVisible()
    expect(await spoken(page)).toEqual([set[0].id]) // read out only the first time
    await page.keyboard.press('3') // the answer has been seen, so either side can be rated
    await expect(page.locator('.drill-top h1')).toHaveText('2 / 20')
    await expect(page.locator('.ratings')).toBeHidden()
    await page.keyboard.press('Space')
    await expect(card.locator(back)).toBeVisible()
    await page.keyboard.press('3') // rated with the back up: the next word starts with its front
    await expect(page.locator('.drill-top h1')).toHaveText('3 / 20')
    await expect(card.locator('.turned')).toHaveCount(0)
    await expect(card.locator(back)).toBeHidden()
  })
}

test('the card also turns with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/vocabulary/hsk-1-1/practice')
  await page.getByRole('button', { name: 'Bắt đầu luyện tập' }).click()
  await page.keyboard.press('Space')
  await expect(page.locator('.card-meaning')).toBeVisible()
  await page.keyboard.press('Space')
  await expect(page.locator('.card-meaning')).toBeHidden()
})

test('one voice: a single sound button, which does not turn the card', async ({ page }) => {
  await page.goto('/vocabulary/hsk-1-1/practice')
  await page.getByRole('button', { name: 'Bắt đầu luyện tập' }).click()
  const card = page.locator('.word-card')
  await expect(card.locator('.hanzi')).toHaveText(set[0].id)
  await expect(card).not.toContainText(set[0].emoji)
  await expect(card.getByRole('button', { name: 'Nghe phát âm' })).toHaveCount(1)
  await card.getByRole('button', { name: 'Nghe phát âm' }).click()
  await expect.poll(() => spoken(page)).toEqual([set[0].id])
  await expect(card.locator('.hanzi')).toBeVisible()
  await card.getByRole('button', { name: 'Nhấn để xem nghĩa' }).click({ position: { x: 20, y: 200 } })
  await card.getByRole('button', { name: /Lưu .* vào danh sách từ/ }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect(card.locator('.card-meaning')).toBeVisible()
})

test.describe('a device with a male and a female voice', () => {
  const [female, male] = ['Microsoft Xiaoxiao Online (Natural)', 'Microsoft Yunxi Online (Natural)']
  test.use({ voices: [female, male] })
  test('each button uses its own voice, unchanged', async ({ page }) => {
    await page.goto('/vocabulary/hsk-1-1/practice')
    await page.getByRole('button', { name: 'Bắt đầu luyện tập' }).click()
    await page.getByRole('button', { name: 'Nghe giọng nam' }).click()
    await page.getByRole('button', { name: 'Nghe giọng nữ' }).click()
    await expect.poll(() => page.evaluate(() => window.__spoken)).toEqual([male, female].map((voice) => ({ text: set[0].id, voice })))
  })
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

test('typing: the answer opens below the question, in place of the input', async ({ page }) => {
  await page.goto('/vocabulary/hsk-1-1/practice')
  await page.locator('.mode', { hasText: 'Gõ từ' }).click()
  await page.getByRole('button', { name: 'Bắt đầu luyện tập' }).click()
  const card = page.locator('.word-card')
  const input = page.getByRole('textbox', { name: 'Câu trả lời' })
  await expect(page.locator('.answer-form button')).toHaveText(['Hiện đáp án', 'Kiểm tra'])
  await page.getByRole('button', { name: 'Hiện đáp án' }).click()
  await expect(card.getByText('Gõ pinyin cho:')).toBeVisible()
  await expect(card.locator('.ask')).toHaveText(set[0].vi)
  await expect(card.locator('.card-word')).toContainText(set[0].id)
  await expect(input).toBeHidden()
  await expect(card.locator('.sides')).toHaveCount(0)
  await page.keyboard.press('1')

  await expect(card.locator('.ask')).toHaveText(set[1].vi)
  await expect(input).toBeFocused()
  await input.fill('zzz')
  await page.keyboard.press('Enter')
  await expect(page.locator('.verdict')).toHaveText('Chưa đúng. Bạn gõ: zzz')
  await expect(input).toBeHidden()
  await page.keyboard.press('Enter')
  await expect(page.locator('.drill-top h1')).toHaveText('3 / 22')
  await expect(input).toHaveValue('')
  await expect(input).toBeFocused()
})

test('fill in the blank: the word appears in its sentence', async ({ page }) => {
  await seed(page, { skipClozeIntro: true })
  await page.goto('/vocabulary/hsk-1-1/practice')
  await page.locator('.mode', { hasText: 'Điền vào chỗ trống' }).click()
  await page.getByRole('button', { name: 'Bắt đầu luyện tập' }).click()
  const sentence = page.locator('.word-card .sentence')
  await expect(sentence.locator('.blank')).toBeVisible()
  await page.getByRole('textbox', { name: 'Câu trả lời' }).fill(set[0].id)
  await page.keyboard.press('Enter')
  await expect(sentence.locator('mark')).toHaveText(set[0].id)
  await expect(sentence).toHaveText(set[0].example)
  await expect(page.locator('.card-meaning')).toHaveText(set[0].vi)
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
  await expect(page.getByRole('button', { name: /^Phần/ })).toContainText(`2. ${second.topic}`)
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

for (const [width, height] of [[1366, 650], [375, 667]]) {
  test(`choosing how to practice fits the screen at ${width}×${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    await page.goto('/vocabulary/hsk-1-1/practice')
    await expect(page.locator('.mode')).toHaveCount(7)
    await expect(page.locator('main').getByRole('link')).toHaveCount(0) // no way back that takes room
    await expect(page.locator('.start')).toBeInViewport({ ratio: 1 })
    expect(await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)).toBeLessThanOrEqual(0)
  })
}

test('the words of a set can be read through, saved and practiced', async ({ page }) => {
  await seed(page, { cards: { [set[0].id]: { due: 0, days: 1, ease: 2.5 }, [set[1].id]: { due: 0, days: 30, ease: 2.5 } } })
  await page.goto('/vocabulary/hsk-1')
  await page.getByRole('link', { name: 'Xem từ phần 1', exact: true }).click()
  await expect(page).toHaveURL('/vocabulary/hsk-1-1/words')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(LEVELS[0].parts[0].topic)
  const rows = page.locator('.word-list li')
  await expect(rows).toHaveCount(set.length)
  await expect(rows.nth(0)).toContainText('Đang học')
  await expect(rows.nth(1)).toContainText('Đã thuộc')
  await expect(rows.nth(2)).toContainText('Chưa học')
  for (const text of [set[2].id, set[2].pinyin, set[2].vi, set[2].example, set[2].exampleVi]) await expect(rows.nth(2)).toContainText(text)
  await rows.nth(2).getByRole('button', { name: `Nghe ${set[2].id}` }).click()
  expect(await spoken(page)).toEqual([set[2].id])
  await page.getByRole('link', { name: 'Luyện tập', exact: true }).click()
  await expect(page).toHaveURL('/vocabulary/hsk-1-1/practice')

  // A whole level comes in portions, a higher one after its file has loaded
  await page.goto('/vocabulary/hsk-4')
  await page.getByRole('link', { name: 'Xem tất cả từ' }).click()
  await expect(rows).toHaveCount(100)
  await page.getByRole('button', { name: 'Xem thêm từ' }).click()
  await expect(rows).toHaveCount(200)
  await page.goto('/vocabulary/hsk-1-99/words')
  await expect(page.getByText('Không tìm thấy bộ từ')).toBeVisible()
})

/** Draws strokes of a character the way they are meant to be written. */
async function draw(page: Page, char: string, wrong = false) {
  const { medians } = JSON.parse(readFileSync(`node_modules/hanzi-writer-data/${char}.json`, 'utf8')) as { medians: [number, number][][] }
  const sheet = (await page.locator('.pad-sheet svg').boundingBox())!
  const scale = (280 - 24) / 1024
  const at = ([x, y]: [number, number]) => [sheet.x + 12 + x * scale, sheet.y + 280 - 12 - (y + 124) * scale] as const
  if (wrong) medians.unshift(...Array.from({ length: medians.length }, () => [[20, -100], [60, -100]] as [number, number][]))
  for (const line of medians) {
    await page.mouse.move(...at(line[0]))
    await page.mouse.down()
    for (const p of line.slice(1)) await page.mouse.move(...at(p), { steps: 3 })
    await page.mouse.up()
  }
}

test('writing: every stroke counts, the result suggests a rating', async ({ page }) => {
  await page.goto('/vocabulary/hsk-1-1/practice?mode=write')
  await page.getByRole('button', { name: 'Bắt đầu luyện tập' }).click()
  await expect(page.locator('.drill-tabs [aria-pressed="true"]')).toHaveText('Viết chữ')
  await expect(page.getByRole('switch', { name: 'Hiện chữ mờ' })).toBeChecked() // a new word is traced
  await page.keyboard.press('Space') // must not give the answer away
  await expect(page.locator('.ratings')).toHaveCount(0)
  for (const [i, char] of [...set[0].id].entries()) {
    await expect(page.locator('.write-slots [aria-current]')).toHaveCount(1)
    await expect(page.locator('.write-slots li').nth(i)).toHaveAttribute('aria-current', 'true')
    await expect(page.getByText(/^Nét 0\/\d+$/)).toBeVisible()
    await draw(page, char)
  }
  await expect(page.locator('.verdict')).toHaveText('Chính xác!')
  await expect(page.locator('.suggested')).toContainText('Tốt')
  await page.keyboard.press('Enter')
  await expect(page.locator('.drill-top h1')).toHaveText('2 / 20')
  expect((await stored(page)).cards[set[0].id].days).toBe(1)
})

test('writing a known word: from memory, and looking at it counts', async ({ page }) => {
  const id = '您'
  await seed(page, { cards: { [id]: { due: 1, days: 1, ease: 2.5 } } })
  await page.goto('/vocabulary/review/practice?mode=write')
  await page.getByRole('button', { name: 'Bắt đầu luyện tập' }).click()
  await expect(page.getByRole('switch', { name: 'Hiện chữ mờ' })).not.toBeChecked()
  await expect(page.locator('.word-card')).not.toContainText(id)
  await expect(page.getByText(/^Nét 0\/\d+$/)).toBeVisible()
  await draw(page, id, true) // as many mistakes as strokes
  await expect(page.locator('.verdict')).toContainText('nét cần luyện thêm')
  await expect(page.locator('.suggested')).toContainText('Khó')
  await page.reload()
  await page.getByRole('button', { name: 'Bắt đầu luyện tập' }).click()
  await page.getByRole('button', { name: 'Hiện đáp án' }).click()
  await expect(page.locator('.suggested')).toContainText('Lại')
})

test('writing from the word list: the whole set, or one word without leaving the page', async ({ page }) => {
  await page.goto('/vocabulary/hsk-1-1/words')
  await page.getByRole('button', { name: `Luyện viết ${set[0].id}`, exact: true }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toContainText(set[0].pinyin)
  await expect(dialog).toContainText(set[0].vi)
  await expect(dialog.getByRole('link', { name: 'Make Me a Hanzi' })).toBeVisible() // the license requires this credit
  await expect(dialog.getByText(/^Nét 0\/\d+$/)).toBeVisible()
  await draw(page, [...set[0].id][0])
  await expect(dialog.getByText('Viết đúng rồi!')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(page).toHaveURL('/vocabulary/hsk-1-1/words')
  expect((await stored(page)).cards ?? {}).toEqual({}) // trying a word leaves the schedule alone

  await page.getByRole('link', { name: 'Luyện viết', exact: true }).click()
  await expect(page).toHaveURL('/vocabulary/hsk-1-1/practice?mode=write')
  await page.getByRole('button', { name: 'Bắt đầu luyện tập' }).click()
  await expect(page.locator('.drill-tabs [aria-pressed="true"]')).toHaveText('Viết chữ')
  await expect(page.getByRole('link', { name: 'Make Me a Hanzi' })).toBeVisible()
})

test('links to the former writing page lead to where writing is now', async ({ page }) => {
  await page.goto('/writing?q=学习')
  await expect(page).toHaveURL('/dictionary?q=学习')
  await expect(page.locator('.entry-body').getByText('Nét 0/8')).toBeVisible({ timeout: 15_000 }) // the dictionary and the strokes load first
  await page.goto('/writing?set=hsk-1-2')
  await expect(page).toHaveURL('/vocabulary/hsk-1-2/practice?mode=write')
  await expect(page.getByRole('radio', { name: /^Viết chữ/ })).toBeChecked()
  await page.goto('/writing')
  await expect(page).toHaveURL('/vocabulary')
})

test.describe('when strokes are missing', () => {
  test.use({ failures: [404, 500] })
  test('the learner can try again, skip the character or see the answer', async ({ page }) => {
    const strokes = '**/strokes/*.json'
    await page.route(strokes, (r) => r.fulfill({ status: 500, body: '' }))
    await page.goto('/vocabulary/hsk-1-1/practice?mode=write')
    await page.getByRole('button', { name: 'Bắt đầu luyện tập' }).click()
    await expect(page.getByRole('alert')).toContainText('Không tải được nét chữ')
    await page.unroute(strokes)
    await page.getByRole('button', { name: 'Thử lại' }).click()
    await expect(page.getByText(/^Nét 0\/\d+$/)).toBeVisible()

    // What a server may answer instead of 404
    await page.route(strokes, (r) => r.fulfill({ contentType: 'text/html', body: '<!doctype html>' }))
    await page.reload()
    await page.getByRole('button', { name: 'Bắt đầu luyện tập' }).click()
    for (const _ of set[0].id) {
      await expect(page.getByText('Chưa có dữ liệu nét')).toBeVisible()
      await page.getByRole('button', { name: 'Bỏ qua chữ này' }).click()
    }
    await expect(page.locator('.ratings')).toBeVisible()
  })
})

test('the sheet for writing is on the first screen of a phone', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 740 })
  await page.goto('/vocabulary/hsk-1-1/practice?mode=write')
  await page.getByRole('button', { name: 'Bắt đầu luyện tập' }).click()
  await expect(page.locator('.pad-sheet')).toBeInViewport({ ratio: 1 })
  await expectNoOverflow(page)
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

test('pressing Enter twice creates one word list', async ({ page }) => {
  await page.goto('/word-lists')
  await page.getByRole('button', { name: 'Tạo danh sách từ' }).click()
  await page.getByRole('textbox', { name: 'Tên danh sách' }).fill('Du lịch')
  await page.keyboard.press('Enter')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { name: 'Du lịch' })).toBeVisible()
  expect((await stored(page)).lists).toHaveLength(1)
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
