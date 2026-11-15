const { test, expect } = require('@playwright/test')
const { mockApi } = require('./mockApi')

test('login page names Chakra and IIT Roorkee for search results', async ({ page }) => {
  await mockApi(page, { loggedIn: false })
  await page.goto('/login/')
  await expect(page).toHaveTitle('Chakra | IIT Roorkee Content Management System')
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Chakra.*IIT Roorkee/)
})

test('robots.txt exposes only the landing and login pages', async ({ request }) => {
  const res = await request.get('/robots.txt')
  expect(res.status()).toBe(200)
  expect(await res.text()).toBe('User-agent: *\nAllow: /$\nAllow: /login/$\nDisallow: /\n')
})
