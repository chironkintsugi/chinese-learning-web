import { expect, expectNoOverflow, seed, test } from './fixtures'

/** Every route of the app. Add new pages here: they get checked at phone width and in Chinese for free. */
const PAGES = [
  '/', '/video', '/danh-sach-tu', '/tu-dien', '/tu-dien?q=学习', '/xep-hang', '/thong-ke', '/ho-so', '/premium',
  '/dictation', '/dictation/hoat-hinh-1', '/shadowing', '/shadowing/hoat-hinh-1', '/luyen-noi', '/luyen-noi/chao-hoi',
  '/tu-vung', '/tu-vung/hsk-1', '/tu-vung/hsk-1-1/luyen', '/tu-vung/da-hoc', '/tu-vung/on-tap/luyen',
  '/tro-choi', '/tro-choi/ban-tu', '/tro-choi/trac-nghiem', '/tro-choi/noi-tu', '/tro-choi/keo-tha',
  '/chu-de/mua-sam', '/bai-hoc/tay-du-ky-3', '/nhat-ky', '/cong-dong', '/gop-y', '/khong-ton-tai',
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
