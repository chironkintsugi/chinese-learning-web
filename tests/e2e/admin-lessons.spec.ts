import type { Page } from '@playwright/test'
import { BUILT_IN_LESSONS } from '@schinese/shared'
import { agree, expect, expectNoOverflow, hear, LEARNER, seed, stored, test } from './fixtures'

const ME = LEARNER!
const ID = '00000000-0000-4000-8000-0000000000b1'
const OTHER = '00000000-0000-4000-8000-0000000000b2'
const VIDEO = 'dQw4w9WgXcQ'
const ZH = '1\n00:00:01,000 --> 00:00:03,000\n你好！\n\n2\n00:00:03,500 --> 00:00:06,000\n10:30我们出发。\n\n3\n00:00:06,000 --> 00:00:08,250\n他们长大了。\n'
/** The second and third are cut differently, and the last one belongs to no sentence. */
const VI = '1\n00:00:01,100 --> 00:00:02,900\nXin chào!\n\n2\n00:00:03,400 --> 00:00:05,900\n10 giờ 30 chúng ta đi.\n\n3\n00:00:06,100 --> 00:00:07,000\nHọ đã\n\n4\n00:00:07,000 --> 00:00:08,000\nlớn rồi.\n\n5\n00:00:20,000 --> 00:00:22,000\nCảm ơn đã xem\n'
const HELLO = { hanzi: '你好！', pinyin: ['nǐ', 'hǎo'], vi: 'Xin chào!' }
const BYE = { hanzi: '再见。', pinyin: ['zài', 'jiàn'], vi: 'Tạm biệt.' }

const heading = (page: Page, name: string) => page.locator('main').getByRole('heading', { level: 1, name, exact: true })
const text = (page: Page) => page.getByLabel('Phụ đề', { exact: true })
const title = (page: Page) => page.getByLabel('Tiêu đề', { exact: true })
const link = (page: Page) => page.getByLabel('Link YouTube')
const save = (page: Page) => page.getByRole('button', { name: 'Lưu', exact: true })
const view = (page: Page, name: 'Văn bản' | 'Từng câu') => page.getByRole('group', { name: 'Cách xem bài' }).getByRole('button', { name })
const missing = (page: Page) => page.locator('.staff-needed li').filter({ hasText: 'còn thiếu' })
const file = (name: string, content: string | Buffer) => ({ name, mimeType: 'text/plain', buffer: Buffer.from(content as string) })
const pick = async (page: Page, menu: string, option: string | RegExp) => {
  await page.getByRole('button', { name: new RegExp(`^${menu}`) }).click()
  await page.getByRole('group', { name: menu }).getByRole('button', { name: option }).click()
}
const write = async (page: Page) => {
  await page.goto('/admin/lessons')
  await page.getByRole('button', { name: 'Thêm bài nghe' }).click()
  await expect(heading(page, 'Bài nghe mới')).toBeVisible()
}
/** A player that reports this error, or plays when there is none. Its video stands where window.video says, and moves only by hand. */
const player = (page: Page, error?: number) => page.route('https://www.youtube.com/iframe_api', (r) => r.fulfill({
  contentType: 'text/javascript',
  body: `window.YT = { Player: function (el, o) { setTimeout(() => ${error ? `o.events.onError({ data: ${error} })` : 'o.events.onReady?.()'}, 50); const v = window.video = { time: 0, state: 2 }; Object.assign(this, { destroy() {}, getCurrentTime: () => v.time, getPlayerState: () => v.state, getDuration: () => 9, seekTo(t) { v.time = t }, playVideo() { v.state = 1 }, pauseVideo() { v.state = 2 }, setPlaybackRate() {} }) } }; window.onYouTubeIframeAPIReady()`,
}))

test('subtitles and a translation from a second file end up in the right places', async ({ page, api }) => {
  api.admin.join(ME, 'editor')
  await write(page)
  await expect(save(page)).toBeDisabled()
  await title(page).fill('出发')
  await link(page).fill(`https://youtu.be/${VIDEO}?t=3`)
  await page.getByLabel('Mở phụ đề .srt, .vtt').setInputFiles(file('a.srt', ZH))
  await expect(page.getByText('/ 10.000 chữ Hán, 3 câu')).toBeVisible()
  await page.getByLabel('Thêm file bản dịch').setInputFiles(file('b.srt', VI))
  await expect(page.locator('.toast').filter({ hasText: 'Đã ghép bản dịch cho 3 câu' })).toBeVisible()
  await expect(page.getByRole('alert')).toHaveText('Có 1 dòng dịch không trùng thời gian với câu nào: Cảm ơn đã xem')
  await expect(page.getByLabel('Bản dịch câu 1')).toHaveValue('Xin chào!')
  await expect(page.getByLabel('Bản dịch câu 2')).toHaveValue('10 giờ 30 chúng ta đi.')
  await expect(page.getByLabel('Bản dịch câu 3')).toHaveValue('Họ đã lớn rồi.')
  await expect(page.getByLabel('Bắt đầu câu 2')).toHaveValue('0:03.5')
  await expect(page.getByLabel('Phiên âm câu 3')).toHaveValue('tā men zhǎng dà le')
  await expect(missing(page)).toHaveText([/Danh mục/, /Nguồn/, /Quyền sử dụng/])

  // Wrong corrections are not sent
  await page.getByLabel('Kết thúc câu 2').fill('0:02')
  await expect(page.getByText('Ghi cả hai thời gian')).toBeVisible()
  await save(page).click()
  await expect(page.getByRole('alert').last()).toHaveText('Thời gian câu 2 chưa đúng.')
  await page.getByLabel('Kết thúc câu 2').fill('0:05.75')
  await page.getByLabel('Phiên âm câu 1').fill('nǐ')
  await save(page).click()
  await expect(page.getByRole('alert').last()).toHaveText('Phiên âm câu 1 chưa khớp với chữ Hán.')
  await page.getByLabel('Phiên âm câu 1').fill('ní hǎo')
  await link(page).fill('https://example.com/video')
  await save(page).click()
  await expect(page.getByRole('alert').last()).toContainText('Link YouTube chưa đúng.')
  expect(api.admin.lessons).toEqual([])

  await link(page).fill(`https://www.youtube.com/watch?v=${VIDEO}`)
  await pick(page, 'Danh mục', 'Hoạt hình')
  await pick(page, 'Quyền sử dụng', 'Bài tự viết')
  await page.getByLabel('Nguồn', { exact: true }).fill('SCHINESE')
  await expect(missing(page)).toHaveCount(0)
  await save(page).click()
  await expect(save(page)).toBeDisabled()
  expect(api.admin.lessons).toMatchObject([{
    version: 1, title: '出发', category: 'animation', youtubeId: VIDEO, levelBy: 'rules', rights: 'own',
    sentences: [
      { hanzi: '你好！', pinyin: ['ní', 'hǎo'], vi: 'Xin chào!', start: 1, end: 3 },
      { hanzi: '10:30我们出发。', vi: '10 giờ 30 chúng ta đi.', start: 3.5, end: 5.75 },
      { hanzi: '他们长大了。', vi: 'Họ đã lớn rồi.', start: 6, end: 8.25 },
    ],
  }])
  await page.reload()
  await view(page, 'Văn bản').click()
  await expect(text(page)).toHaveValue(/0:03\.5 --> 0:05\.75\n10:30我们出发。\n10 giờ 30 chúng ta đi\./)
  await expect(save(page)).toBeDisabled()
  expect(await page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('clw:lesson:')))).toEqual([])
})

test('files that do not fit change nothing, and a translation can be taken back', async ({ page, api }) => {
  api.admin.join(ME, 'editor')
  await write(page)
  await text(page).fill('你好！\n再见。')
  const translation = page.getByLabel('Thêm file bản dịch')
  await translation.setInputFiles(file('b.txt', 'Một\nHai\nBa'))
  await expect(page.getByRole('alert')).toContainText('Bản dịch không khớp: file có 3 dòng tiếng Việt, bài có 2 câu.')
  await page.getByLabel('Mở phụ đề .srt, .vtt').setInputFiles(file('c.srt', 'Xin chào'))
  await expect(page.getByRole('alert')).toHaveText('File này không có chữ Hán nào.')
  await page.getByLabel('Mở phụ đề .srt, .vtt').setInputFiles(file('c.srt', Buffer.from([0x50, 0x4b, 3, 4, 0, 0])))
  await expect(page.getByRole('alert')).toHaveText('Không đọc được file này. Hãy chọn file .srt, .vtt hoặc .txt.')
  await expect(text(page)).toHaveValue('你好！\n再见。')
  await translation.setInputFiles(file('b.txt', 'Xin chào!\nTạm biệt.'))
  await expect(page.getByLabel('Bản dịch câu 2')).toHaveValue('Tạm biệt.')
  await page.locator('.toast').filter({ hasText: 'Đã ghép' }).getByRole('button', { name: 'Hoàn tác' }).click()
  await expect(page.getByLabel('Bản dịch câu 2')).toHaveValue('')
})

test('a video that others may not show is named, and can be left out', async ({ page, api }) => {
  const me = api.admin.join(ME, 'editor')
  api.admin.writeLesson(me, OTHER, { title: '旧的', youtubeId: VIDEO })
  api.admin.writeLesson(me, ID, { title: '新的', youtubeId: VIDEO, sentences: [{ ...HELLO, start: 1, end: 2 }] })
  await player(page, 150)
  await page.goto(`/admin/lessons/${ID}`)
  await expect(heading(page, '新的')).toBeVisible({ timeout: 15_000 }) // often the first test, while the dev server still builds the admin area
  await expect(page.getByRole('alert')).toContainText('Chủ video không cho phát video này ở trang khác.')
  await expect(page.getByText('Video này đã có trong bài:')).toBeVisible()
  await expect(page.locator('main').getByRole('link', { name: '旧的' })).toHaveAttribute('href', `/admin/lessons/${OTHER}`)
  await expect(page.getByLabel('Biểu tượng')).toHaveCount(0)
  await page.getByRole('button', { name: 'Bỏ video' }).click()
  await expect(link(page)).toHaveValue('')
  await expect(page.getByText('Video này đã có trong bài:')).toHaveCount(0)
  await page.getByLabel('Biểu tượng').fill('🎬')
  await page.getByLabel('Chữ Hán trên bìa').fill('你好')
  await save(page).click()
  await expect(save(page)).toBeDisabled()
  expect(api.admin.lessons[0]).toMatchObject({ id: ID, youtubeId: '', emoji: '🎬', cover: '你好', sentences: [{ start: 1, end: 2 }] })
})

/** Where the player stands; with a time, it goes there first, as if it had played on. */
const video = (page: Page, time?: number) => page.evaluate((time) => {
  const v = (window as unknown as { video: { time: number; state: number } }).video
  if (time !== undefined) v.time = time
  return [v.time, v.state === 1]
}, time)
const all = (page: Page, name: string) => page.getByLabel(new RegExp(`^${name} câu \\d+$`)).evaluateAll((fields) => fields.map((f) => (f as HTMLInputElement).value))

test.describe('cutting', () => {
  /** As copied from YouTube: only starts, to the second, and sentences cut in two. */
  const COPIED = '0:01\n今天天气\n0:03\n很好。我们\n0:05\n出去玩吧！'

  test('a transcript of YouTube becomes a clean lesson by keyboard alone', async ({ page, api }) => {
    const me = api.admin.join(ME, 'editor')
    api.admin.writeLesson(me, ID, { title: '天气', youtubeId: VIDEO })
    await player(page)
    await page.goto(`/admin/lessons/${ID}`)
    await expect(page.locator('.staff-video')).toBeVisible()
    await text(page).focus()
    await page.keyboard.insertText(COPIED)
    await view(page, 'Từng câu').focus()
    await page.keyboard.press('Enter')
    const hanzi = (n: number) => page.getByLabel(`Chữ Hán câu ${n}`, { exact: true })
    await expect(hanzi(3)).toHaveValue('出去玩吧！')
    await expect(page.getByLabel('Phiên âm câu 3')).toHaveValue(/^chū qù/)
    await hanzi(1).focus()

    // Joining, and the cursor stands where the second part begins
    await page.keyboard.press('Alt+j')
    await expect(hanzi(1)).toHaveValue('今天天气很好。我们')
    await expect(hanzi(1)).toBeFocused()
    for (let i = 0; i < 3; i++) await page.keyboard.press('ArrowRight')
    await page.keyboard.press('Enter')
    await expect(hanzi(2)).toBeFocused()
    await expect(hanzi(2)).toHaveValue('我们')
    await page.keyboard.press('Alt+j')
    expect(await all(page, 'Chữ Hán')).toEqual(['今天天气很好。', '我们出去玩吧！'])
    expect((await all(page, 'Phiên âm')).map((p) => p.split(' ').length)).toEqual([6, 6])

    // Its times: the end of the first goes along with the start of the second
    await page.keyboard.press('Alt+l')
    expect((await video(page))[1]).toBe(true)
    await video(page, 4.267)
    await page.keyboard.press('Alt+[')
    await expect(page.getByLabel('Bắt đầu câu 2')).toHaveValue('0:04.27')
    await expect(page.getByLabel('Kết thúc câu 1')).toHaveValue('0:04.27')
    await video(page, 6.5)
    await page.keyboard.press('Alt+]')
    await expect(page.getByLabel('Kết thúc câu 2')).toHaveValue('0:06.5')
    await expect.poll(async () => (await video(page))[1]).toBe(false) // it has reached the end
    await page.keyboard.press('Alt+Shift+.')
    await page.keyboard.press('Alt+,')
    await expect(page.getByLabel('Kết thúc câu 2')).toHaveValue('0:06.6')
    await expect(page.getByLabel('Bắt đầu câu 2')).toHaveValue('0:04.17')
    await page.keyboard.press('Alt+ArrowUp')
    await expect(hanzi(1)).toBeFocused()
    await page.keyboard.press('Alt+.')
    await expect(page.getByLabel('Bắt đầu câu 1')).toHaveValue('0:01.1')
    // It plays the sentence and stops by itself
    await page.keyboard.press('Alt+l')
    expect(await video(page)).toEqual([1.1, true])
    await page.waitForFunction(() => new Promise((r) => setTimeout(() => r(true), 150)))
    await video(page, 4.2)
    await expect.poll(async () => (await video(page))[1]).toBe(false)
    await page.keyboard.press('Alt+k') // and goes on past the end when asked
    await page.waitForFunction(() => new Promise((r) => setTimeout(() => r(true), 150)))
    expect((await video(page))[1]).toBe(true)

    await save(page).focus()
    await page.keyboard.press('Enter')
    await expect(save(page)).toBeDisabled()
    expect(api.admin.lessons[0].sentences).toMatchObject([{ hanzi: '今天天气很好。', start: 1.1, end: 4.17 }, { hanzi: '我们出去玩吧！', start: 4.17, end: 6.6 }])
  })

  test('every change can be undone and done again', async ({ page, api }) => {
    const me = api.admin.join(ME, 'editor')
    api.admin.writeLesson(me, ID, { title: '天气', youtubeId: VIDEO, sentences: [{ ...HELLO, pinyin: ['ní', 'hǎo'], start: 1, end: 3 }, { ...BYE, start: 3, end: 5 }] })
    await player(page)
    await page.goto(`/admin/lessons/${ID}`)
    await view(page, 'Từng câu').click()
    const tools = page.getByRole('group', { name: 'Công cụ cho câu đang chọn' })
    const state = async () => JSON.stringify(await Promise.all(['Chữ Hán', 'Phiên âm', 'Bản dịch', 'Bắt đầu', 'Kết thúc'].map((n) => all(page, n))))
    await expect(tools).toContainText('Câu 1 / 2')
    await expect(tools.getByRole('button', { name: 'Hoàn tác' })).toBeDisabled()
    const states = [await state()]
    const hanzi = page.getByLabel('Chữ Hán câu 1', { exact: true })
    const steps = [
      () => page.getByLabel('Bản dịch câu 2').fill('Chào nhé.'),
      () => page.getByLabel('Bắt đầu câu 2').fill('0:02.5'),
      () => tools.getByRole('button', { name: 'Kết thúc muộn hơn 0,1 giây' }).click(),
      () => tools.getByRole('button', { name: 'Bắt đầu ở đây' }).click(),
      () => page.getByLabel('Phiên âm câu 1').fill('nǐ hǎo'),
      () => tools.getByRole('button', { name: 'Nối với câu sau' }).click(),
      () => hanzi.fill('你好！明天再见。'),
      async () => { await hanzi.press('Home'); for (let i = 0; i < 3; i++) await hanzi.press('ArrowRight'); await tools.getByRole('button', { name: 'Tách tại con trỏ' }).click() },
    ]
    for (const [i, step] of steps.entries()) {
      await step()
      await expect.poll(state, `step ${i + 1}`).not.toBe(states.at(-1))
      await expect.poll(async () => (await all(page, 'Phiên âm')).every(Boolean)).toBe(true) // the new ones are made a moment later
      states.push(await state())
    }
    expect(await all(page, 'Chữ Hán')).toEqual(['你好！', '明天再见。'])
    for (const before of states.slice(0, -1).reverse()) {
      await page.keyboard.press('Control+z')
      await expect.poll(state).toBe(before)
    }
    await expect(save(page)).toBeDisabled()
    for (const after of states.slice(1)) {
      await tools.getByRole('button', { name: 'Làm lại' }).click()
      await expect.poll(state).toBe(after)
    }
    await expect(tools.getByRole('button', { name: 'Làm lại' })).toBeDisabled()
  })

  test('says what is wrong, and removes an empty sentence', async ({ page, api }) => {
    const me = api.admin.join(ME, 'editor')
    api.admin.writeLesson(me, ID, { title: '天气', sentences: [{ ...HELLO, start: 1, end: 3.5 }, { ...BYE, start: 3, end: 5 }, { ...HELLO, start: 2, end: 6 }] })
    await page.goto(`/admin/lessons/${ID}`)
    await view(page, 'Từng câu').click()
    await expect(page.getByText('Trùng 0,5 giây với câu ở trên.')).toBeVisible()
    await expect(page.getByText('Câu này bắt đầu trước câu ở trên.')).toBeVisible()
    const tools = page.getByRole('group', { name: 'Công cụ cho câu đang chọn' })
    await expect(tools.getByRole('button', { name: 'Bắt đầu ở đây' })).toHaveCount(0) // there is no video
    const third = page.getByLabel('Chữ Hán câu 3', { exact: true })
    await third.click()
    await third.press('Home')
    await third.press('Enter')
    await expect(tools.getByRole('alert')).toHaveText('Hãy đặt con trỏ giữa hai chữ Hán của câu rồi tách.')
    await third.fill('')
    await save(page).click()
    await expect(page.getByRole('alert').last()).toHaveText('Câu 3 chưa có chữ Hán.')
    await third.press('Backspace')
    await expect(page.getByLabel('Chữ Hán câu 2', { exact: true })).toBeFocused()
    await expect(third).toHaveCount(0)
    await tools.getByRole('button', { name: 'Nghe câu' }).click()
    await save(page).click()
    await expect(save(page)).toBeDisabled()
    expect(api.admin.lessons[0].sentences.map((s) => s.hanzi)).toEqual(['你好！', '再见。'])
  })

  test('a published lesson can be timed, but not joined or split', async ({ page, api }) => {
    const me = api.admin.join(ME, 'editor')
    api.admin.writeLesson(me, ID, { title: '天气', category: 'shopping', level: 1, source: 'SCHINESE', rights: 'own', youtubeId: VIDEO, sentences: [{ ...HELLO, start: 1, end: 3 }, { ...BYE, start: 3, end: 5 }] })
    api.admin.publishLesson(ID)
    await player(page)
    await page.goto(`/admin/lessons/${ID}`)
    await view(page, 'Từng câu').click()
    const first = page.getByLabel('Chữ Hán câu 1', { exact: true })
    await expect(page.getByRole('button', { name: 'Nối với câu sau' })).toBeDisabled()
    await expect(page.getByRole('button', { name: 'Tách tại con trỏ' })).toBeDisabled()
    await first.click()
    await first.press('Alt+j')
    await first.press('Enter')
    await first.press('Alt+.')
    await expect(page.getByLabel('Bắt đầu câu 1')).toHaveValue('0:01.1')
    expect(await all(page, 'Chữ Hán')).toEqual(['你好！', '再见。'])
  })
})

test.describe('trying', () => {
  const STATE = { dictation: { 'daily-life-5': { 0: 90 } }, favorites: ['daily-life-5'] }

  test('a draft that was never saved is practiced in both ways, and nothing of it counts', async ({ page, api }) => {
    api.admin.join(ME, 'editor')
    await seed(page, STATE)
    await write(page)
    await expect(page.getByRole('link', { name: 'Luyện thử' })).toHaveCount(0)
    await title(page).fill('你好')
    await text(page).fill('你好！\nXin chào!\n再见。\nTạm biệt.')
    const before = await stored(page)
    await page.getByRole('link', { name: 'Luyện thử' }).click()
    await expect(heading(page, '你好')).toBeVisible()
    await expect(page.locator('.pp-head .chip')).toHaveText('Luyện thử, không tính điểm')
    await expect(page.getByRole('button', { name: 'Lưu bài học' })).toHaveCount(0)
    await expect(page.getByRole('button', { name: 'Gợi ý bài học' })).toHaveCount(0)
    const input = page.locator('.dictation-input')
    await input.fill('ni hao')
    await expect(page.locator('.answer')).toContainText('100%')
    await page.keyboard.press('Enter')
    await expect(page.locator('.nth')).toHaveText('#2')

    await page.getByRole('link', { name: 'Shadowing' }).click()
    await expect(page).toHaveURL(/\/try\?mode=shadowing$/)
    await hear(page, '你好')
    const record = page.locator('.record-panel')
    await record.click()
    await expect(record).toHaveClass(/\bon\b/)
    await record.click()
    await expect(page.locator('.shadow-result')).toContainText('100%')

    await page.getByRole('link', { name: 'Dictation' }).click()
    await expect(page.locator('.nth')).toHaveText('#2') // the score of the first one is still there
    await input.fill('zai jian')
    await page.keyboard.press('Enter')
    await expect(page.locator('.finish')).toContainText('2/2')
    await expect(page.getByText('Bài tiếp theo')).toHaveCount(0)
    const after = await stored(page)
    expect(after).toEqual(before)
    expect(after).toMatchObject(STATE)
    await page.getByRole('link', { name: 'Về trang soạn bài' }).click()
    await expect(text(page)).toHaveValue('你好！\nXin chào!\n再见。\nTạm biệt.')
    expect(api.admin.lessons).toEqual([])
  })

  test('plays the video of a lesson, also of somebody else, and says when there is nothing to try', async ({ page, api }) => {
    api.admin.join(ME, 'editor')
    const lan = api.admin.join('lan@example.com', 'editor', 'Lan')
    api.admin.writeLesson(lan, ID, { title: '视频', youtubeId: VIDEO, sentences: [{ ...HELLO, start: 1, end: 2 }] })
    api.admin.writeLesson(lan, OTHER, { title: '空的' })
    await player(page)
    await page.goto(`/admin/lessons/${ID}/try`)
    await expect(page.locator('.yt')).toBeVisible()
    await expect(page.locator('.deck-time')).toHaveText('00:00 / 00:09')
    await page.goto(`/admin/lessons/${OTHER}/try`)
    await expect(page.getByText('Chưa luyện thử được')).toBeVisible()
    await page.getByRole('link', { name: 'Về trang soạn bài' }).click()
    await expect(heading(page, '空的')).toBeVisible()
  })
})

test.describe('without a connection', () => {
  test.use({ failures: [500] })

  test('nothing that was typed is lost', async ({ page, api }) => {
    api.admin.join(ME, 'editor')
    await write(page)
    await text(page).fill('0:01 --> 0:03\n你好！\nXin chào!')
    await link(page).fill('youtu.be/half')
    api.down = true
    await save(page).click()
    await expect(page.getByRole('alert')).toContainText('Link YouTube chưa đúng.')
    await link(page).fill(`youtu.be/${VIDEO}`)
    await save(page).click()
    await expect(page.getByRole('alert')).toHaveText('Không kết nối được máy chủ. Hãy thử lại sau.')
    await view(page, 'Từng câu').click()
    await page.getByLabel('Bắt đầu câu 1').fill('0:01.')
    api.down = false
    await page.reload()
    await view(page, 'Từng câu').click()
    await expect(page.getByLabel('Bắt đầu câu 1')).toHaveValue('0:01.')
    await page.getByRole('link', { name: 'Quay lại danh sách bài nghe' }).click()
    await page.locator('.staff-unsent').getByRole('link', { name: 'Viết tiếp' }).click()
    await expect(link(page)).toHaveValue(`youtu.be/${VIDEO}`)
    await view(page, 'Từng câu').click()
    await page.getByLabel('Bắt đầu câu 1').fill('0:01.2')
    await save(page).click()
    await expect(save(page)).toBeDisabled()
    expect(api.admin.lessons).toMatchObject([{ youtubeId: VIDEO, sentences: [{ hanzi: '你好！', start: 1.2, end: 3 }] }])
  })
})

test.describe('two people', () => {
  test.use({ failures: [409] })

  test('the second one is told and chooses', async ({ page, api }) => {
    const me = api.admin.join(ME, 'editor')
    const lan = api.admin.join('lan@example.com', 'admin', 'Lan', 'Trần')
    api.admin.writeLesson(me, ID, { title: '一', sentences: [HELLO] })
    await page.goto(`/admin/lessons/${ID}`)
    await title(page).fill('我的')
    api.admin.writeLesson(lan, ID, { title: '兰的', sentences: [HELLO, BYE] })
    await save(page).click()
    const dialog = page.getByRole('dialog', { name: 'Bài đã có bản mới hơn' })
    await dialog.getByText('Xem bản mới hơn').click()
    await expect(dialog).toContainText('再见。')
    expect(api.admin.lessons[0]).toMatchObject({ title: '兰的', version: 2 })
    await dialog.getByRole('button', { name: 'Dùng bản mới hơn' }).click()
    await expect(title(page)).toHaveValue('兰的')
    await page.locator('.toast').getByRole('button', { name: 'Hoàn tác' }).click()
    await save(page).click()
    await dialog.getByRole('button', { name: 'Giữ bản của tôi' }).click()
    await expect(save(page)).toBeDisabled()
    expect(api.admin.lessons).toMatchObject([{ title: '我的', version: 3 }])
  })
})

test.describe('publishing', () => {
  const WHOLE = { title: '早安', emoji: '🌅', category: 'shopping' as const, level: 1, source: 'SCHINESE', rights: 'own' as const, sentences: [HELLO, BYE] }
  const button = (page: Page, name: string) => page.locator('.staff-publish').getByRole('button', { name, exact: true })
  const status = (page: Page) => page.locator('.staff-publish').getByRole('status')

  test('an editor submits a whole lesson, and takes it back to change it', async ({ page, api }) => {
    const me = api.admin.join(ME, 'editor')
    api.admin.writeLesson(me, ID, { ...WHOLE, source: '' })
    await page.goto(`/admin/lessons/${ID}`)
    await expect(status(page)).toHaveText('Người học chưa thấy bài này.')
    await expect(button(page, 'Xuất bản')).toHaveCount(0)
    await expect(button(page, 'Gửi duyệt')).toBeDisabled()
    await expect(page.getByText('Hãy bổ sung các mục còn thiếu ở trên.')).toBeVisible()
    await page.getByLabel('Nguồn', { exact: true }).fill('SCHINESE')
    await expect(page.getByText('Hãy lưu bài trước.')).toBeVisible()
    await expect(button(page, 'Gửi duyệt')).toBeDisabled()
    await save(page).click()
    await button(page, 'Gửi duyệt').click()
    await expect(status(page)).toHaveText('Bài đang chờ quản trị viên duyệt.')
    await expect(page.getByText('Bài đang chờ duyệt nên không sửa được.')).toBeVisible()
    await expect(title(page)).toBeDisabled()
    await expect(save(page)).toHaveCount(0)
    expect(api.admin.lessons[0]).toMatchObject({ version: 2, submittedVersion: 2, publishedVersion: null })
    await page.goto('/admin/lessons?show=waiting')
    await expect(page.locator('.staff-articles li')).toContainText(['Chờ duyệt'])
    await page.getByRole('link', { name: /早安/ }).click()
    await button(page, 'Rút lại để sửa').click()
    await title(page).fill('早上好')
    await save(page).click()
    await expect(save(page)).toBeDisabled()
    expect(api.admin.lessons[0]).toMatchObject({ title: '早上好', version: 3, submittedVersion: null })
    await page.goto('/admin/lessons?show=waiting')
    await expect(page.getByText('Không có bài nào chờ duyệt.')).toBeVisible()
  })

  test('an admin publishes, corrects, hides and shows a lesson', async ({ page, api }) => {
    api.admin.join(ME, 'admin')
    const lan = api.admin.join('lan@example.com', 'editor', 'Lan')
    Object.assign(api.admin.writeLesson(lan, ID, WHOLE), { submittedVersion: 1 })
    await page.goto('/admin/lessons?show=waiting')
    await page.getByRole('link', { name: /早安/ }).click()
    await expect(status(page)).toHaveText('Bài đang chờ bạn duyệt.')
    await expect(button(page, 'Trả lại người viết')).toBeVisible()
    await button(page, 'Xuất bản').click()
    await expect(page.getByRole('dialog')).toContainText('không thêm, bớt hay đổi thứ tự câu được')
    expect(api.admin.lessons[0].publishedVersion).toBeNull()
    await agree(page, 'Xuất bản')
    await expect(status(page)).toHaveText('Người học đang thấy bản này.')
    await expect(page.getByRole('button', { name: 'Xóa bài' })).toHaveCount(0)

    // A correction waits until it is published as well
    await view(page, 'Từng câu').click()
    await page.getByLabel('Bản dịch câu 1').fill('Chào bạn!')
    await save(page).click()
    await expect(status(page)).toHaveText('Người học đang thấy bản trước. Các thay đổi sau đó chưa xuất bản.')
    await button(page, 'Xuất bản').click()
    await expect(status(page)).toHaveText('Người học đang thấy bản này.')
    await page.getByRole('link', { name: 'Xem như người học' }).click()
    await expect(page.locator('main').getByRole('heading', { name: '早安' }).first()).toBeVisible()
    await page.goBack()

    await button(page, 'Ẩn bài').click()
    await expect(status(page)).toContainText('Bài đang ẩn với người học.')
    await page.goto('/admin/lessons')
    await expect(page.locator('.staff-articles li')).toContainText(['Đã ẩn'])
    await page.goto('/dictation')
    await expect(page.locator('main .lesson').first()).toBeVisible()
    await expect(page.locator('main .lesson').filter({ hasText: '早安' })).toHaveCount(0)
    await page.goto(`/admin/lessons/${ID}`)
    await button(page, 'Hiện lại').click()
    await expect(status(page)).toHaveText('Người học đang thấy bản này.')
    await page.getByRole('link', { name: 'Xem như người học' }).click()
    await expect(page.locator('main')).toContainText('Nguồn: SCHINESE')
  })

  test('sentences of a published lesson keep their places, a copy may change them', async ({ page, api }) => {
    const me = api.admin.join(ME, 'editor')
    api.admin.writeLesson(me, ID, WHOLE)
    api.admin.publishLesson(ID)
    await page.goto(`/admin/lessons/${ID}`)
    await text(page).fill('再见。\n你好！')
    const refusal = page.getByText('Bài đã xuất bản có 2 câu; không thêm, bớt hay đổi thứ tự câu được. Muốn vậy, hãy tạo bản sao.')
    await expect(refusal).toBeVisible()
    await save(page).click()
    await expect(refusal).toHaveCount(2)
    expect(api.admin.lessons).toMatchObject([{ version: 1 }])
    await page.getByRole('button', { name: 'Tạo bản sao' }).click()
    await expect(page).not.toHaveURL(new RegExp(ID))
    await expect(status(page)).toHaveText('Người học chưa thấy bài này.')
    await expect(text(page)).toHaveValue(/^再见。/)
    await expect(refusal).toHaveCount(0)
    await save(page).click()
    await expect(save(page)).toBeDisabled()
    expect(api.admin.lessons.map((l) => [l.version, l.publishedVersion, l.sentences.map((s) => s.hanzi)])).toEqual([[1, null, ['再见。', '你好！']], [1, 1, ['你好！', '再见。']]])
  })

  test.describe('two people', () => {
    test.use({ failures: [409] })

    test('nobody publishes a version that they have not read', async ({ page, api }) => {
      api.admin.join(ME, 'admin')
      const lan = api.admin.join('lan@example.com', 'editor', 'Lan')
      api.admin.writeLesson(lan, ID, WHOLE)
      await page.goto(`/admin/lessons/${ID}`)
      await button(page, 'Xuất bản').click()
      api.admin.writeLesson(lan, ID, { ...WHOLE, title: '晚安' })
      await agree(page, 'Xuất bản')
      await expect(page.locator('.staff-publish').getByRole('alert')).toHaveText('Bài vừa có bản mới hơn. Hãy tải lại trang để đọc bản đó trước.')
      expect(api.admin.lessons[0].publishedVersion).toBeNull()
    })
  })
})

test.describe('lessons that ship with the app', () => {
  const rows = (page: Page) => page.locator('.staff-articles li')
  const status = (page: Page) => page.locator('.staff-publish').getByRole('status')
  const publish = (page: Page) => page.locator('.staff-publish').getByRole('button', { name: 'Xuất bản', exact: true })

  test('one that says "Sắp có" is filled in and reaches learners under its id', async ({ page, api }) => {
    api.admin.join(ME, 'admin')
    await seed(page, { favorites: ['animation-2'] })
    await page.goto('/admin/lessons')
    await expect(page.getByText('Chưa có bài nào.')).toBeVisible()
    await page.getByRole('button', { name: 'Có sẵn' }).click()
    await expect(rows(page)).toHaveCount(65)
    await expect(page.getByText('Còn 51 bài "Sắp có".')).toBeVisible()
    await expect(rows(page).nth(1)).toContainText('Sắp có')
    await rows(page).nth(1).getByRole('link').click()
    await expect(page).toHaveURL('/admin/lessons/animation-2')
    await expect(heading(page, '猴子和乌龟：你到底在笑什么？')).toBeVisible()
    await expect(status(page)).toHaveText('Người học đang thấy "Sắp có".')
    await expect(missing(page)).toHaveText([/Nội dung/, /Nguồn/, /Quyền sử dụng/])
    await expect(save(page)).toBeDisabled()
    await expect(page.getByRole('button', { name: 'Khôi phục' })).toHaveCount(0)

    await text(page).fill('你笑什么？\nBạn cười gì thế?\n我没笑。\nTôi có cười đâu.')
    await page.getByLabel('Nguồn', { exact: true }).fill('SCHINESE')
    await pick(page, 'Quyền sử dụng', /viết/)
    await save(page).click()
    await expect(save(page)).toBeDisabled()
    expect(api.admin.lessons).toMatchObject([{ id: 'animation-2', category: 'animation', level: 5, levelBy: 'person', emoji: '🐵', publishedVersion: null }])
    await publish(page).click()
    await agree(page, 'Xuất bản')
    await expect(status(page)).toHaveText('Người học đang thấy bản này.')
    // Learners have scores for it from now on
    await expect(page.getByRole('button', { name: 'Khôi phục' })).toHaveCount(0)
    await page.goto('/admin/lessons?show=built-in')
    await expect(page.getByText('Còn 50 bài "Sắp có".')).toBeVisible()
    await expect(rows(page).nth(1)).toContainText('Đã xuất bản')
  })

  test('one that was filled in and published is hidden, not deleted', async ({ page, api }) => {
    const me = api.admin.join(ME, 'admin')
    api.admin.writeLesson(me, 'animation-2', { title: '猴子', category: 'animation', level: 5, source: 'SCHINESE', rights: 'own', sentences: [HELLO] })
    api.admin.publishLesson('animation-2')
    await page.goto('/admin/lessons/animation-2')
    await expect(status(page)).toHaveText('Người học đang thấy bản này.')
    await expect(page.getByRole('button', { name: 'Khôi phục' })).toHaveCount(0)
    await page.getByRole('button', { name: 'Ẩn bài' }).click()
    await expect(status(page)).toHaveText('Người học lại thấy "Sắp có". Điểm của họ vẫn được giữ.')
  })

  test('one with sentences is corrected and keeps their places', async ({ page, api }) => {
    api.admin.join(ME, 'admin')
    await page.goto('/admin/lessons/animation-1')
    await expect(status(page)).toHaveText('Người học đang thấy bản có sẵn trong app.')
    await expect(missing(page)).toHaveCount(0)
    const whole = await text(page).inputValue()
    await text(page).fill('你好！')
    await expect(page.getByText('Bài đã xuất bản có 6 câu;')).toBeVisible()
    await text(page).fill(whole)
    await expect(save(page)).toBeDisabled()
    await view(page, 'Từng câu').click()
    await page.getByLabel('Bản dịch câu 1').fill('Ngày xưa có một chú sư tử nhỏ.')
    await expect(page.getByRole('button', { name: /^Nối với câu sau/ })).toBeDisabled()

    // What is not saved yet stays, and can be dropped for what the app ships
    await page.reload()
    await expect(page.getByText('Đang hiện phần bạn đã sửa')).toBeVisible()
    await page.getByRole('button', { name: 'Dùng bản có sẵn' }).click()
    await expect(save(page)).toBeDisabled()
    await page.locator('.toast').getByRole('button', { name: 'Hoàn tác' }).click()
    await save(page).click()
    await expect(save(page)).toBeDisabled()
    await publish(page).click()
    await agree(page, 'Xuất bản')
    await expect(status(page)).toHaveText('Người học đang thấy bản này.')
    await expect(page.getByRole('button', { name: 'Ẩn bài' })).toHaveCount(0)
  })

  test('one with sentences is restored, also after it was published', async ({ page, api }) => {
    api.admin.join(ME, 'admin')
    const lan = api.admin.join('lan@example.com', 'editor', 'Lan')
    const sentences = BUILT_IN_LESSONS['animation-1'].map(() => HELLO)
    api.admin.writeLesson(lan, 'animation-1', { title: '狮子', category: 'animation', level: 5, source: 'SCHINESE', rights: 'own', sentences })
    api.admin.publishLesson('animation-1')
    await page.goto('/admin/lessons')
    await expect(rows(page)).toHaveCount(1)
    await expect(rows(page)).toContainText('Có sẵn trong app')
    await rows(page).getByRole('link').click()
    await page.getByRole('button', { name: 'Khôi phục' }).click()
    await agree(page, 'Khôi phục')
    await expect(page.locator('.toast').filter({ hasText: 'Đã khôi phục bài có sẵn' })).toBeVisible()
    expect(api.admin.lessons).toEqual([])
    await page.goto('/admin/lessons/animation-1')
    await view(page, 'Từng câu').click()
    await expect(page.getByLabel('Bản dịch câu 1')).toHaveValue('Trong rừng có một chú sư tử nhỏ, chú rất thích hát.')
  })

  test('an untouched one can be tried; one that somebody else has changed is only read', async ({ page, api }) => {
    api.admin.join(ME, 'editor')
    const lan = api.admin.join('lan@example.com', 'editor', 'Lan')
    await page.goto('/admin/lessons/animation-1')
    await page.getByRole('link', { name: 'Luyện thử' }).click()
    await expect(page.getByText('Luyện thử, không tính điểm')).toBeVisible()
    await expect(page.getByRole('heading', { name: '小狮子学唱歌：谁在森林里大声叫？' })).toBeVisible()
    api.admin.writeLesson(lan, 'animation-1', { title: '狮子' })
    await page.goto('/admin/lessons/animation-1')
    await expect(heading(page, '狮子')).toBeVisible()
    await expect(page.getByText('Bạn chỉ xem được bài này.')).toBeVisible()
  })
})

test('editors read the lessons of others, admins change and delete them', async ({ page, api }) => {
  const me = api.admin.join(ME, 'editor')
  const lan = api.admin.join('lan@example.com', 'editor', 'Lan')
  api.admin.writeLesson(lan, ID, { title: '早安', sentences: [{ ...HELLO, start: 1, end: 2 }] })
  api.admin.writeLesson(me, OTHER, {})
  await page.goto('/admin/lessons')
  const rows = page.locator('.staff-articles li')
  await expect(rows).toHaveCount(2)
  await expect(rows.first()).toContainText('Chưa có danh mục')
  await page.getByRole('button', { name: 'Của tôi' }).click()
  await expect(rows).toHaveCount(1)
  await expect(rows).toContainText('Bài chưa có tiêu đề')
  await page.getByRole('button', { name: 'Đã soạn' }).click()
  await page.getByRole('link', { name: /早安/ }).click()
  await expect(page.getByText('Bạn chỉ xem được bài này.')).toBeVisible()
  await expect(title(page)).toBeDisabled()
  await expect(link(page)).toBeDisabled()
  await expect(page.getByLabel('Bắt đầu câu 1')).toHaveAttribute('readonly')
  await expect(page.getByLabel('Thêm file bản dịch')).toHaveCount(0)
  await expect(save(page)).toHaveCount(0)

  me.role = 'admin'
  await page.reload()
  await page.getByRole('button', { name: 'Xóa bài' }).click()
  await page.getByRole('dialog').getByLabel('Gõ XÓA để xác nhận').fill('XÓA')
  await agree(page, 'Xóa bài')
  await expect(page).toHaveURL('/admin/lessons')
  await expect(rows).toHaveCount(1)
  expect(api.admin.lessons.map((l) => l.id)).toEqual([OTHER])
})

test('fits on a phone, and the fields have Chinese names in the Chinese interface', async ({ page, api }) => {
  const me = api.admin.join(ME, 'editor')
  api.admin.writeLesson(me, ID, { title: '标题'.repeat(60), youtubeId: VIDEO, sentences: [{ ...HELLO, start: 1, end: 2 }] })
  await seed(page, {}, { lang: 'zh' })
  await page.setViewportSize({ width: 375, height: 740 })
  await page.goto(`/admin/lessons/${ID}`)
  await expect(page.getByLabel('字幕', { exact: true })).toBeVisible()
  await expectNoOverflow(page)
  await page.getByRole('button', { name: '逐句' }).click()
  for (const name of ['第 1 句开始时间', '第 1 句结束时间', '第 1 句拼音', '第 1 句译文']) await expect(page.getByLabel(name)).toBeVisible()
  await expectNoOverflow(page)
})
