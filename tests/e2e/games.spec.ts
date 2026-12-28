import { WORDS } from '../../src/vocab'
import { expect, stored, test } from './fixtures'

const words = [...WORDS.values()]
const meaning = new Map(words.map((w) => [w.id, w.vi]))
const hanzi = new Map(words.map((w) => [w.vi, w.id]))

test('quiz: one wrong answer, then a perfect run', async ({ page }) => {
  await page.goto('/games/quiz?set=hsk-1-2')
  await page.locator('.start').click()
  for (let i = 0; i < 10; i++) {
    await expect(page.locator('.game-bar span').first()).toContainText(`Câu ${i + 1}/`)
    await expect(page.locator('.options button').first()).toBeEnabled()
    const asked = await page.locator('.question p').innerText()
    const options = await page.locator('.options button > span').allInnerTexts()
    expect(new Set(options).size).toBe(4)
    const right = options.indexOf((meaning.get(asked) ?? hanzi.get(asked))!)
    expect(right).toBeGreaterThanOrEqual(0)
    await page.keyboard.press(String((i ? right : (right + 1) % 4) + 1))
  }
  await expect(page.locator('.game-result')).toContainText('9/10')
  expect((await stored(page)).best['quiz']).toBeGreaterThan(0)
  await page.locator('.missed .save-icon').click()
  await page.getByLabel('Tên danh sách mới').fill('Từ sai')
  await page.getByRole('button', { name: 'Tạo và lưu' }).click()
  expect((await stored(page)).lists[0].words).toHaveLength(1)
})

test('match: pairs can be picked from either side', async ({ page }) => {
  await page.goto('/games/matching?set=hsk-1-1')
  await page.locator('.start').click()
  const left = page.locator('.match > div').nth(0).locator('button')
  const right = page.locator('.match > div').nth(1).locator('button')
  await expect(left).toHaveCount(6)
  const ids = await page.locator('.match > div').nth(0).locator('b').allInnerTexts()
  const meanings = await right.allInnerTexts()
  for (const [i, id] of ids.entries()) {
    const pair = [left.nth(i), right.nth(meanings.indexOf(meaning.get(id)!))]
    if (i % 2) pair.reverse()
    for (const b of pair) await b.click()
  }
  await expect(page.locator('.game-result')).toContainText('0 lần nối sai')
})

test('drag: by mouse and by clicking', async ({ page }) => {
  await page.goto('/games/drag-and-drop?set=hsk-1-3')
  await page.locator('.start').click()
  for (const round of [1, 2]) {
    await expect(page.locator('.game-bar')).toContainText(`Vòng ${round}/2`)
    await expect(page.locator('.slots .is-right')).toHaveCount(0)
    const slots = await page.locator('.slots button').evaluateAll((all) => all.map((e) => (e as HTMLElement).dataset.slot!))
    const chips = await page.locator('.drag-chip').allInnerTexts()
    for (const [i, id] of slots.entries()) {
      const chip = page.locator('.drag-chip').nth(chips.indexOf(id))
      const slot = page.locator('.slots button').nth(i)
      if (i % 2) {
        await chip.click()
        await slot.click()
      } else {
        const [from, to] = [(await chip.boundingBox())!, (await slot.boundingBox())!]
        await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2)
        await page.mouse.down()
        await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 6 })
        await page.mouse.up()
      }
    }
  }
  await expect(page.locator('.game-result')).toContainText('100 điểm')
})

test('drag: a mistake lowers the score at once', async ({ page }) => {
  await page.goto('/games/drag-and-drop?set=hsk-1-3')
  await page.locator('.start').click()
  const [first, second] = await page.locator('.slots button').evaluateAll((all) => all.map((e) => (e as HTMLElement).dataset.slot!))
  const chip = page.locator('.drag-chip').getByText(first, { exact: true })
  await chip.click()
  await page.locator(`[data-slot="${second}"]`).click()
  await expect(page.locator('.game-bar')).toContainText('1 lần sai')
  await chip.click()
  await page.locator(`[data-slot="${first}"]`).click()
  await expect(page.locator('.game-bar b')).toHaveText('7 điểm')
})

test('shooter: a hit scores, wrong shots end the game', async ({ page }) => {
  await page.goto('/games/word-shooter?set=hsk-1-1')
  await page.locator('.start').click()
  const rocks = page.locator('.rock')
  const answer = async () => {
    await expect(page.locator('.paused')).toHaveCount(0)
    await expect(rocks).toHaveCount(4)
    const target = await page.locator('.target b').innerText()
    const texts = await rocks.allInnerTexts()
    return texts.findIndex((t) => t.replace(/^\d\s*/, '').trim() === meaning.get(target))
  }
  await page.keyboard.press(String((await answer()) + 1))
  await expect(page.locator('.game-bar b')).toContainText('10 ')
  for (let lives = 2; lives >= 0; lives--) {
    await page.waitForTimeout(1200) // pause between waves
    await page.keyboard.press(String((((await answer()) + 1) % 4) + 1))
    if (lives) await expect(page.locator('.lives')).toHaveAttribute('aria-label', `Còn ${lives} mạng`)
  }
  await expect(page.locator('.game-result')).toContainText('hết mạng')
})
