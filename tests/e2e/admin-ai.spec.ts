import type { Page } from '@playwright/test'
import type { SaveArticle } from '@schinese/shared'
import { expect, expectNoOverflow, LEARNER, seed, test } from './fixtures'

const ME = LEARNER!
const ID = '00000000-0000-4000-8000-0000000000a1'
/** Too little for the rules. */
const HELLO = { hanzi: '你好！', pinyin: ['nǐ', 'hǎo'], vi: 'Xin chào!' }
const BYE = { hanzi: '再见。', pinyin: ['zài', 'jiàn'], vi: '' }
const WHOLE: Partial<SaveArticle> = { title: '你好', sentences: [HELLO, BYE], level: 1, source: 'SCHINESE', rights: 'own' }

const aside = (page: Page) => page.getByRole('complementary', { name: 'Thông tin bài' })
const topic = (page: Page) => page.getByRole('button', { name: /^Chủ đề chính/ })
const save = (page: Page) => page.locator('.staff-save').getByRole('button', { name: 'Lưu', exact: true })
const translate = (page: Page) => page.getByRole('button', { name: 'Dịch nháp bằng AI' })
const drafts = (page: Page) => page.locator('.staff-draft')
const toast = (page: Page) => page.locator('.toast')
/** Holds the answers to a request back until it is called. */
async function hold(page: Page, path: string) {
  let open = () => {}
  const gate = new Promise<void>((done) => { open = done })
  await page.route(path, async (route) => { await gate; await route.fallback() })
  return open
}

test('without a key nothing about AI is shown', async ({ page, api }) => {
  const me = api.admin.join(ME, 'admin')
  api.admin.write(me, ID, WHOLE)
  await page.goto(`/admin/articles/${ID}`)
  await expect(topic(page)).toContainText('Cần chọn chủ đề')
  await expect(page.getByText(/\bAI\b/)).toHaveCount(0)
  await page.goto('/admin/classifier')
  await expect(page.getByLabel('Số từ khác nhau')).toBeVisible()
  await expect(page.getByText(/\bAI\b/)).toHaveCount(0)
  await page.goto('/admin/topics/food')
  await page.getByRole('button', { name: 'Sửa', exact: true }).click()
  await expect(page.getByLabel('Tên tiếng Việt')).toBeVisible()
  await expect(page.getByText(/\bAI\b/)).toHaveCount(0)
  expect(api.admin.ai.asked).toEqual([])
})

test('the AI is asked for a topic after saving, and only when the rules are not certain', async ({ page, api }) => {
  api.admin.join(ME, 'editor')
  api.admin.ai.status.enabled = true
  api.admin.ai.topic = 'emotions'
  const answer = await hold(page, '**/api/admin/articles/*/topic')
  await page.goto('/admin/articles')
  await page.getByRole('button', { name: 'Viết bài' }).click()
  await page.getByLabel('Tiêu đề', { exact: true }).fill('你好')
  await page.getByLabel('Nội dung bài').fill('你好！再见。')
  await expect(aside(page)).toContainText('Khi bạn lưu bài, AI sẽ được hỏi.')
  await save(page).click()
  await expect(aside(page)).toContainText('Đang hỏi AI…')
  await expect(topic(page)).toContainText('Cần chọn chủ đề')
  answer()
  await expect(topic(page)).toContainText('AI chọn: 💞 Cảm xúc')
  await expect(aside(page)).toContainText('Bộ đếm từ chưa chắc nên AI đã chọn.')
  await expect(save(page)).toBeDisabled()
  expect(api.admin.articles[0]).toMatchObject({ version: 1, topicsBy: 'ai', topics: { main: 'emotions' } })

  // Another text: the answer was not about that one. This time the rules are certain
  await page.getByLabel('Nội dung bài').fill('足球比赛很精彩，球队赢了，教练高兴。')
  await expect(topic(page)).toContainText('Máy chọn: ⚽ Thể thao')
  await save(page).click()
  await expect(save(page)).toBeDisabled()
  expect(api.admin.ai.asked).toEqual(['你好'])
})

test('a topic that a person chose is not asked about', async ({ page, api }) => {
  const me = api.admin.join(ME, 'editor')
  api.admin.ai.status.enabled = true
  api.admin.ai.topic = 'emotions'
  api.admin.write(me, ID, WHOLE)
  await page.goto(`/admin/articles/${ID}`)
  await topic(page).click()
  await page.getByRole('group', { name: 'Chủ đề chính' }).getByRole('button', { name: /Gia đình/ }).click()
  await save(page).click()
  await expect(toast(page)).toContainText('Đã lưu bài')
  await expect(aside(page)).toContainText('Do người chọn; máy không đổi nữa.')
  expect(api.admin.ai.asked).toEqual([])
  expect(api.admin.articles[0]).toMatchObject({ topicsBy: 'person', topics: { main: 'family' } })
})

test.describe('when the AI does not answer', () => {
  test.use({ failures: [503] })

  test('the article waits for somebody who chooses, and the page says why', async ({ page, api }) => {
    const me = api.admin.join(ME, 'editor')
    api.admin.ai.status.enabled = true
    api.admin.ai.topic = { code: 'ai_budget' }
    api.admin.write(me, ID, WHOLE)
    await page.goto(`/admin/articles/${ID}`)
    await page.getByLabel('Tiêu đề', { exact: true }).fill('你好吗')
    await save(page).click()
    await expect(aside(page).getByRole('alert')).toHaveText('Ngân sách AI của tháng này không còn đủ. Quản trị viên đổi được ở trang Bộ phân loại.')
    await expect(topic(page)).toContainText('Cần chọn chủ đề')
    expect(api.admin.articles[0]).toMatchObject({ version: 2, title: '你好吗', topics: null })
    await page.goto('/admin/articles?show=topic')
    await expect(page.locator('.staff-articles li')).toContainText(['你好吗'])

    await page.goto(`/admin/articles/${ID}`)
    api.admin.ai.topic = { code: 'ai_refused' }
    const again = aside(page).getByRole('button', { name: 'Hỏi AI' })
    await again.click()
    await expect(aside(page).getByRole('alert')).toHaveText('AI từ chối đọc nội dung này.')
    api.admin.ai.topic = null
    await again.click()
    await expect(aside(page)).toContainText('AI không thấy chủ đề nào hợp với bài. Hãy chọn một chủ đề.')
    await expect(aside(page).getByRole('alert')).toHaveCount(0)
  })

  test('the drafts that came stay, and translating goes on later', async ({ page, api }) => {
    const me = api.admin.join(ME, 'editor')
    api.admin.ai.status.enabled = true
    const sentences = Array.from({ length: 30 }, (_, i) => ({ hanzi: `我有${'一二三四五六七八九十'[i % 10].repeat(1 + Math.floor(i / 10))}本书。`, pinyin: Array<string>(5 + Math.floor(i / 10)).fill('shū'), vi: '' }))
    api.admin.write(me, ID, { ...WHOLE, sentences })
    api.admin.ai.translate = (hanzi) => (hanzi === sentences[25].hanzi ? { code: 'ai_failed' } : 'Tôi có sách.')
    await page.goto(`/admin/articles/${ID}`)
    await translate(page).click()
    await expect(page.locator('.staff-main').getByRole('alert')).toHaveText('AI chưa trả lời được. Hãy thử lại sau.')
    await expect(toast(page)).toContainText('Đã dịch nháp 20 câu')
    await expect(drafts(page)).toHaveCount(20)
    api.admin.ai.translate = () => 'Tôi có sách.'
    await translate(page).click()
    await expect(drafts(page)).toHaveCount(30)
    await expect(translate(page)).toHaveCount(0)
    await expect(page.locator('.staff-main').getByRole('alert')).toHaveCount(0)
  })
})

test('drafts of translations are marked, looked at one by one, and only then the article is submitted', async ({ page, api }) => {
  const me = api.admin.join(ME, 'editor')
  api.admin.ai.status.enabled = true
  api.admin.ai.translate = (hanzi) => ({ '再见。': 'Tạm biệt.', '谢谢。': 'Cảm ơn.', '好。': 'Được.' })[hanzi] ?? null
  const more = [{ hanzi: '谢谢。', pinyin: ['xiè', 'xie'], vi: '' }, { hanzi: '好。', pinyin: ['hǎo'], vi: '' }]
  api.admin.write(me, ID, { ...WHOLE, topics: { main: 'family', more: [] }, sentences: [HELLO, BYE, ...more] })
  await page.goto(`/admin/articles/${ID}`)
  const submit = page.getByRole('button', { name: 'Gửi duyệt' })
  await expect(submit).toBeEnabled()
  await translate(page).click()
  await expect(toast(page)).toContainText('Đã dịch nháp 3 câu')
  await expect(page.getByLabel('Bản dịch câu 1', { exact: true })).toHaveValue('Xin chào!')
  await expect(page.getByLabel('Bản dịch câu 2', { exact: true })).toHaveValue('Tạm biệt.')
  await expect(drafts(page)).toHaveCount(3)
  await toast(page).getByRole('button', { name: 'Hoàn tác' }).click()
  await expect(drafts(page)).toHaveCount(0)
  await expect(page.getByLabel('Bản dịch câu 2', { exact: true })).toHaveValue('')
  await expect(save(page)).toBeDisabled()

  await translate(page).click()
  await expect(drafts(page)).toHaveCount(3)
  await expect(page.locator('.staff-needed li').filter({ hasText: 'còn thiếu' })).toHaveText([/Xem hết bản dịch nháp/])
  await save(page).click()
  await expect(save(page)).toBeDisabled()
  expect(api.admin.articles[0].sentences.map((s) => !!s.draft)).toEqual([false, true, true, true])
  await expect(submit).toBeDisabled()

  // The big field does not lose the marks
  await page.reload()
  await page.getByLabel('Nội dung bài').press('ControlOrMeta+End')
  await page.getByLabel('Nội dung bài').pressSequentially('\n\n你好！')
  await expect(page.getByText('3 câu có bản dịch nháp của AI.')).toBeVisible()
  await page.getByRole('button', { name: 'Xem câu tiếp theo' }).click()
  await expect(page.getByRole('button', { name: 'Đã xem bản dịch câu 2' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('button', { name: 'Đã xem bản dịch câu 3' })).toBeFocused()
  // Somebody who corrects it has looked at it
  await page.getByLabel('Bản dịch câu 3', { exact: true }).fill('Cảm ơn nhé.')
  await expect(drafts(page)).toHaveCount(1)
  await page.getByRole('button', { name: 'Đã xem bản dịch câu 4' }).click()
  await expect(page.getByLabel('Bản dịch câu 4', { exact: true })).toBeFocused()
  await expect(drafts(page)).toHaveCount(0)
  await save(page).click()
  await expect(save(page)).toBeDisabled()
  await submit.click()
  await expect(toast(page).filter({ hasText: 'Đã gửi duyệt' })).toBeVisible()
  expect(api.admin.articles[0]).toMatchObject({ state: 'waiting' })
  expect(api.admin.articles[0].sentences.some((s) => s.draft)).toBe(false)
})

test('translating can be stopped, and what was typed meanwhile stays', async ({ page, api }) => {
  const me = api.admin.join(ME, 'editor')
  api.admin.ai.status.enabled = true
  api.admin.write(me, ID, { ...WHOLE, sentences: [BYE, { hanzi: '谢谢。', pinyin: ['xiè', 'xie'], vi: '' }] })
  await page.goto(`/admin/articles/${ID}`)
  const answer = await hold(page, '**/api/admin/ai/translate')
  await translate(page).click()
  await expect(page.getByText('AI đang dịch nháp: 0 / 2 câu')).toBeVisible()
  await page.getByRole('button', { name: 'Dừng' }).click()
  await expect(page.getByText(/AI đang dịch nháp/)).toHaveCount(0)
  await translate(page).click()
  await page.getByLabel('Bản dịch câu 1', { exact: true }).fill('Hẹn gặp lại.')
  answer()
  await expect(page.getByLabel('Bản dịch câu 2', { exact: true })).toHaveValue('Dịch: 3')
  await expect(page.getByLabel('Bản dịch câu 1', { exact: true })).toHaveValue('Hẹn gặp lại.')
  await expect(drafts(page)).toHaveCount(1)
})

test('an admin sets the budget, and everybody sees when it is used up', async ({ page, api }) => {
  const me = api.admin.join(ME, 'admin')
  Object.assign(api.admin.ai.status, { enabled: true, spent: 0.0213 })
  await page.goto('/admin/classifier')
  const part = page.getByRole('form', { name: 'Hỏi AI' })
  await expect(part).toContainText('Tháng này đã dùng 0,0213 $ trên 2,00 $')
  await expect(part).toContainText('không có gì về người học')
  const budget = part.getByLabel(/^Ngân sách mỗi tháng/)
  const button = part.getByRole('button', { name: 'Lưu' })
  await expect(button).toBeDisabled()
  await budget.fill('-1')
  await expect(part.getByRole('alert')).toHaveText('Nhập số từ 0 đến 1.000.')
  await expect(button).toBeDisabled()
  await budget.fill('0.02')
  await part.getByRole('checkbox').uncheck()
  await button.click()
  await expect(toast(page)).toContainText('Đã lưu phần AI')
  expect(api.admin.ai.status).toMatchObject({ budget: 0.02, auto: false })
  await expect(part).toContainText('Ngân sách tháng này đã hết nên AI không được hỏi nữa.')

  me.role = 'editor'
  await page.reload()
  await expect(part).toContainText('Ngân sách tháng này đã hết nên AI không được hỏi nữa.')
  await expect(part).toContainText('Tắt')
  await expect(part.getByRole('button')).toHaveCount(0)
  await expect(part.getByRole('checkbox')).toHaveCount(0)
})

test('an admin tells the AI what belongs to a topic', async ({ page, api }) => {
  const me = api.admin.join(ME, 'admin')
  api.admin.ai.status.enabled = true
  api.admin.note('topic.hint', me, null, { topic: 'food' })
  api.admin.note('ai.changed', me, null)
  await page.goto('/admin/topics/food')
  await page.getByRole('button', { name: 'Sửa', exact: true }).click()
  const hint = page.getByLabel('Gợi ý cho AI')
  await expect(hint).toHaveValue(/Món ăn, đồ uống/)
  await hint.fill('Chỉ món ăn\nvà quán ăn')
  await page.getByRole('dialog').getByRole('button', { name: 'Lưu' }).click()
  await expect(toast(page)).toContainText('Đã lưu chủ đề')
  expect(api.admin.topics.topics).toMatchObject([{ slug: 'food', hint: 'Chỉ món ăn và quán ăn' }])
  await expect(page.getByRole('button', { name: 'Khôi phục' })).toBeVisible()
  await page.goto('/admin/log')
  await expect(page.locator('.staff-log p')).toHaveText([`${ME} đã đổi ngân sách của AI hoặc khi nào hỏi AI`, `${ME} đã sửa lời gợi ý cho AI của chủ đề Ẩm thực`])
})

test.describe('an upload', () => {
  test.use({ failures: [503] })
  const files = ['你好', '再见', '谢谢'].map((t) => ({ name: `${t}.txt`, mimeType: 'text/plain', buffer: Buffer.from(`${t}，朋友。`) }))

  test('asks about each article that the rules are not certain of', async ({ page, api }) => {
    api.admin.join(ME, 'editor')
    api.admin.ai.status.enabled = true
    api.admin.ai.topic = 'emotions'
    await page.goto('/admin/import')
    await page.locator('input[type="file"]').setInputFiles([...files, { name: '足球.txt', mimeType: 'text/plain', buffer: Buffer.from('足球比赛很精彩，球队赢了，教练高兴。') }])
    await expect(page.getByText('Bài nào bộ đếm từ chưa chắc về chủ đề thì AI được hỏi.')).toBeVisible()
    await page.getByRole('button', { name: 'Tải lên 4 bài' }).click()
    await expect(page.locator('.staff-done')).toContainText('Đã tải lên 4 bài thành bản nháp.')
    await expect(page.locator('.staff-done')).not.toContainText('cần bạn chọn chủ đề')
    expect(api.admin.ai.asked).toHaveLength(3)
    expect(api.admin.articles.map((a) => a.topicsBy).sort()).toEqual(['ai', 'ai', 'ai', 'rules'])
  })

  test('goes through when the AI does not answer', async ({ page, api }) => {
    api.admin.join(ME, 'editor')
    api.admin.ai.status.enabled = true
    api.admin.ai.topic = { code: 'ai_budget' }
    await page.goto('/admin/import')
    await page.locator('input[type="file"]').setInputFiles(files)
    await page.getByRole('button', { name: 'Tải lên 3 bài' }).click()
    const done = page.locator('.staff-done')
    await expect(done).toContainText('Đã tải lên 3 bài thành bản nháp.')
    await expect(done).toContainText('3 bài cần bạn chọn chủ đề')
    await expect(done).toContainText('AI không được hỏi về mọi bài: Ngân sách AI của tháng này không còn đủ.')
    expect(api.admin.articles).toHaveLength(3)
  })

  test('goes on asking after a single failure, but not for ever', async ({ page, api }) => {
    api.admin.join(ME, 'editor')
    api.admin.ai.status.enabled = true
    api.admin.ai.topic = { code: 'ai_failed' }
    await page.goto('/admin/import')
    await page.locator('input[type="file"]').setInputFiles('一二三四五六七八九十'.split('').map((n) => ({ name: `${n}.txt`, mimeType: 'text/plain', buffer: Buffer.from(`${n}，你好。`) })))
    await page.getByRole('button', { name: 'Tải lên 10 bài' }).click()
    await expect(page.locator('.staff-done')).toContainText('AI không được hỏi về mọi bài: AI chưa trả lời được. Hãy thử lại sau.')
    expect(api.admin.articles).toHaveLength(10)
    // Those that were on their way at the same time may still come
    expect(api.admin.ai.asked.length).toBeGreaterThanOrEqual(3)
    expect(api.admin.ai.asked.length).toBeLessThanOrEqual(6)
  })
})

test('fits a phone, in the Chinese interface', async ({ page, api }) => {
  const me = api.admin.join(ME, 'admin')
  Object.assign(api.admin.ai.status, { enabled: true, spent: 2 })
  api.admin.ai.status.usedUp = true
  api.admin.write(me, ID, { ...WHOLE, sentences: [{ ...HELLO, draft: true }, BYE] })
  await seed(page, {}, { lang: 'zh', theme: 'light' })
  await page.setViewportSize({ width: 360, height: 740 })
  await page.goto(`/admin/articles/${ID}`)
  await page.getByRole('button', { name: '查看下一句' }).click()
  await expect(page.getByRole('button', { name: '已看过第 1 句的译文' })).toBeFocused()
  await expect(page.getByText('AI 译文草稿', { exact: true })).toBeVisible()
  await expectNoOverflow(page)
  await page.goto('/admin/classifier')
  await expect(page.getByText(/^本月已用/)).toBeVisible()
  await expectNoOverflow(page)
})
