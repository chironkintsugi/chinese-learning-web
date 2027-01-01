import type { Page } from '@playwright/test'
import { strToU8, zipSync } from 'fflate'
import { agree, expect, expectNoOverflow, LEARNER, seed, test } from './fixtures'

const ME = LEARNER!
const ID = '00000000-0000-4000-8000-0000000000a1'
const SENTENCE = { hanzi: '足球比赛开始了。', pinyin: 'zú qiú bǐ sài kāi shǐ le'.split(' '), vi: '' }

const file = (name: string, content: string | Uint8Array) => ({ name, mimeType: 'application/octet-stream', buffer: Buffer.from(content) })
const choose = (page: Page, ...files: ReturnType<typeof file>[]) => page.locator('input[type="file"]').setInputFiles(files)
const found = (page: Page) => page.locator('.staff-found > li')
const broken = (page: Page) => page.locator('.staff-broken > li')
const send = (page: Page, n: number) => page.getByRole('button', { name: `Tải lên ${n} bài`, exact: true })
const done = (page: Page) => page.locator('.staff-done')
const uploads = (page: Page) => page.locator('.staff-uploads li')
const pick = async (page: Page, menu: string, option: string | RegExp) => {
  await page.getByRole('button', { name: new RegExp(`^${menu}`) }).click()
  await page.getByRole('group', { name: menu }).getByRole('button', { name: option }).click()
}
/** A Word file with this inside of its body. */
const docx = (body: string) => zipSync({
  '[Content_Types].xml': strToU8('<Types/>'), 'word/media/image1.png': new Uint8Array(1000),
  'word/document.xml': strToU8(`<?xml version="1.0"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"><w:body>${body}</w:body></w:document>`),
})
const p = (text: string, style = '') => `<w:p><w:pPr>${style && `<w:pStyle w:val="${style}"/>`}<w:tabs><w:tab w:val="left"/></w:tabs></w:pPr><w:r><w:t xml:space="preserve">${text}</w:t></w:r></w:p>`

test('a table with 200 articles goes through, and broken rows do not stop the others', async ({ page, api }) => {
  test.slow() // drawing 200 rows takes the development version of React a while
  api.admin.join(ME, 'editor')
  const rows = Array.from({ length: 200 }, (_, i) => `第${i + 1}课,我有${i}本书。很好！,Tôi có ${i} quyển sách. Rất tốt!`)
  // Two characters make each text another one
  const two = (i: number) => '一二三四五六七八九十天地人你我他大小多少'.match(/./gu)![Math.floor(i / 20)] + '一二三四五六七八九十天地人你我他大小多少'.match(/./gu)![i % 20]
  rows.forEach((r, i) => { rows[i] = r.replace('本书', `本${two(i)}书`) })
  rows[20] = '第21课,"没有结束'
  rows[40] = '第41课,only English,'
  await page.goto('/admin')
  await page.getByRole('navigation').getByRole('link', { name: 'Tải nhiều bài' }).click()
  await choose(page, file('sách.csv', `\uFEFFTiêu đề,Nội dung,Bản dịch\r\n${rows.join('\r\n')}`))
  await expect(found(page)).toHaveCount(198)
  await expect(broken(page)).toHaveCount(2)
  await expect(broken(page).first()).toContainText('dòng 22')
  await expect(broken(page).first()).toContainText('Dấu ngoặc kép của dòng này không khớp')
  await expect(broken(page).last()).toContainText('Không có chữ Hán nào.')
  await expect(found(page).first()).toContainText('2 / 2 câu có bản dịch')
  await pick(page, 'Quyền sử dụng', 'Bài tự viết')
  await page.getByLabel('Nguồn', { exact: true }).fill('SCHINESE')
  expect(api.admin.articles).toHaveLength(0)
  await send(page, 198).click()
  await expect(done(page)).toContainText('Đã tải lên 198 bài thành bản nháp.', { timeout: 60_000 })
  expect(api.admin.articles).toHaveLength(198)
  expect(api.admin.articles.every((a) => a.source === 'SCHINESE' && a.rights === 'own' && a.state === 'draft' && a.level && a.sentences.length === 2 && a.sentences[1].vi === 'Rất tốt!')).toBe(true)
  expect(new Set(api.admin.articles.map((a) => a.title)).size).toBe(198)
  // The log has one line for all of them
  expect(api.admin.log.map((e) => e.action)).toEqual(['import.added'])

  await expect(uploads(page)).toContainText('sách.csv')
  await expect(uploads(page)).toContainText('198 bài')
  await done(page).getByRole('link', { name: 'Xem các bài vừa tải' }).click()
  await expect(page.getByText('Đang hiện các bài của một lượt tải.')).toBeVisible()
  await expect(page.locator('.staff-articles li')).toHaveCount(50)
})

test('several files of every kind are read together', async ({ page, api }) => {
  api.admin.join(ME, 'editor')
  await page.goto('/admin/import')
  const word = docx([
    p('我的家', 'Title'), p('我家有四口人。'), p('Nhà tôi có bốn người.'),
    // Pinyin above characters, deleted text, the second copy of a text box, and a table with the translation beside the text
    '<w:p><w:r><w:ruby><w:rt><w:r><w:t>bà</w:t></w:r></w:rt><w:rubyBase><w:r><w:t>爸</w:t></w:r></w:rubyBase></w:ruby></w:r><w:r><w:t>爸很高。</w:t></w:r><w:del><w:r><w:delText>不</w:delText></w:r></w:del></w:p>',
    `<w:tbl><w:tr><w:tc>${p('妈妈&amp;我很好。')}</w:tc><w:tc>${p('Mẹ &amp; tôi khỏe.')}</w:tc></w:tr></w:tbl>`,
    `<w:p><w:r><mc:AlternateContent><mc:Choice><w:txbxContent>${p('再见！')}</w:txbxContent></mc:Choice><mc:Fallback><w:txbxContent>${p('再见！')}</w:txbxContent></mc:Fallback></mc:AlternateContent></w:r></w:p>`,
  ].join(''))
  await choose(page, file('家.docx', word), file('足球.txt', new Uint8Array([0xd7, 0xe3, 0xc7, 0xf2, 0xba, 0xc3, 0xa1, 0xa3])), file('a.md', '# 标题\n\n**你好！**\nXin chào!'), file('old.doc', 'x'), file('bad.docx', 'x'))
  await expect(found(page)).toHaveCount(3)
  await expect(page.getByText('Đây là file Word kiểu cũ.')).toBeVisible()
  await expect(page.getByText('Không đọc được file này. Hãy mở bằng Word và lưu lại thành .docx.')).toBeVisible()
  await found(page).first().getByText('Xem trước').click()
  await expect(found(page).first().locator('.staff-other')).toContainText('爸爸很高。')
  // One more file afterwards, and one that is not wanted after all
  await choose(page, file('b.txt', '谢谢。'))
  await expect(found(page)).toHaveCount(4)
  await page.locator('.staff-list li', { hasText: 'a.md' }).first().getByRole('button', { name: 'Bỏ file này' }).click()
  await expect(found(page)).toHaveCount(3)
  await send(page, 3).click()
  await expect(done(page)).toContainText('Đã tải lên 3 bài')
  const home = api.admin.articles.find((a) => a.title === '我的家')!
  expect(home.sentences.map((s) => [s.hanzi, s.vi])).toEqual([['我家有四口人。', 'Nhà tôi có bốn người.'], ['爸爸很高。', ''], ['妈妈&我很好。', 'Mẹ & tôi khỏe.'], ['再见！', '']])
  expect(api.admin.articles.find((a) => a.title === '足球')?.sentences.map((s) => s.hanzi)).toEqual(['足球好。'])
})

test('the editor says which column is what', async ({ page, api }) => {
  api.admin.join(ME, 'editor')
  await page.goto('/admin/import')
  await choose(page, file('a.csv', '你好！;足球;Thể thao;HSK 2\n再见。;书;không rõ;khó'))
  const header = page.getByLabel('Dòng đầu là tên cột')
  await expect(header).not.toBeChecked()
  await expect(found(page)).toHaveCount(2)
  await pick(page, 'Tiêu đề', /^Cột B/)
  await pick(page, 'Chủ đề', /^Cột C/)
  await pick(page, 'Cấp độ', /^Cột D/)
  await pick(page, 'Nội dung', /^Cột A/)
  await expect(found(page).first()).toContainText('足球')
  await expect(found(page).first()).toContainText('HSK2')
  await expect(found(page).last()).toContainText('Không có chủ đề này, nên để máy chọn: không rõ')
  await expect(found(page).last()).toContainText('Không hiểu cấp độ này, nên để máy chọn: khó')
  await header.check()
  await expect(found(page)).toHaveCount(1)
  await header.uncheck()
  // A column that gets another meaning loses the one before
  await pick(page, 'Bản dịch', /^Cột A/)
  await expect(broken(page)).toHaveCount(2)
  await pick(page, 'Nội dung', /^Cột A/)
  await send(page, 2).click()
  await expect(done(page)).toBeVisible()
  expect(api.admin.articles.find((a) => a.title === '足球')).toMatchObject({ topics: { main: 'sports' }, topicsBy: 'person', level: 2, levelBy: 'person' })
  expect(api.admin.articles.find((a) => a.title === '书')).toMatchObject({ topicsBy: 'rules', levelBy: 'rules' })
})

test('texts that are there already are pointed out and left out', async ({ page, api }) => {
  const me = api.admin.join(ME, 'editor')
  api.admin.write(me, ID, { title: '旧的', sentences: [SENTENCE] })
  await page.goto('/admin/import')
  await choose(page, file('a.csv', '标题,正文\n一,足球比赛，开始了！\n二,你好。\n三,你 好！\n四,再见。'))
  await expect(found(page).nth(0).getByRole('link', { name: 'Đã có bài này' })).toHaveAttribute('href', `/admin/articles/${ID}`)
  await expect(found(page).nth(2)).toContainText('Trùng với bài ở trên')
  await expect(found(page).getByRole('checkbox', { checked: true })).toHaveCount(2)
  // Nevertheless, if somebody wants it
  await found(page).nth(2).getByRole('checkbox').check()
  await found(page).nth(3).getByRole('checkbox').uncheck()
  await send(page, 2).click()
  await expect(done(page)).toContainText('Đã tải lên 2 bài')
  expect(api.admin.articles.map((a) => a.title).sort()).toEqual(['三', '二', '旧的'].sort())
})

test('an upload is undone, except for what somebody has worked on', async ({ page, api }) => {
  const me = api.admin.join(ME, 'editor')
  const lan = api.admin.join('lan@example.com', 'admin', 'Lan')
  const other = { id: ID, name: 'lan.csv' }
  api.admin.write(lan, ID.replace('a1', 'a2'), { title: '兰', sentences: [SENTENCE], import: other })
  await page.goto('/admin/import')
  await choose(page, file('a.csv', '标题,正文\n一,你好。\n二,再见。\n三,谢谢。'))
  await send(page, 3).click()
  await expect(done(page)).toBeVisible()
  // Of somebody else, so an editor only reads it
  await expect(uploads(page)).toHaveCount(2)
  await expect(uploads(page).filter({ hasText: 'lan.csv' }).getByRole('button')).toHaveCount(0)
  const changed = api.admin.articles.find((a) => a.title === '二')!
  api.admin.write(me, changed.id, { title: '二二', sentences: [SENTENCE], version: 1 })
  await page.reload()
  await uploads(page).filter({ hasText: 'a.csv' }).getByRole('button', { name: 'Hoàn tác' }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toContainText('2 bài của lượt này sẽ bị xóa')
  await expect(dialog).toContainText('1 bài đã được sửa')
  await agree(page, 'Xóa các bài này')
  await expect(page.locator('.toast')).toContainText('Đã xóa 2 bài, giữ lại 1 bài')
  expect(api.admin.articles.map((a) => a.title)).toEqual(['二二', '兰'])
  await expect(uploads(page).filter({ hasText: 'a.csv' })).toContainText('1 bài')
  await expect(uploads(page).getByRole('button', { name: 'Hoàn tác' })).toHaveCount(0)

  // Right after uploading it goes completely, and the page starts anew
  await choose(page, file('b.txt', '早上好。'))
  await send(page, 1).click()
  await done(page).getByRole('button', { name: 'Hoàn tác lượt này' }).click()
  await agree(page, 'Xóa các bài này')
  await expect(page.locator('.toast').filter({ hasText: 'Đã hoàn tác lượt tải, xóa 1 bài' })).toBeVisible()
  await expect(page.getByText('Chọn một hoặc nhiều file')).toBeVisible()
  expect(api.admin.articles).toHaveLength(2)
})

test.describe('when something fails', () => {
  test.use({ failures: [400, 500] })

  test('the upload stops, goes on later, and nothing comes twice', async ({ page, api }) => {
    const me = api.admin.join(ME, 'editor')
    api.admin.write(me, ID, { title: '旧的', sentences: [SENTENCE], import: { id: ID, name: 'old.csv' } })
    await page.route('**/api/admin/imports', (route) => route.fulfill({ status: 500, body: '' }))
    await page.goto('/admin/import')
    const again = page.locator('.staff-uploads').getByRole('button', { name: 'Thử lại' })
    await expect(again).toBeVisible()
    await page.unroute('**/api/admin/imports')
    await again.click()
    await expect(uploads(page)).toContainText('old.csv')
    api.down = true
    await choose(page, file('a.csv', `标题,正文\n${'一二三四五六七八九十'.match(/./gu)!.map((c) => `${c},${c}好。`).join('\n')}`))
    await expect(page.getByText('Chưa kiểm tra được bài nào đã có sẵn.')).toBeVisible()
    api.down = false
    await page.locator('.staff-main').getByRole('button', { name: 'Thử lại' }).click()
    await expect(page.getByText('Chưa kiểm tra được bài nào đã có sẵn.')).toHaveCount(0)
    // The link of the source is wrong for all, so nothing is sent
    await page.getByLabel('Link của nguồn').last().fill('a.b')
    await send(page, 10).click()
    await expect(page.getByRole('alert')).toHaveText('Link của nguồn cần bắt đầu bằng http:// hoặc https://.')
    await page.getByLabel('Link của nguồn').last().fill('')

    // The connection breaks after some of them have arrived
    let n = 0
    await page.route('**/api/admin/articles/*', (route) => (++n > 4 ? route.fulfill({ status: 500, body: '' }) : route.fallback()))
    await send(page, 10).click()
    await expect(page.getByRole('alert')).toHaveText('Không kết nối được máy chủ. Hãy thử lại sau.')
    await expect(done(page)).toContainText('Đã tải lên 4 bài')
    await expect(page.getByText('Còn 6 bài chưa tải lên.')).toBeVisible()
    await page.unroute('**/api/admin/articles/*')
    await page.getByRole('button', { name: 'Tải tiếp' }).click()
    await expect(done(page)).toContainText('Đã tải lên 10 bài')
    expect(api.admin.articles).toHaveLength(11)
    await expect(uploads(page)).toHaveCount(2)
    await page.getByRole('button', { name: 'Tải lượt khác' }).click()
    await expect(page.getByText('Chọn một hoặc nhiều file')).toBeVisible()
  })

  test('an article that the server refuses does not stop the others', async ({ page, api }) => {
    api.admin.join(ME, 'editor')
    await page.goto('/admin/import')
    await choose(page, file('a.csv', '标题,正文\n一,你好。\n二,再见。\n三,谢谢。'))
    await page.route('**/api/admin/articles/*', (route) => (route.request().postDataJSON().title === '二'
      ? route.fulfill({ status: 400, json: { error: { code: 'invalid_input', message: '', fields: { 'sentences.0': 'x' } } } }) : route.fallback()))
    await send(page, 3).click()
    await expect(done(page)).toContainText('Đã tải lên 2 bài')
    await expect(broken(page)).toContainText('二')
    await expect(broken(page)).toContainText('Bài có quá nhiều câu')
    await page.unroute('**/api/admin/articles/*')
    await page.getByRole('button', { name: 'Tải tiếp' }).click()
    await expect(done(page)).toContainText('Đã tải lên 3 bài')
    await expect(broken(page)).toHaveCount(0)
  })
})

test('fits a phone with files open, in the Chinese interface', async ({ page, api }) => {
  const me = api.admin.join(ME, 'admin')
  api.admin.write(me, ID, { title: '旧的', sentences: [SENTENCE] })
  await page.setViewportSize({ width: 375, height: 740 })
  await seed(page, {}, { lang: 'zh', theme: 'light' })
  await page.goto('/admin/import')
  await choose(
    page, file(`${'long'.repeat(40)}.csv`, `标题,正文,译文,主题,级别\n${'很长的标题'.repeat(30)},足球比赛开始了。\n二,"你好。\n再见。",Một.,${'x'.repeat(40)},?\n三,"坏的`), file('a.doc', 'x'),
  )
  await expect(found(page)).toHaveCount(2)
  await expect(found(page).first().getByRole('link', { name: '已有此文章' })).toBeVisible()
  await found(page).last().getByText('预览').click()
  await page.getByRole('button', { name: /^译文/ }).click()
  await expectNoOverflow(page)
  await page.keyboard.press('Escape')
  const vietnamese = /[ăđơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i
  const left = () => page.locator('main').evaluate((main) => {
    const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT)
    const out: string[] = []
    for (let n = walker.nextNode(); n; n = walker.nextNode()) if (!n.parentElement!.closest('[translate="no"]')) out.push(n.textContent!)
    return out
  })
  expect((await left()).filter((t) => vietnamese.test(t))).toEqual([])
  await page.getByRole('button', { name: '上传 1 篇' }).click()
  await expect(done(page)).toBeVisible()
  await expectNoOverflow(page)
  expect((await left()).filter((t) => vietnamese.test(t))).toEqual([])
})
