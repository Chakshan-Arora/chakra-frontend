import { apiClient } from '../../../src/utils/apiClient.js'
import {
  confmanShorturl,
  confmanShorturlApprove,
  confmanShorturlReject,
  deleteUpdateShortURLAPI,
  getLinkForPageUrl,
} from '../../../urls'
import {
  GET_SHORTURLS,
  APPROVE_SHORTURLS,
  DENY_SHORTURLS,
} from '../../types.js'

export const fetchShorturls = callback => {
  return async (dispatch) => {
    try {
      const res = await apiClient.get(confmanShorturl())
      const data = res.data
      dispatch({ type: GET_SHORTURLS, payload: data })
      callback(res.status)
    } catch (err) {
      callback(err.response?.status ?? 500)
    }
  }
}

export const approveShorturls = (id, callback) => {
  return async (dispatch) => {
    try {
      const res = await apiClient.get(confmanShorturlApprove(id))
      const data = res.data
      dispatch({ type: APPROVE_SHORTURLS, payload: data })
      callback(res)
    } catch (err) {
      callback(err.response ?? { status: 500, data: {} })
    }
  }
}

export const denyShorturls = (id, data, callback) => {
  return async (dispatch) => {
    try {
      const res = await apiClient.post(confmanShorturlReject(id), data)
      const responseData = res.data
      dispatch({ type: DENY_SHORTURLS, payload: responseData })
      callback(res)
    } catch (err) {
      callback(err.response ?? { status: 500, data: {} })
    }
  }
}

export const deleteShorturl = (id, callback) => {
  return (dispatch) => {
    apiClient
      .delete(deleteUpdateShortURLAPI(id))
      .then((res) => {
        callback(res)
      })
      .catch((err) => {
        callback(err.response ?? { status: 500, data: {} })
      })
  }
}

export const updateShorturl = (id, data, callback) => {
  return (dispatch) => {
    apiClient
      .patch(deleteUpdateShortURLAPI(id), data)
      .then((res) => {
        callback(res)
      })
      .catch((err) => {
        callback(err.response ?? { status: 500, data: {} })
      })
  }
}
