import { apiClient } from '../../../src/utils/apiClient'
import { GET_ROOT_NODES, SET_ACTIVE_NODE, GET_NODE_DATA, UPDATE_ACTIVE_NODE_DATA, RESET_ACTIVE_NODE, CREATE_PAGE } from '../../types'
import {
  getNodeDataUrl,
  getRootNodesAPIUrl,
  duplicatePageAPIUrl,
  getAddPageAPIUrl,
  getAllNodesAPIUrl,
  getTemplatesAPIUrl,
  publishAllPagesUrl,
  getPublishStateUrl,
  FILE_APIS,
  FOLDER_APIS
} from '../../../urls'

export const getRootNodes = callback => {
  return async dispatch => {
    try {
      const res = await apiClient.get(getRootNodesAPIUrl())
      dispatch({ type: GET_ROOT_NODES, payload: res.data })
      callback(res.status)
    } catch (err) {
      callback(err.response?.status ?? 500)
    }
  }
}

export const getAllNodes = callback => {
  return async dispatch => {
    try {
      const res = await apiClient.get(getAllNodesAPIUrl())
      callback(res)
    } catch (err) {
      callback({ status: err.response?.status ?? 500, data: [] })
    }
  }
}

export const setActiveNode = (activeNode, callback) => {
  return async dispatch => {
    dispatch({ type: SET_ACTIVE_NODE, payload: activeNode })
    callback(200)
  }
}

export const setNodeData = (activeNode, callback) => {
  return async dispatch => {
    try {
      const res = await apiClient.get(getNodeDataUrl(activeNode))
      dispatch({ type: GET_NODE_DATA, payload: res.data })
      callback({ status: res.status, data: res.data })
    } catch (err) {
      callback({ status: err.response?.status ?? 500, data: null })
    }
  }
}

export const addNodeData = (node, callback) => {
  return async dispatch => {
    try {
      const res = await apiClient.get(getNodeDataUrl(node))
      dispatch({ type: UPDATE_ACTIVE_NODE_DATA, payload: res.data })
      callback({ status: res.status, data: res.data })
    } catch (err) {
      callback({ status: err.response?.status ?? 500, data: null })
    }
  }
}

export const duplicatePage = (pageId, title, callback) => {
  return async dispatch => {
    try {
      const res = await apiClient.post(duplicatePageAPIUrl(pageId), {
        title: title,
      })
      callback(res)
    } catch (err) {
      callback(err.response ?? { status: 500, data: {} })
    }
  }
}

export const createPage = (data, callback) => {
  return async (dispatch, getState) => {
    try {
      const res = await apiClient.post(getAddPageAPIUrl(), data)
      dispatch({ type: CREATE_PAGE, payload: res.data })
      callback(res)
    } catch (err) {
      callback(err.response ?? { status: 500, data: {} })
    }
  }
}

export const createNode = (data, callback) => {
  return async (dispatch, getState) => {
    try {
      const res = await apiClient.post(FOLDER_APIS.create_node, data)
      callback(res)
    } catch (err) {
      callback(err.response ?? { status: 500, data: {} })
    }
  }
}
export const createStaticNode = (id, callback) => {
  return async (dispatch, getState) => {
    try {
      const res = await apiClient.get(`${FOLDER_APIS.folderItem}/${id}/${FOLDER_APIS.create_static}`)
      callback(res)
    } catch (err) {
      callback(err.response ?? { status: 500, data: {} })
    }
  }
}

export const getTemplates = callback => {
  return async dispatch => {
    try {
      const res = await apiClient.get(getTemplatesAPIUrl())
      callback(res)
    } catch (err) {
      callback({ status: err.response?.status ?? 500, data: [] })
    }
  }
}

export const publishAll = (data, callback) => {
  return async (dispatch, getState) => {
    try {
      const res = await apiClient.post(publishAllPagesUrl(), data)
      callback(res)
    } catch (err) {
      callback(err.response ?? { status: 500, data: {} })
    }
  }
}

export const getPublishState = (id, callback) => {
  return async (dispatch, getState) => {
    try {
      const res = await apiClient.get(getPublishStateUrl(id))
      callback(res)
    } catch (err) {
      callback(err.response ?? { status: 500, data: {} })
    }
  }
}

export const resetActiveNode = (callback) => {
  return async dispatch => {
    dispatch({ type: RESET_ACTIVE_NODE })
    callback(200)
  }
}
