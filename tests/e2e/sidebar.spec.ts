import { expect, test } from './fixtures'

test('sidebar closes to icons and opens from the logo', async ({ page }) => {
  await page.goto('/')
  const sidebar = page.locator('.sidebar')
  const width = () => sidebar.evaluate((e) => e.getBoundingClientRect().width)
  const icon = page.locator('.side-icon')

  await page.getByRole('button', { name: 'Đóng thanh bên' }).click()
  await expect.poll(width).toBe(76)
  await expect(sidebar.getByText('Trang chủ')).toBeHidden()
  await expect(icon).toHaveCSS('opacity', '0') // only the logo until hovered

  const open = page.getByRole('button', { name: 'Mở thanh bên' })
  await open.hover()
  await expect(icon).toHaveCSS('opacity', '1')
  await expect(open.locator('svg').first()).toHaveCSS('opacity', '0')
  await sidebar.locator('[href="/thong-ke"]').click()
  await expect(icon).toHaveCSS('opacity', '0')
  await expect.poll(width).toBe(76) // stays closed on another page
  await open.click()
  await expect.poll(width).toBe(240)
  await expect(sidebar.getByText('Trang chủ')).toBeVisible()

  // Keyboard: the same button keeps the focus both ways
  await page.keyboard.press('Enter')
  await expect(open).toBeFocused()
  await expect(icon).toHaveCSS('opacity', '1')
})

test('the page slides over without being laid out on every frame', async ({ page }) => {
  await page.goto('/')
  for (const direction of ['close', 'open']) {
    const seen = await page.evaluate(() => {
      const content = document.querySelector('.content')!
      const left = () => Math.round(content.getBoundingClientRect().left)
      const before = left()
      document.querySelector<HTMLElement>('.side-toggle')!.click()
      return new Promise<{ jump: number; animated: string[]; overflow: number }>((done) => requestAnimationFrame(() => {
        const slide = content.getAnimations()[0]
        slide?.pause()
        if (slide) slide.currentTime = 0
        const jump = left() - before
        const animated = slide ? Object.keys((slide.effect as KeyframeEffect).getKeyframes()[0]).filter((k) => !/offset|easing|composite/i.test(k)) : []
        const overflow = document.documentElement.scrollWidth - innerWidth
        slide?.finish()
        done({ jump, animated, overflow })
      }))
    })
    expect(seen, direction).toEqual({ jump: 0, animated: ['transform'], overflow: 0 })
  }
})
