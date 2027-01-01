import type { Page } from '@playwright/test'
import { strToU8, zipSync } from 'fflate'
import { makePdf } from '../fake-pdf'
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
  await page.locator('.staff-list li', { hasText: 'a.md' }).first().getByRole('button', { name: 'Bỏ mục này' }).click()
  await expect(found(page)).toHaveCount(3)
  await send(page, 3).click()
  await expect(done(page)).toContainText('Đã tải lên 3 bài')
  const home = api.admin.articles.find((a) => a.title === '我的家')!
  expect(home.sentences.map((s) => [s.hanzi, s.vi])).toEqual([['我家有四口人。', 'Nhà tôi có bốn người.'], ['爸爸很高。', ''], ['妈妈&我很好。', 'Mẹ & tôi khỏe.'], ['再见！', '']])
  expect(api.admin.articles.find((a) => a.title === '足球')?.sentences.map((s) => s.hanzi)).toEqual(['足球好。'])
})

test.describe('a PDF', () => {
  test.slow() // the development version of pdf.js takes seconds to load
  const opened = (page: Page) => expect(page.locator('.file-pick[aria-busy="false"]')).toBeVisible({ timeout: 20_000 })
  const textOf = (a: { sentences: { hanzi: string; vi: string }[] }) => a.sentences.map((s) => [s.hanzi, s.vi])

  test('is read, whichever way it names its characters', async ({ page, api }) => {
    api.admin.join(ME, 'editor')
    const maps: string[] = []
    page.on('response', (r) => { if (r.url().includes('/cmaps/') && r.ok()) maps.push(r.url().split('/').at(-1)!) })
    await page.goto('/admin/import')
    const line = '我们一起学习中文每天都很高兴因为老师很好同学也很好所以'
    const vi = 'Chúng tôi cùng nhau học tiếng Trung và ngày nào cũng'
    await choose(
      page,
      file('gbk.pdf', makePdf([[{ x: 200, y: 780, text: '我的家', size: 20, font: 'gbk' }, { x: 50, y: 700, text: '我家有四口人，爸爸、妈妈、姐姐和我。', font: 'gbk' }, { x: 50, y: 680, text: '龙和鸟。', font: 'gbk' }]])),
      file('ucs2.pdf', makePdf([[{ x: 50, y: 700, text: line, font: 'ucs2' }, { x: 50, y: 680, text: '大家都来。', font: 'ucs2' }, { x: 50, y: 660, text: vi, font: 'latin' }, { x: 50, y: 640, text: 'vui, mọi người đều đến.', font: 'latin' }]])),
      file('down.pdf', makePdf([[{ x: 500, y: 700, text: '春天来了。', font: 'down' }, { x: 480, y: 700, text: '花开了。', font: 'down' }]], { rotate: 90 })),
    )
    await opened(page)
    await expect(found(page)).toHaveCount(3)
    expect(maps.sort()).toEqual(expect.arrayContaining(['GBK-EUC-H.bcmap', 'UniGB-UCS2-H.bcmap', 'UniGB-UCS2-V.bcmap']))
    await expect(found(page).nth(1)).toContainText('1 / 1 câu có bản dịch')
    await send(page, 3).click()
    await expect(done(page)).toContainText('Đã tải lên 3 bài')
    const [gbk, ucs2, down] = ['四口人', '大家', '春天'].map((t) => api.admin.articles.find((a) => a.sentences.some((s) => s.hanzi.includes(t)))!)
    expect([gbk.title, textOf(gbk)]).toEqual(['我的家', [['我家有四口人，爸爸、妈妈、姐姐和我。', ''], ['龙和鸟。', '']]])
    expect(textOf(ucs2)).toEqual([[`${line}大家都来。`, `${vi} vui, mọi người đều đến.`]])
    expect(textOf(down)).toEqual([['春天来了。', ''], ['花开了。', '']])
  })

  test('made by a browser comes back as it was written', async ({ page, api }) => {
    api.admin.join(ME, 'editor')
    const paragraph = '长江边有一个小镇，镇上的人都喜欢喝茶、看鸟、骑马。每天早上，老人们坐在门口，一边吃早饭一边聊天，孩子们背着书包去学校。到了晚上，风很大，大家就早早回家，看电视或者读书。'
    const print = await page.context().newPage()
    await print.setContent(`<body style="font: 16px/1.8 sans-serif"><h1>小镇的一天</h1><p style="text-indent:2em">${paragraph}</p>
      <p style="text-indent:2em"><ruby>我<rt>wǒ</rt>很<rt>hěn</rt>喜<rt>xǐ</rt>欢<rt>huan</rt></ruby>这个地方，<b>真的</b>！</p><p style="break-before:page;text-indent:2em">${paragraph}</p></body>`)
    const pdf = await print.pdf({ format: 'A4', displayHeaderFooter: true, headerTemplate: '<span style="font-size:8px">汉语教程</span>', footerTemplate: '<span class="pageNumber" style="font-size:8px"></span>', margin: { top: '60px', bottom: '60px', left: '60px', right: '60px' } })
    await print.close()
    await page.goto('/admin/import')
    await choose(page, file('a.pdf', pdf))
    await opened(page)
    await expect(found(page)).toContainText('小镇的一天')
    await expect(found(page)).toContainText('Các dòng phiên âm được bỏ qua')
    await send(page, 1).click()
    await expect(done(page)).toBeVisible()
    const [{ title, sentences }] = api.admin.articles
    const paragraphs = sentences.reduce<string[]>((all, s) => (s.para || !all.length ? [...all, s.hanzi] : [...all.slice(0, -1), all.at(-1)! + s.hanzi]), [])
    expect([title, paragraphs]).toEqual(['小镇的一天', [paragraph, '我很喜欢这个地方，真的！', paragraph]])
  })

  test('without text is named as a scan, and others say what is wrong with them', async ({ page, api }) => {
    api.admin.join(ME, 'editor')
    await page.goto('/admin/import')
    const text = { x: 50, y: 700, text: '你好！' }
    const stamp = { x: 400, y: 20, text: '扫描全能王 创建' }
    await choose(
      page, file('scan.pdf', makePdf([[], []])), file('stamp.pdf', makePdf([[stamp], [stamp], [stamp]])), file('locked.pdf', makePdf([[text]], { locked: true })), file('broken.pdf', 'x'),
      file('long.pdf', makePdf(Array.from({ length: 51 }, () => [text]))), file('lost.pdf', makePdf([[{ ...text, font: 'lost' }]])), file('mixed.pdf', makePdf([[], [text], []])),
    )
    await opened(page)
    const why = (name: string) => page.locator('.staff-list > li', { hasText: name }).first()
    await expect(why('scan.pdf')).toContainText('File PDF này không có chữ, có lẽ là bản scan hoặc ảnh chụp.')
    await expect(why('stamp.pdf')).toContainText('File PDF này không có chữ, có lẽ là bản scan hoặc ảnh chụp.')
    await expect(why('locked.pdf')).toContainText('File PDF này có mật khẩu.')
    await expect(why('broken.pdf')).toContainText('Không đọc được file PDF này.')
    await expect(why('long.pdf')).toContainText('File PDF có 51 trang, tối đa 50.')
    await expect(why('lost.pdf')).toContainText('File PDF này không cho biết hình nào là chữ nào')
    await expect(found(page)).toHaveCount(1)
    await expect(found(page)).toContainText('Có trang không có chữ, có lẽ là ảnh. Trang số: 1, 3')
  })
})

test.describe('a link', () => {
  const link = (page: Page) => page.getByLabel('Lấy bài từ link')
  const get = async (page: Page, url: string) => {
    await link(page).fill(url)
    await page.getByRole('button', { name: 'Lấy bài', exact: true }).click()
  }
  const MENU = '<nav><a href="/">首页</a></nav><div class="menu">新闻，体育，音乐。</div>'
  const AFTER = '<div class="related-posts"><p>别的文章：今天天气很好。</p></div><div id="comments"><p>写得真好！谢谢你。</p></div><footer>版权所有，某某网。</footer>'

  test('gives the article of a page, its title and its source, and nothing in the page runs or loads', async ({ page, api }) => {
    api.admin.join(ME, 'editor')
    const url = 'https://www.news.test/a?id=1'
    api.admin.pages.set('http://news.test/a', {
      url, html: `<!DOCTYPE html><html><head><title>我的家_某某网</title><meta property="og:site_name" content="某某网"><link rel="stylesheet" href="https://tracker.test/a.css"></head><body onload="top.hacked = 1">${MENU}
        <div class="wrap has-sidebar"><div class="content"><h1>我的家</h1><table class="infobox"><tr><td>人口：四个，很多。</td></tr></table><p>来源：新华网 记者 小明</p><p>2026-12-30 10:00</p>
        <p>\u3000\u3000我家有四口人。\n        爸爸是<a href="/w">医生</a>。<img src="https://tracker.test/a.png" onerror="top.hacked = 1"></p><p><ruby>妈<rp>(</rp><rt>mā</rt><rp>)</rp></ruby>妈是老师，她很忙。<sup class="reference">[注一]</sup></p><p>（责编：小王）</p>
        <script>top.hacked = 1</script><p hidden>看不见的字。</p><p><a href="/b">下一篇：我的学校，很大。</a></p></div></div>${AFTER}</body></html>`,
    })
    const outside: string[] = []
    page.on('request', (r) => { if (r.url().includes('.test')) outside.push(r.url()) })
    await page.goto('/admin/import')
    await get(page, ' http://news.test/a ')
    await expect(found(page)).toContainText('我的家')
    await expect(found(page)).toContainText('Máy tự tìm phần bài trong trang.')
    await expect(link(page)).toHaveValue('')
    // What is chosen for all does not replace the source of the page
    await page.getByLabel('Nguồn', { exact: true }).fill('SCHINESE')
    await pick(page, 'Quyền sử dụng', 'Được tác giả cho phép')
    await send(page, 1).click()
    await expect(done(page)).toBeVisible()
    expect(api.admin.articles[0]).toMatchObject({ title: '我的家', source: '某某网', sourceUrl: url, rights: 'permission' })
    expect(api.admin.articles[0].sentences.map((s) => [s.hanzi, !!s.para])).toEqual([['我家有四口人。', false], ['爸爸是医生。', false], ['妈妈是老师，她很忙。', true]])
    expect(api.admin.imports[0].name).toBe('www.news.test/a?id=1')
    expect(outside).toEqual([])
    expect(await page.evaluate(() => 'hacked' in window)).toBe(false)
  })

  test('keeps translations below their sentences, and goes together with files', async ({ page, api }) => {
    api.admin.join(ME, 'editor')
    const url = 'https://blog.test/b'
    api.admin.pages.set(url, { url, html: `<title>学习 - Blog</title>${MENU}<article><header><h1>Blog</h1></header>你好！<br>Xin chào!<br><br>我很好。<br>Tôi khỏe.</article>${AFTER}` })
    await page.goto('/admin/import')
    await choose(page, file('a.txt', '再见。'))
    await get(page, url)
    await expect(found(page)).toHaveCount(2)
    await send(page, 2).click()
    await expect(done(page)).toContainText('Đã tải lên 2 bài')
    const article = api.admin.articles.find((a) => a.sourceUrl === url)!
    expect(article).toMatchObject({ title: '学习', source: 'blog.test' })
    expect(article.sentences.map((s) => [s.hanzi, s.vi, !!s.para])).toEqual([['你好！', 'Xin chào!', false], ['我很好。', 'Tôi khỏe.', true]])
  })

  test.describe('that does not work', () => {
    test.use({ failures: [422, 500] })
    test('says why and stays in its field', async ({ page, api }) => {
      api.admin.join(ME, 'editor')
      await page.goto('/admin/import')
      const alert = page.getByRole('alert')
      await expect(page.getByRole('button', { name: 'Lấy bài', exact: true })).toBeDisabled()
      await get(page, 'news.test')
      await expect(alert).toHaveText('Link cần bắt đầu bằng http:// hoặc https://.')
      const reasons = { page_address: 'Không lấy được từ địa chỉ này.', page_unreachable: 'Trang này không trả lời.', page_refused: 'Trang này không tồn tại', page_not_html: 'Link này không phải trang web.', page_too_large: 'Trang này quá lớn.' }
      for (const [code, text] of Object.entries(reasons)) {
        api.admin.pages.set('https://a.test/', code)
        await get(page, 'https://a.test/')
        await expect(alert).toContainText(text)
      }
      // A page that only its own scripts would fill
      api.admin.pages.set('https://a.test/', { url: 'https://a.test/', html: '<title>应用</title><div id="app"></div><script>"你好"</script>' })
      await get(page, 'https://a.test/')
      await expect(alert).toContainText('Không thấy chữ Hán nào trong trang này.')
      await expect(link(page)).toHaveValue('https://a.test/')
      api.down = true
      await get(page, 'https://a.test/')
      await expect(alert).toContainText('Không kết nối được máy chủ.')
    })
  })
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
