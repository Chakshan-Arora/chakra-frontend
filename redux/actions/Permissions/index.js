import { apiClient } from "../../../src/utils/apiClient";
import { createPermissionAPIUrl, getPagesAPIUrl, getJoshFoldersAPIUrl, getPermissionAPIUrl, deletePermissionAPIUrl } from "../../../urls";

export const getPages = (nodeId, callback) => {
    return async dispatch => {
        try {
            const res = await apiClient.get(getPagesAPIUrl(nodeId))
            callback(res)
        } catch (err) {
            callback(err.response ?? { status: 500, data: {} })
        }
    }
}

export const getJoshFolders = (callback) => {
    return async dispatch => {
        try {
            const res = await apiClient.get(getJoshFoldersAPIUrl())
            callback(res)
        } catch (err) {
            callback(err.response ?? { status: 500, data: {} })
        }
    }
}

export const createPermission = (data, callback) => {
    return async dispatch => {
        try {
            const res = await apiClient.post(createPermissionAPIUrl(), data)
            callback(res)
        } catch (err) {
            callback(err.response ?? { status: 500, data: {} })
        }
    }
}

export const getPermission = (data, callback) => {
    return async dispatch => {
        try {
            const res = await apiClient.get(getPermissionAPIUrl(data.role, data.pk))
            callback(res)
        } catch (err) {
            callback(err.response ?? { status: 500, data: {} })
        }
    }
}


export const deletePermission = (id, callback) => {
    return async dispatch => {
        try {
            const res = await apiClient.delete(deletePermissionAPIUrl(id))
            callback(res)
        } catch (err) {
            callback(err.response ?? { status: 500, data: {} })
        }
    }
}
