import { apiClient } from './apiClient'
import { getOauthAPIUrl, getWhoAmIAPIUrl } from '../../urls'
import { CodeOutlined } from '@material-ui/icons'

async function getUser (code) {
  let log = false
  let user = null
  if (code !== undefined && code !== null) {
    user = await apiClient
      .get(getOauthAPIUrl(code), { withCredentials: true, skipErrorToast: true })
      .then(res => {
        return res.data.user
      })
      .catch(() => null)
    if (user !== null) {
      log = true
    }
  } else {
    await apiClient
      .get(getWhoAmIAPIUrl(), { withCredentials: true, skipErrorToast: true })
      .then(res => {
        if (res.status === 200) {
          user = res.data
          log = true
        } else {
          log = false
          user = null
        }
      })
      .catch(() => {
        log = false
        user = null
      })
  }
  const payload = {
    user: user,
    log: log
  }
  return payload
}

export default getUser
