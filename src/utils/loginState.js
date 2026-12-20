export const LOGIN_STATE_KEY = 'chakra_login_state'
export const LOGIN_STATE_HEADER = 'X-Chakra-Login-State'

const browserStorage = () => window.sessionStorage

export function createLoginState (storage = browserStorage()) {
  const bytes = crypto.getRandomValues(new Uint8Array(16))
  const state = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('')
  storage.setItem(LOGIN_STATE_KEY, state)
  return state
}

// The stored value is single use: it is cleared whether or not it matches.
export function consumeLoginState (returned, storage = browserStorage()) {
  const expected = storage.getItem(LOGIN_STATE_KEY)
  storage.removeItem(LOGIN_STATE_KEY)
  return Boolean(expected) && returned === expected
}

// Returns the code and state from a login callback, or null unless this browser started that login.
export function takeLoginCode (search = window.location.search, storage = browserStorage()) {
  const params = new URLSearchParams(search)
  const code = params.get('code')
  const state = params.get('state')
  return code !== null && consumeLoginState(state, storage) ? { code, state } : null
}
