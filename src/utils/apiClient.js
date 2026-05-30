import axios from 'axios'
import { getErrorMessage } from './errorMap'

export const apiClient = axios.create({
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.response.use(
  response => response,
  error => {
    const cfg = error.config || {}
    if (!cfg.skipErrorToast && typeof window !== 'undefined') {
      const errorMessage = getErrorMessage(error)
      window.dispatchEvent(
        new CustomEvent('API_ERROR', { detail: { message: errorMessage } })
      )
    }
    return Promise.reject(error)
  }
)
