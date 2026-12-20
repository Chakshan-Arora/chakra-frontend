const { test, expect } = require('@playwright/test')
const { mockApi } = require('./mockApi')
const { createLoginState, consumeLoginState, LOGIN_STATE_KEY } = require('../src/utils/loginState')
const { buildAuthoriseUrl } = require('../src/utils/auth_cred')
const { getOauthAPIUrl } = require('../urls')

const USER = { id: 1, username: 'editor' }

const memoryStorage = () => {
  const items = new Map()
  return {
    getItem: key => (items.has(key) ? items.get(key) : null),
    setItem: (key, value) => items.set(key, String(value)),
    removeItem: key => items.delete(key)
  }
}

async function watchCodeExchange (page) {
  const requests = []
  await page.route('**/api/chakra_auth/oauth_redirect/**', route => {
    requests.push(route.request())
    return route.fulfill({ status: 202, json: { user: USER, msg: 'success' } })
  })
  return requests
}

async function startLogin (page) {
  await page.route('**/oauth/authorise**', route => route.fulfill({ contentType: 'text/html', body: 'provider' }))
  await page.goto('/login/')
  await page.getByRole('button', { name: 'Login with Channel-i' }).click()
  await page.waitForURL('**/oauth/authorise**')
  return new URL(page.url()).searchParams.get('state')
}

async function expectRefused (page, requests) {
  await expect(page.getByRole('button', { name: 'Login with Channel-i' })).toBeVisible()
  await page.waitForLoadState('networkidle')
  expect(requests).toEqual([])
  expect(new URL(page.url()).pathname).toBe('/login/')
}

test.describe('login state value', () => {
  test('is random, long enough and stored', () => {
    const storage = memoryStorage()
    const first = createLoginState(storage)
    expect(first).toMatch(/^[0-9a-f]{32}$/)
    expect(storage.getItem(LOGIN_STATE_KEY)).toBe(first)
    expect(createLoginState(storage)).not.toBe(first)
  })

  test('is accepted once when it matches', () => {
    const storage = memoryStorage()
    const state = createLoginState(storage)
    expect(consumeLoginState(state, storage)).toBe(true)
    expect(storage.getItem(LOGIN_STATE_KEY)).toBeNull()
    expect(consumeLoginState(state, storage)).toBe(false)
  })

  test('is refused when missing or different, and cleared', () => {
    for (const returned of [null, undefined, '', 'something-else']) {
      const storage = memoryStorage()
      createLoginState(storage)
      expect(consumeLoginState(returned, storage)).toBe(false)
      expect(storage.getItem(LOGIN_STATE_KEY)).toBeNull()
    }
  })

  test('is refused when nothing was stored', () => {
    expect(consumeLoginState('abc', memoryStorage())).toBe(false)
    expect(consumeLoginState(null, memoryStorage())).toBe(false)
  })

  test('is added to the authorise URL', () => {
    expect(new URL(buildAuthoriseUrl('abc123')).searchParams.get('state')).toBe('abc123')
  })
})

test('the code is encoded in the API URL', () => {
  expect(getOauthAPIUrl('a+b&c=d/e')).toBe('/api/chakra_auth/oauth_redirect/?code=a%2Bb%26c%3Dd%2Fe')
})

test.describe('login callback', () => {
  test('the login button sends a state value to the provider', async ({ page }) => {
    await mockApi(page, { loggedIn: false })
    expect(await startLogin(page)).toMatch(/^[0-9a-f]{32}$/)
  })

  test('a callback without a state stays on the login page', async ({ page }) => {
    await mockApi(page, { loggedIn: false })
    const requests = await watchCodeExchange(page)
    await startLogin(page)
    await page.goto('/login/?code=abc')
    await expectRefused(page, requests)
  })

  test('a callback with a different state stays on the login page', async ({ page }) => {
    await mockApi(page, { loggedIn: false })
    const requests = await watchCodeExchange(page)
    await startLogin(page)
    await page.goto('/login/?code=abc&state=something-else')
    await expectRefused(page, requests)
  })

  test('a callback in a browser that did not start a login stays on the login page', async ({ page }) => {
    await mockApi(page, { loggedIn: false })
    const requests = await watchCodeExchange(page)
    await page.goto('/login/?code=abc&state=abc')
    await expectRefused(page, requests)
  })

  test('a callback with the matching state exchanges the code', async ({ page }) => {
    await mockApi(page, { loggedIn: false })
    const requests = await watchCodeExchange(page)
    const state = await startLogin(page)
    await page.goto(`/login/?code=a%2Bb&state=${state}`)
    await page.waitForURL('**/home/')
    expect(requests).toHaveLength(1)
    expect(new URL(requests[0].url()).searchParams.get('code')).toBe('a+b')
    expect(requests[0].headers()['x-chakra-login-state']).toBe(state)
    expect(await page.evaluate(key => window.sessionStorage.getItem(key), LOGIN_STATE_KEY)).toBeNull()
  })
})

test.describe('loading page callback', () => {
  const storedState = page => page.evaluate(key => window.sessionStorage.getItem(key), LOGIN_STATE_KEY)

  test('a callback with the matching state exchanges the code', async ({ page }) => {
    await mockApi(page, { loggedIn: false })
    const requests = await watchCodeExchange(page)
    const state = await startLogin(page)
    await page.goto(`/loading/?code=a%2Bb&state=${state}`)
    await page.waitForURL('**/home/')
    expect(requests).toHaveLength(1)
    expect(new URL(requests[0].url()).searchParams.get('code')).toBe('a+b')
    expect(requests[0].headers()['x-chakra-login-state']).toBe(state)
    expect(await storedState(page)).toBeNull()
  })

  for (const [name, query] of [['without a state', 'code=abc'], ['with a different state', 'code=abc&state=something-else']]) {
    test(`a callback ${name} goes to the login page`, async ({ page }) => {
      await mockApi(page, { loggedIn: false })
      const requests = await watchCodeExchange(page)
      await startLogin(page)
      await page.goto(`/loading/?${query}`)
      await page.waitForURL('**/login/')
      await expectRefused(page, requests)
      expect(await storedState(page)).toBeNull()
    })
  }
})
