import { apiClient } from '../../../src/utils/apiClient'
import { getAllMenusAPIUrl, getMenuAPIUrl } from '../../../urls'
import { GET_ALL_MENUS, GET_MENU, UPDATE_MENU } from '../../types'

const apiDispatch = (actionType = '', data) => {
  return {
    type: actionType,
    payload: data
  }
}

export const getAllMenus = (callback = () => {}) => {
  return async dispatch => {
    try {
      const res = await apiClient.get(getAllMenusAPIUrl())
      dispatch(apiDispatch(GET_ALL_MENUS, res.data))
      callback(res.status)
    } catch (err) {
      callback(err.response?.status ?? 500)
    }
  }
}

export const getMenu = (id, callback = () => {}) => {
  return async dispatch => {
    try {
      const res = await apiClient.get(getMenuAPIUrl(id))
      dispatch(apiDispatch(GET_MENU, res.data))
      callback(res.status)
    } catch (err) {
      callback(err.response?.status ?? 500)
    }
  }
}

export const updateMenu = (id, menu, callback = () => {}) => {
  return async dispatch => {
    try {
      const res = await apiClient.put(getMenuAPIUrl(id), {
        menu: menu
      })
      dispatch(apiDispatch(UPDATE_MENU, res.data))
      callback(res.status)
    } catch (err) {
      callback(err.response?.status ?? 500)
    }
  }
}

export const resetMenu = (callback = () => {}) => {
  return dispatch => {
    dispatch(apiDispatch(UPDATE_MENU, {}))
    callback(200)
  }
}
