import * as types from '../../types'
import { apiClient } from '../../../src/utils/apiClient'
import {
  getPageJsonAPIUrl,
  getEnglishPageJsonAPIUrl,
  getPublishAPIUrl,
  restorePageAPIUrl,
  converToHindiPageAPIUrl
} from '../../../urls'
/*
Actions for Edit Page of the generator interface. 
*/

// getPageJson - Action called when the page is loaded initailly.
// Gets JSON data from the backend API for a given page Id
export const getPageJson = (pageId, callback) => {
  return async dispatch => {
    try {
      const res = await apiClient.get(getPageJsonAPIUrl(pageId), {
        xml_page_pk: pageId
      })
      dispatch({ type: types.GET_PAGE_JSON, payload: res.data })
      callback(res)
    } catch (err) {
      callback(err.response ?? { status: 500, data: {} })
    }
  }
}

// getEnglishPageJson - Action called when the page is loaded initailly.
// Gets English JSON data from the backend API for a given hindi page Id
export const getEnglishPageJson = (pageId, callback) => {
  return async dispatch => {
    try {
      const res = await apiClient.get(getEnglishPageJsonAPIUrl(pageId))
      dispatch({ type: types.GET_ENG_PAGE_JSON, payload: res.data })
      callback(res)
    } catch (err) {
      callback(err.response ?? { status: 500, data: {} })
    }
  }
}

export const publishPage = (pageId, callback) => {
  return async dispatch => {
    try {
      const res = await apiClient.post(getPublishAPIUrl(), {
        xml_page_pk: pageId
      })
      dispatch({ type: types.PUBLISH_PAGE, payload: res.data })
      callback(res.status)
    } catch (err) {
      callback(err.response?.status ?? 500)
    }
  }
}

// setActiveComponentId - Action called to set the Active Component (selected in edit page)
export const setActiveComponentId = componentId => {
  return async dispatch => {
    dispatch({ type: types.SET_COMPOENENT_ID, componentId: componentId })
  }
}

// setPageJson - Action to send updated JSON of a page
export const setPageJson = (pageId, pageJson, callback) => {
  return async dispatch => {
    try {
      const res = await apiClient.put(getPageJsonAPIUrl(pageId), {
        page_data: pageJson
      })
      dispatch({
        type: types.SET_PAGE_JSON,
        pageJson: res.data.json,
      })
      callback(res.status, res.data)
    } catch (err) {
      callback(
        err?.response?.status || 500,
        err?.response?.data,
        err
      )
    }
  }
}

export const addNewComponent = (pageId, completeJsonData, maxComponentId) => {
  return async dispatch => {
    dispatch({
      type: types.ADD_NEW_COMPONENT,
      pageJson: completeJsonData,
      maxComponentId: maxComponentId + 1
    })
  }
}

export const restorePage = (pageId, callback) => {
  return async dispatch => {
    try {
      const res = await apiClient.get(restorePageAPIUrl(pageId))
      callback(res)
    } catch (err) {
      callback(err.response ?? { status: 500, data: {} })
    }
  }
}
export const hindiConvert = (pageId, callback) => {
  return async dispatch => {
    try {
      const res = await apiClient.post(converToHindiPageAPIUrl(pageId))
      callback(res)
    } catch (err) {
      callback(err.response ?? { status: 500, data: {} })
    }
  }
}
