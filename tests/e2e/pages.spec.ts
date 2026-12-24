import { expect, expectNoOverflow, seed, test } from './fixtures'

/** Every route of the app. Add new pages here: they get checked at phone width and in Chinese for free. */
const PAGES = [
  '/', '/video', '/word-lists', '/dictionary', '/dictionary?q=学习', '/leaderboard', '/stats', '/profile', '/premium',
  '/dictation', '/dictation/animation-1', '/shadowing', '/shadowing/animation-1', '/speaking', '/speaking/greetings',
  '/vocabulary', '/vocabulary/hsk-1', '/vocabulary/hsk-1-1/practice', '/vocabulary/learned', '/vocabulary/review/practice',
  '/games', '/games/word-shooter', '/games/quiz', '/games/matching', '/games/drag-and-drop',
  '/topics/shopping', '/lessons/journey-to-the-west-3', '/changelog', '/community', '/feedback', '/does-not-exist',
]
/** Interface text left in Vietnamese; study content marked translate="no" is meant to stay. */
const VIETNAMESE = /[ăđơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i

for (const path of PAGES) {
  test(`${path} fits a phone and is fully translated`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 740 })
    await seed(page, {}, { lang: 'zh', theme: 'light' })
    await page.goto(path)
    await expect(page.locator('main')).not.toBeEmpty()
    if (path.includes('q=')) await expect(page.locator('.entry-body')).toBeVisible()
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
}
