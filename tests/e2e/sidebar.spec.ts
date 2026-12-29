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
  await sidebar.locator('[href="/stats"]').click()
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

test('the whole menu shows without scrolling, down to a height of 600px', async ({ page }) => {
  await page.goto('/')
  const look = () => page.evaluate(() => {
    const nav = document.querySelector('.nav')!
    const box = (s: string) => document.querySelector(s)!.getBoundingClientRect()
    return {
      hidden: Math.max(0, nav.scrollHeight - nav.clientHeight),
      items: [...new Set([...nav.querySelectorAll('.nav-item')].map((e) => e.getBoundingClientRect().height))],
      inside: box('.premium').height >= 30 && box('.user').bottom <= innerHeight,
    }
  })
  for (const state of ['open', 'closed']) {
    if (state === 'closed') await page.getByRole('button', { name: 'Đóng thanh bên' }).click()
    for (const height of [600, 640, 679, 680, 730, 900]) {
      await page.setViewportSize({ width: 1366, height })
      await expect.poll(look, `${state} at ${height}`).toEqual({ hidden: 0, items: [36], inside: true })
    }
  }
})

test('the page has the same margins with the sidebar open and closed', async ({ page }) => {
  await page.goto('/')
  const margins = () => page.evaluate(() => {
    const [room, content] = ['.main', '.content'].map((s) => document.querySelector(s)!.getBoundingClientRect())
    return [content.left - room.left, room.right - content.right].map(Math.round)
  })
  for (const width of [1100, 1536, 2560]) {
    await page.setViewportSize({ width, height: 800 })
    const open = await margins()
    expect(Math.abs(open[0] - open[1]), `both sides at ${width}`).toBeLessThanOrEqual(1)
    await page.getByRole('button', { name: 'Đóng thanh bên' }).click()
    await expect.poll(margins, `closed at ${width}`).toEqual(open)
    await page.getByRole('button', { name: 'Mở thanh bên' }).click()
    await expect.poll(margins, `open again at ${width}`).toEqual(open)
  }
})

test('every page starts and ends at the same distance from the sides', async ({ page }) => {
  test.slow() // opens many pages
  await page.setViewportSize({ width: 1536, height: 800 })
  for (const [path, part] of [
    ['/', '.hero'], ['/speaking', '.hero'], ['/dictation', '.hero'], ['/dictation', '.lib-body .lessons'], ['/shadowing', '.hero'],
    ['/video', '.promo'], ['/word-lists', '.hero'], ['/games', '.game-list'], ['/stats', '.stats-page > section'], ['/premium', '.bill-box'],
  ]) {
    await page.goto(path)
    // Again until it holds: the lessons take the place of their placeholders
    await expect.poll(async () => {
      const box = await page.locator(part).first().boundingBox()
      return box && [box.x, 1536 - box.x - box.width].map(Math.round)
    }, `${path} ${part}`).toEqual([264, 24])
  }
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
