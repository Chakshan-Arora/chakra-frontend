import { apiClient } from '../../../src/utils/apiClient'
import {
  getAllFootersAPIUrl,
  getFooterAPIUrl,
  createFooterAPIUrl,
  updateFooterAPIUrl,
  deleteFooterAPIUrl
} from '../../../urls'
import { GET_ALL_FOOTERS, GET_FOOTER, UPDATE_FOOTER } from '../../types'

const apiDispatch = (actionType = '', data) => {
  return {
    type: actionType,
    payload: data
  }
}

export const getAllFooters = (callback = () => {}) => {
  return async dispatch => {
    try {
      const res = await apiClient.get(getAllFootersAPIUrl())
      dispatch(apiDispatch(GET_ALL_FOOTERS, res.data))
      callback(res.status)
    } catch (err) {
      callback(err.response?.status ?? 500)
    }
  }
}

export const getFooter = (id, callback = () => {}) => {
  return async dispatch => {
    try {
      const res = await apiClient.get(getFooterAPIUrl(id))
      dispatch(apiDispatch(GET_FOOTER, res.data))
      callback(res.status)
    } catch (err) {
      callback(err.response?.status ?? 500)
    }
  }
}

export const createFooter = (footerData, callback = () => {}) => {
  return async dispatch => {
    try {
      const res = await apiClient.post(createFooterAPIUrl(), footerData)
      dispatch(apiDispatch(UPDATE_FOOTER, res.data))
      callback(res.status)
    } catch (err) {
      callback(err.response?.status ?? 500)
    }
  }
}

export const updateFooter = (id, footerData, callback = () => {}) => {
  return async dispatch => {
    try {
      const res = await apiClient.put(updateFooterAPIUrl(id), footerData)
      dispatch(apiDispatch(UPDATE_FOOTER, res.data))
      callback(res.status)
    } catch (err) {
      callback(err.response?.status ?? 500)
    }
  }
}

export const patchFooter = (id, footerData, callback = () => {}) => {
  return async dispatch => {
    try {
      const res = await apiClient.patch(updateFooterAPIUrl(id), footerData)
      dispatch(apiDispatch(UPDATE_FOOTER, res.data))
      callback(res.status)
    } catch (err) {
      callback(err.response?.status ?? 500)
    }
  }
}

export const deleteFooter = (id, callback = () => {}) => {
  return async dispatch => {
    try {
      const res = await apiClient.delete(deleteFooterAPIUrl(id))
      callback(res.status)
    } catch (err) {
      callback(err.response?.status ?? 500)
    }
  }
}

export const resetFooter = (callback = () => {}) => {
  return async dispatch => {
    try {
      dispatch(apiDispatch(UPDATE_FOOTER, {}))
      callback()
    } catch (err) {
      callback(err.response?.status ?? 500)
    }
  }
}
