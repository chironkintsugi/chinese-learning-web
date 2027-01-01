import { CODE, enterCode, expect, expectNoOverflow, LEARNER, seed, test } from './fixtures'

/** Every route of the app. Add new pages here: they get checked at phone width and in Chinese for free. */
const PAGES = [
  '/', '/video', '/word-lists', '/dictionary', '/dictionary?q=学习', '/dictionary?q=quả táo&from=vi', '/leaderboard', '/stats', '/profile', '/premium',
  '/dictation', '/dictation/animation-1', '/shadowing', '/shadowing/animation-1', '/speaking', '/speaking/greetings', '/reading', '/reading/does-not-exist',
  '/vocabulary', '/vocabulary/hsk-1', '/vocabulary/hsk-7', '/vocabulary/hsk-1-1/practice', '/vocabulary/hsk-4-1/practice', '/vocabulary/learned', '/vocabulary/review/practice',
  '/vocabulary/hsk-1-1/words', '/vocabulary/hsk-7/words', '/vocabulary/hsk-1-1/practice?mode=write', '/writing',
  '/games', '/games/word-shooter', '/games/quiz', '/games/quiz?set=hsk-7', '/games/matching', '/games/drag-and-drop',
  '/topics/shopping', '/lessons/journey-to-the-west-3', '/changelog', '/community', '/feedback', '/reset-password', '/does-not-exist',
]
const ARTICLE = '00000000-0000-4000-8000-0000000000a1'
/** Only for somebody with a role; checked in the same way. */
const ADMIN = ['/admin', '/admin/team', '/admin/log', '/admin/topics', '/admin/topics/health', '/admin/classifier', '/admin/articles', `/admin/articles/${ARTICLE}`, '/admin/import', `/admin/articles?import=${ARTICLE}`, '/admin/lessons', `/admin/lessons/${ARTICLE}`, '/admin/lessons?show=built-in', `/admin/lessons/${ARTICLE}/try`, '/admin/lessons/animation-1', '/admin/lessons/does-not-exist', '/admin/topics/does-not-exist', '/admin/articles/does-not-exist', '/admin/does-not-exist']
/** Interface text left in Vietnamese; study content marked translate="no" is meant to stay. */
const VIETNAMESE = /[ăđơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i

test('an error while drawing a page offers a way out and keeps the data', async ({ context }) => {
  // A page of its own: the one of the fixture must not report errors
  const page = await context.newPage()
  await page.route((url) => url.pathname.startsWith('/api/'), (r) => r.fulfill({ json: { user: null, providers: [] } }))
  await page.addInitScript(() => {
    if (sessionStorage.broken) return
    sessionStorage.broken = '1'
    localStorage.setItem('kept', '1')
    Number.prototype.toLocaleString = () => { throw new Error('on purpose') }
  })
  await page.goto('/')
  await expect(page.getByRole('alert')).toContainText('Có lỗi xảy ra')
  await page.getByRole('button', { name: 'Tải lại trang' }).click()
  await expect(page.getByRole('alert')).toHaveCount(0)
  await expect(page.locator('main')).not.toBeEmpty()
  expect(await page.evaluate(() => localStorage.getItem('kept'))).toBe('1')
})

const check = (path: string) =>
  test(`${path} fits a phone and is fully translated`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 740 })
    await seed(page, {}, { lang: 'zh', theme: 'light' })
    await page.goto(path)
    await expect(page.locator('main')).not.toBeEmpty()
    if (path.startsWith('/dictionary?q=')) await expect(page.locator('.entry-body')).toBeVisible()
    await expectNoOverflow(page)
    const left = await page.evaluate((re) => {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
      const out: string[] = []
      for (let n = walker.nextNode(); n; n = walker.nextNode())
        if (new RegExp(re, 'i').test(n.textContent!) && !n.parentElement!.closest('[translate="no"], script, style')) out.push(n.textContent!)
      return out
    }, VIETNAMESE.source)
    expect(left).toEqual([])
  })

PAGES.forEach(check)

/** Pages under the shared header; the dictionary hides its heading, practice and games have their own screens */
const PLAIN = ['/', '/video', '/word-lists', '/leaderboard', '/stats', '/profile', '/premium', '/dictation', '/shadowing', '/speaking', '/reading', '/vocabulary',
  '/vocabulary/hsk-1', '/vocabulary/hsk-1-1/words', '/vocabulary/learned', '/games', '/topics/shopping', '/changelog']

const checkSizes = (path: string) => {
  test(`${path} has the usual sizes of headings and buttons`, async ({ page }) => {
    await page.goto(path)
    await expect(page.locator('main h1')).toHaveCSS('font-size', '24px')
    const odd = await page.locator('main').evaluate((main) => {
      const box = (e: Element) => e.getBoundingClientRect()
      const name = (e: Element) => `"${e.textContent!.trim()}" ${box(e).height}px`
      const buttons = [...main.querySelectorAll('.btn')].filter((e) => box(e).height)
      const controls = [...main.querySelectorAll('.btn, .toggle, .pills button')].filter((e) => box(e).height)
      return [
        ...buttons.filter((e) => ![32, 36, 40].includes(box(e).height)).map(name),
        // Neighbors in one row are equally high
        ...controls.flatMap((a) => controls
          .filter((b) => box(b).left >= box(a).right && box(b).left - box(a).right <= 24 && Math.abs(box(a).top - box(b).top) < 20 && box(a).height !== box(b).height)
          .map((b) => `${name(a)} beside ${name(b)}`)),
      ]
    })
    expect(odd).toEqual([])
  })
}

PLAIN.forEach(checkSizes)

test.describe('admin area', () => {
  test.beforeEach(({ api }) => {
    const me = api.admin.join(LEARNER!, 'admin')
    const other = api.admin.join(`${'long'.repeat(15)}@example.com`, 'editor', 'Nguyễn Hoàng Bảo Trân'.repeat(2), 'Tôn Nữ')
    for (const action of ['admin.made', 'member.added', 'member.changed', 'member.removed', 'something.new'] as const) api.admin.note(action, me, other, { role: 'editor', from: 'admin' })
    api.admin.note('member.added', null, null, { role: 'admin' })
    for (const action of ['topic.changed', 'topic.hidden', 'topic.shown', 'topic.merged', 'topic.split', 'topic.words', 'topic.restored', 'topics.ordered', 'classifier.changed'] as const) {
      api.admin.note(action, me, null, { topic: 'food', into: 'health', words: 3 })
    }
    Object.assign(api.admin.topic('food'), { nameVi: 'Tên rất dài của một chủ đề nào đó', nameZh: '一个非常非常长的主题名称'.repeat(3), mergedInto: 'health' })
    Object.assign(api.admin.topic('health'), { nameZh: '一个非常非常长的主题名称'.repeat(3), hidden: true })
    for (const action of ['article.added', 'article.changed', 'article.deleted', 'article.submitted', 'article.withdrawn', 'article.returned', 'article.published', 'article.scheduled', 'article.unscheduled', 'article.archived', 'article.shown'] as const) {
      api.admin.note(action, me, null, { article: ARTICLE })
      api.admin.note(action, me, other, { article: ARTICLE })
    }
    for (const action of ['import.added', 'import.undone'] as const) api.admin.note(action, me, other, { import: ARTICLE, articles: 3 })
    api.admin.note('import.undone', me, null, { import: ARTICLE, articles: 3 })
    api.admin.write(other, ARTICLE.replace('a1', 'a3'), { import: { id: ARTICLE, name: '一个非常非常长的文件名'.repeat(10) } })
    for (const action of ['lesson.added', 'lesson.changed', 'lesson.deleted', 'lesson.submitted', 'lesson.withdrawn', 'lesson.published', 'lesson.hidden', 'lesson.shown', 'lesson.restored'] as const) {
      api.admin.note(action, me, null, { lesson: ARTICLE })
      api.admin.note(action, me, other, { lesson: ARTICLE })
    }
    const sentence = { hanzi: '足球比赛开始了。', pinyin: 'zú qiú bǐ sài kāi shǐ le'.split(' '), vi: '' }
    api.admin.write(other, ARTICLE.replace('a1', 'a2'), {})
    api.admin.write(me, ARTICLE, {
      title: '一个非常非常长的标题'.repeat(8), sentences: [{ ...sentence, vi: 'Trận bóng đá bắt đầu rồi.' }, { ...sentence, para: true }], topics: { main: 'food', more: ['sports'] }, level: 7, rights: 'license', source: 'x'.repeat(300),
    })
    api.admin.publish(ARTICLE)
    // A version with a time, and one that was returned after it
    Object.assign(api.admin.publish(ARTICLE, '2099-01-01T00:00:00.000Z'), { version: 2, state: 'returned', note: 'x'.repeat(300) })
    api.admin.writeLesson(other, ARTICLE.replace('a1', 'a2'), { emoji: '🎧' })
    api.admin.writeLesson(me, ARTICLE, {
      title: '一个非常非常长的标题'.repeat(8), category: 'journey-to-the-west', youtubeId: 'dQw4w9WgXcQ', level: 7, rights: 'license', source: 'x'.repeat(300),
      sentences: [{ ...sentence, vi: 'Trận bóng đá bắt đầu rồi.', start: 1, end: 3 }, { ...sentence, start: 3, end: 5.5 }],
    })
    api.admin.publishLesson(ARTICLE)
    Object.assign(api.admin.lessons[0], { version: 2, submittedVersion: 2 })
    api.admin.topics.words.push({ slug: 'health', word: '测试词', weight: 2 })
  })
  ADMIN.forEach(check);
  // The published lesson and article, as learners see them
  ['/reading', '/reading?topic=food&hsk=7', `/reading/${ARTICLE}`, '/dictation', '/topics/journey-to-the-west', `/lessons/${ARTICLE}`, `/dictation/${ARTICLE}`, `/shadowing/${ARTICLE}`].forEach(check)
  ADMIN.slice(0, 13).forEach(checkSizes) // up to trying a lesson, which has the screens for practice
  checkSizes(`/reading/${ARTICLE}`)
})

for (const [name, heading] of [['修改密码', '修改密码'], ['删除账号', '删除账号']]) {
  test(`the dialog "${name}" fits a phone and is fully translated`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 740 })
    await seed(page, {}, { lang: 'zh', theme: 'light' })
    await page.goto('/profile')
    await page.getByRole('button', { name }).click()
    await expect(page.getByRole('dialog').getByRole('heading', { name: heading })).toBeVisible()
    await expectNoOverflow(page)
    expect((await page.getByRole('dialog').innerText()).match(VIETNAMESE)).toBeNull()
  })
}

test.describe('start page', () => {
  test.use({ visitor: true })
  for (const path of ['/', '/login', '/register', '/reset-password', '/login?error=google_email_taken']) check(path)

  test('the page for the code fits a phone and is fully translated', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 740 })
    await seed(page, {}, { lang: 'zh' })
    await page.addInitScript(() => sessionStorage.setItem('clw:waiting', JSON.stringify({ id: 'x', email: `${'long'.repeat(15)}@example.com` })))
    await page.goto('/register')
    await expect(page.getByRole('heading', { name: '输入验证码' })).toBeVisible()
    await expectNoOverflow(page)
    expect((await page.locator('main').innerText()).match(VIETNAMESE)).toBeNull()
  })

  test('the page for the new password fits a phone and is fully translated', async ({ page, api }) => {
    api.accounts.set('an@example.com', '0123456789')
    api.resets.set('x', 'an@example.com')
    await page.setViewportSize({ width: 375, height: 740 })
    await seed(page, {}, { lang: 'zh' })
    await page.addInitScript(() => sessionStorage.setItem('clw:resetting', JSON.stringify({ id: 'x', email: `${'long'.repeat(15)}@example.com` })))
    await page.goto('/reset-password')
    for (const [button, next] of [['确认', '修改密码并登录'], ['修改密码并登录', '']]) {
      await expect(page.getByRole('button', { name: button })).toBeVisible()
      await expectNoOverflow(page)
      expect((await page.locator('main').innerText()).match(VIETNAMESE)).toBeNull()
      if (!next) break
      await page.getByLabel('验证码').fill(CODE)
      await page.getByRole('button', { name: button }).click()
    }
  })

  test('leads to registering, signing in, and through a lesson to that lesson', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('.sidebar')).toHaveCount(0)
    await page.getByRole('link', { name: 'Học miễn phí ngay' }).click()
    await expect(page).toHaveURL('/register')
    await page.locator('.brand-link').click()
    await page.locator('.land-lesson').first().click()
    await expect(page).toHaveURL('/login')
    await page.getByRole('link', { name: 'Tạo tài khoản' }).click()
    await page.getByLabel('Email').fill('an@example.com')
    await page.getByRole('textbox', { name: 'Mật khẩu' }).fill('0123456789')
    await page.getByRole('button', { name: 'Tạo tài khoản' }).click()
    await enterCode(page)
    await expect(page).toHaveURL(/\/dictation\/.+/)
    await expect(page.locator('.sidebar')).toBeVisible()
  })

  test('parts appear when scrolled to, up to the very end of the page', async ({ page }) => {
    await page.goto('/')
    const waiting = page.locator('.land-wait')
    await expect(page.locator('.land-end')).toHaveCSS('opacity', '0')
    await page.mouse.move(600, 400)
    await expect(async () => {
      await page.mouse.wheel(0, 500)
      await expect(waiting).toHaveCount(0, { timeout: 100 })
    }).toPass({ timeout: 20_000, intervals: [50] })
    await expect(page.locator('.land-end')).toHaveCSS('opacity', '1')
    await expect(page.locator('.land-links > *').last()).toHaveCSS('opacity', '1')
  })

  test('nothing waits when motion is switched off', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await expect(page.locator('.land-end')).toHaveCSS('opacity', '1')
    await expect(page.locator('.land-wait')).toHaveCount(0)
  })

  test('switches language and brightness', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Dùng giao diện sáng' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
    await page.getByRole('button', { name: 'Đổi sang tiếng Trung' }).click()
    await expect(page.getByRole('link', { name: '立即免费学习' })).toBeVisible()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  })
})
