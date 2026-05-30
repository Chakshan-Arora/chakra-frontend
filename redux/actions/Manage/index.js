import { apiClient } from '../../../src/utils/apiClient'
import {
  GET_PAGE_ACTIVITY,
  GET_PAGE_FILES,
  GET_PAGE_MAINTAINERS,
  SET_MANAGE_PAGE_JSON,
  SET_PAGE_JSON,
  GET_ALL_SHORTURLS
} from '../../types'
import {
  basePageFileAPI,
  createShortURLAPI,
  getDeletePageFileAPI,
  getPageActivityAPI,
  getPageFileAPI,
  getPageJsonAPIUrl,
  getPageMaintainersAPI,
  getShortURLSAPI,
  createSubdomainURL,
  updatePageHeadApi
} from '../../../urls'
import { getPageInfo } from '../Common'

const apiDispatch = (actionType = '', data) => {
  return {
    type: actionType,
    payload: data,
  }
}

export const getPageActivities = (id, params) => {
  const url = getPageActivityAPI(id)
  return dispatch => {
    apiClient
      .get(url, { withCredentials: true })
      .then(res => {
        const getTime = activity => {
          return new Date(activity.time).getTime()
        }
        res.data.sort((a, b) =>
          getTime(a) > getTime(b) ? -1 : getTime(a) > getTime(b) ? 1 : 0
        )
        dispatch(apiDispatch(GET_PAGE_ACTIVITY, res.data))
      })
      .catch(error => { })
  }
}
export const getPageMaintainers = id => {
  const url = getPageMaintainersAPI(id)
  return dispatch => {
    apiClient
      .get(url, { withCredentials: true })
      .then(res => {
        dispatch(apiDispatch(GET_PAGE_MAINTAINERS, res.data))
      })
      .catch(error => { })
  }
}

export const getPageFiles = id => {
  const url = getPageFileAPI(id)
  return dispatch => {
    apiClient
      .get(url, { withCredentials: true })
      .then(res => {
        dispatch(apiDispatch(GET_PAGE_FILES, res.data.images))
      })
      .catch(error => { })
  }
}

export const createPageFile = (data, callback) => {
  const url = basePageFileAPI()
  return (dispatch, getState) => {
    apiClient
      .post(url, data)
      .then(res => {
        const oldFiles = getState().manage.files
        const newFiles = [...oldFiles, res.data.image]
        dispatch(apiDispatch(GET_PAGE_FILES, newFiles))
      })
      .catch(error => { })
  }
}
export const deletePageFile = (file, pageId) => {
  return (dispatch, getState) => {
    const url = getDeletePageFileAPI(file, pageId)
    apiClient
      .delete(url, { withCredentials: true })
      .then(res => {
        const oldFiles = getState().manage.files
        const newFiles = oldFiles.filter(
          oldFile => oldFile.label !== file.label
        )
        dispatch(apiDispatch(GET_PAGE_FILES, newFiles))
      })
      .catch(error => { })
  }
}

export const getManagePageJson = (pageId, callback = () => { }) => {
  return async dispatch => {
    try {
      const res = await apiClient.get(getPageJsonAPIUrl(pageId))
      dispatch(apiDispatch(SET_MANAGE_PAGE_JSON, res.data.json))
      callback(res.status)
    } catch (err) {
      callback(err.response?.status ?? 500)
    }
  }
}

export const updateManagePageJson = (
  pageId,
  title,
  description,
  search_keywords,
  callback = () => { }
) => {
  return async dispatch => {
    try {
      const res = await apiClient.put(updatePageHeadApi(pageId), {
        title: title,
        description: description,
        search_keywords: search_keywords,
      })
      dispatch(apiDispatch(SET_PAGE_JSON, res.data.json))
      dispatch(getPageInfo(pageId))
      callback(res.status)
    } catch (err) {
      callback(err.response?.status ?? 500)
    }
  }
}
export const createShortURL = (data, callback = () => { }) => {
  return async dispatch => {
    try {
      const res = await apiClient.post(createShortURLAPI(), data)
      callback(res)
    } catch ({ response }) {
      callback(response)
    }
  }
}

export const deletePage = (id, callback) => {
  return dispatch => {
    apiClient
      .delete(getPageJsonAPIUrl(id))
      .then(res => {
        callback(res.status)
      })
      .catch(err => {
        callback(err.response?.status ?? 500)
      })
  }
}

export const getShortURLS = id => {
  const url = getShortURLSAPI(id)
  return dispatch => {
    apiClient
      .get(url, { withCredentials: true })
      .then(res => {
        dispatch(apiDispatch(GET_ALL_SHORTURLS, res.data))
      })
      .catch(() => {})
  }
}

export const requestSubdomain = (data, callback) => {
  return dispatch => {
    apiClient
      .post(createSubdomainURL(), data)
      .then(res => {
        callback(res)
      })
      .catch(({ response }) => {
        callback(response)
      })
  }
}
