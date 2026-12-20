export const CLIENT_ID = process.env.NEXT_PUBLIC_CLIENT_ID
export const REDIRECT_URI = process.env.NEXT_PUBLIC_OAUTH_REDIRECT_URI
export const CHANNELI_URL =
  process.env.NEXT_PUBLIC_CHANNELI_URL || 'https://stage.channeli.in'
export const OAUTH_AUTHORISE_URL = `${CHANNELI_URL}/oauth/authorise?client_id=${CLIENT_ID}&redirect_uri=${REDIRECT_URI}`

export const buildAuthoriseUrl = state =>
  `${OAUTH_AUTHORISE_URL}&state=${encodeURIComponent(state)}`
