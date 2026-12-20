const { test, expect } = require('@playwright/test')
const { mockApi } = require('./mockApi')

const DEVICES = [
  { name: 'phone', icon: 2, width: 390, height: 844 },
  { name: 'tablet', icon: 1, width: 768, height: 1024 }
]

// Tall enough that the frame is not clipped to the available height.
test.use({ viewport: { width: 1440, height: 1600 } })

test.beforeEach(async ({ page }) => {
  await mockApi(page)
  await page.goto('/preview/3/')
  await expect(page.locator('iframe')).toBeVisible()
})

// Mode icons are unlabelled SVGs in the bar that precedes the action buttons.
const modeIcon = (page, index) =>
  page
    .getByRole('button', { name: 'Back to edit mode' })
    .locator('xpath=../preceding-sibling::*[1]/*')
    .nth(index)

for (const { name, icon, width, height } of DEVICES) {
  test(`${name} mode renders at ${width}x${height} without horizontal overflow`, async ({ page }) => {
    await modeIcon(page, icon).click()
    const frame = page.frameLocator('iframe')
    await expect(frame.locator('#w')).toHaveText(String(width))
    const box = await page.locator('iframe').boundingBox()
    expect([box.width, box.height]).toEqual([width, height])
    const scrollWidth = await frame.locator('html').evaluate(el => el.scrollWidth)
    expect(scrollWidth).toBeLessThanOrEqual(width)
  })
}

test('desktop mode fills the available width', async ({ page }) => {
  await modeIcon(page, 2).click()
  await modeIcon(page, 0).click()
  const box = await page.locator('iframe').boundingBox()
  const container = await page.locator('iframe').evaluate(el => el.parentElement.clientWidth)
  expect(box.width).toBeCloseTo(container, 0)
  expect(box.width).toBeGreaterThan(1000)
})

test('the previewed page runs apart from the editor', async ({ page }) => {
  await page.evaluate(() => { document.cookie = 'chakra_csrftoken=editor-token; path=/' })
  const frame = page.frameLocator('iframe')
  await expect(frame.locator('#w')).not.toBeEmpty()
  const seen = await frame.locator('html').evaluate(() => {
    const attempt = read => {
      try {
        return String(read())
      } catch (err) {
        return err.name
      }
    }
    return {
      origin: window.origin,
      cookie: attempt(() => document.cookie),
      parentTitle: attempt(() => window.parent.document.title),
      topTitle: attempt(() => window.top.document.title)
    }
  })
  expect(seen).toEqual({
    origin: 'null',
    cookie: 'SecurityError',
    parentTitle: 'SecurityError',
    topTitle: 'SecurityError'
  })
  await expect(page.locator('iframe')).toHaveAttribute('sandbox', 'allow-scripts')
})
