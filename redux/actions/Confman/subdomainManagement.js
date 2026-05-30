import { apiClient } from '../../../src/utils/apiClient.js'
import {
  confmanSubdomainUrl,
  confmanSubdomainUrlApprove,
  confmanSubdomainUrlReject,
  confmanSubdomainDelete,
} from '../../../urls'
import {
  GET_SUBDOMAIN_URLS,
  APPROVE_SUBDOMAIN_URL,
  DENY_SUBDOMAIN_URL,
} from '../../types.js'

export const fetchData = callback => {
  return async (dispatch) => {
    try {
      const res = await apiClient.get(confmanSubdomainUrl())
      const data = res.data
      dispatch({ type: GET_SUBDOMAIN_URLS, payload: data })
      callback(res)
    } catch (err) {
      callback(err.response ?? { status: 500, data: {} })
    }
  }
}

export const approveSubdomain = (id, callback) => {
  return async (dispatch) => {
    try {
      const res = await apiClient.get(confmanSubdomainUrlApprove(id))
      const data = res.data
      dispatch({ type: APPROVE_SUBDOMAIN_URL, payload: data })
      callback(res)
    } catch (err) {
      callback(err.response ?? { status: 500, data: {} })
    }
  }
}

export const denySubdomain = (id, data, callback) => {
  return async (dispatch) => {
    try {
      const res = await apiClient.post(confmanSubdomainUrlReject(id), data)
      const responseData = res.data
      dispatch({ type: DENY_SUBDOMAIN_URL, payload: responseData })
      callback(res)
    } catch (err) {
      callback(err.response ?? { status: 500, data: {} })
    }
  }
}

export const deleteSubdomain = (id, callback) => {
  return async (dispatch) => {
    try {
      const res = await apiClient.delete(confmanSubdomainDelete(id))
      const data = res.data
      dispatch({ type: DENY_SUBDOMAIN_URL, payload: data })
      callback(res)
    } catch (err) {
      callback(err.response ?? { status: 500, data: {} })
    }
  }
}
