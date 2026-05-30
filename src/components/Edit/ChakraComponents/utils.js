import { setPageJson } from '../../../../redux/actions/Edit'
import { apiClient } from '../../../utils/apiClient'
import { components } from './config'

const SUCCESS = 200

// Let's write a linear search too!
export const componentSearchLinear = (childrenArray, componentId) => {
  let component
  for (let i = 0; i < childrenArray.length; i++) {
    if (childrenArray[i].id === componentId) {
      return childrenArray[i]
    }
    if (childrenArray[i].children === undefined) {
      continue
    }
    component = componentSearchLinear(childrenArray[i].children, componentId)
    if (component !== null) {
      return component
    }
  }
  if (component === undefined) return null
  return component
}

export const getComponentJson = (pageJson, componentId) => {
  // pageJson has first component HTML
  return componentSearchLinear(pageJson.children, componentId)
}

// This is a binary search for the given ID inside the json we have.
// Since IDs are assigned in an increasing order, a binary search works
// effectively here.

export const searchComponent = (
  childrenArray,
  componentId,
  startIdx,
  endIdx
) => {
  if (startIdx === endIdx) {
    if (childrenArray[startIdx].id === componentId) {
      return childrenArray[startIdx]
    }
    if (childrenArray[startIdx].children === undefined) return null
    else {
      if (childrenArray[startIdx].children === undefined) return null
      return searchComponent(
        childrenArray[startIdx].children,
        componentId,
        0,
        childrenArray[startIdx].children.length - 1
      )
    }
  }

  if (childrenArray[parseInt(endIdx / 2)].id === componentId) {
    return childrenArray[parseInt(endIdx / 2)]
  } else if (childrenArray[parseInt(endIdx / 2)].id > componentId) {
    return searchComponent(
      childrenArray.slice(startIdx, parseInt(endIdx / 2) + 1),
      componentId,
      0,
      parseInt(endIdx / 2) - startIdx
    )
  } else if (childrenArray[parseInt(endIdx / 2)].id < componentId) {
    if (childrenArray[parseInt(endIdx / 2) + 1].id > componentId) {
      return searchComponent(
        childrenArray[parseInt(endIdx / 2)].children,
        componentId,
        0,
        childrenArray[parseInt(endIdx / 2)].children.length - 1
      )
    }

    const slice =
      parseInt(endIdx / 2) + 1 === endIdx
        ? Array(childrenArray[endIdx])
        : childrenArray.slice(parseInt(endIdx / 2) + 1, endIdx + 1)

    return searchComponent(
      slice,
      componentId,
      0,
      endIdx - (parseInt(endIdx / 2) + 1)
    )
  }
}

export const setComponentJSON = (
  componentId,
  componentJSON,
  completeJsonData
) => {
  for (let i = 0; i < completeJsonData.children.length; i++) {
    if (completeJsonData.children[i].id === componentId) {
      completeJsonData.children[i] = componentJSON
      return completeJsonData
    }
    if (completeJsonData.children[i].children !== undefined) {
      const b = setComponentJSON(
        componentId,
        componentJSON,
        completeJsonData.children[i]
      )
      if (b !== null) {
        completeJsonData.children[i] = b
        return completeJsonData
      }
    }
  }
  return null
}

export const addSiblingComponentJSON = (
  componentId, // needed to choose parent
  componentJSON,
  completeJsonData
) => {
  for (let i = 0; i < completeJsonData.children.length; i++) {
    if (completeJsonData.children[i].id === componentId) {
      if (getParent(componentId, completeJsonData).label === 'Body') {
        completeJsonData.children.splice(
          completeJsonData.children.length - 1,
          0,
          componentJSON
        ) // add before footer
        return completeJsonData
      }
      completeJsonData.children.push(componentJSON)
      return completeJsonData
    }
    if (completeJsonData.children[i].children !== undefined) {
      const b = addSiblingComponentJSON(
        componentId,
        componentJSON,
        completeJsonData.children[i]
      )
      if (b !== null) {
        completeJsonData.children[i] = b
        return completeJsonData
      }
    }
  }
  return null
}

export const addChildComponentJSON = (
  componentId, // needed to choose parent
  componentJSON,
  completeJsonData
) => {
  for (let i = 0; i < completeJsonData.children.length; i++) {
    if (completeJsonData.children[i].id === componentId) {
      if (completeJsonData.children[i].children === undefined) {
        completeJsonData.children[i].children = []
      }
      completeJsonData.children[i].children.push(componentJSON)
      return completeJsonData
    }
    if (completeJsonData.children[i].children !== undefined) {
      const b = addChildComponentJSON(
        componentId,
        componentJSON,
        completeJsonData.children[i]
      )
      if (b !== null) {
        completeJsonData.children[i] = b
        return completeJsonData
      }
    }
  }
  return null
}
export const addNewSection = (componentJson, completeJsonData) => {
  // Append it to the end of body children
  // 1st Index is the body tag
  if (completeJsonData.children[1].children === undefined) {
    completeJsonData.children[1].children = []
  }
  completeJsonData.children[1].children.pop()
  completeJsonData.children[1].children.push(componentJson)
  completeJsonData.children[1].children.push({
    label: 'Footer',
    innerText: '',
    children: []
  })
  return completeJsonData
}

export const save = (
  dispatch,
  pageId,
  activeComponentId,
  data,
  pageJson,
  generateToast
) => {
  dispatch(
    setPageJson(
      pageId,
      setComponentJSON(activeComponentId, data, pageJson),
      status => {
        if (status === SUCCESS) {
          generateToast('success', 'Saved Successfully', 1000)
        }
      }
    )
  )
}

export const saveAndAdd = (
  dispatch,
  pageId,
  activeComponentId,
  data,
  pageJson,
  generateToast
) => {
  let newJson = setComponentJSON(activeComponentId, data, pageJson)
  const newDesc = data
  newJson = addSiblingComponentJSON(activeComponentId, newDesc, newJson)
  dispatch(
    setPageJson(pageId, newJson, status => {
      if (status === SUCCESS) {
        generateToast('success', 'Saved Successfully', 1000)
      }
    })
  )
}

export async function getImages (pageId, callback) {
  try {
    const res = await apiClient.get(
      `/api/generator/image?xml_page_pk=${pageId.toString()}`
    )
    callback(res.data.images)
  } catch (err) {
    callback([])
  }
}

export const getComponent = (config, componentLabel) => {
  const arrayObj = Object.entries(config)

  for (let i = 0; i < arrayObj.length; ++i) {
    if (componentLabel === arrayObj[i][0]) {
      return arrayObj[i][1]
    }
    if (arrayObj[i][1].types !== undefined) {
      const b = getComponent(arrayObj[i][1].types, componentLabel)

      if (b !== null) {
        return b
      }
    }
  }
  return null
}

export const getComponentFromConfig = componentLabel => {
  return getComponent(components, componentLabel)
}

export const getActive = (componentLabel, activeKeyword) => {
  const keyword =
    activeKeyword === null || activeKeyword === undefined
      ? 'active'
      : activeKeyword
  const conf = getComponentFromConfig(componentLabel)
  if (conf !== null) return conf[keyword]
  return null
}

// Delete a Component and its children!!

export const deleteComponent = (componentId, completeJsonData) => {
  for (let i = 0; i < completeJsonData.children.length; ++i) {
    if (componentId === completeJsonData.children[i].id) {
      completeJsonData.children.splice(i, 1)
      return completeJsonData.id
    }

    if (completeJsonData.children[i].children !== undefined) {
      const b = deleteComponent(componentId, completeJsonData.children[i])
      if (b !== null) return b
    }
  }
  return null
}

export const getParent = (componentId, completeJsonData) => {
  for (let i = 0; i < completeJsonData.children.length; i++) {
    if (completeJsonData.children[i].id === componentId) {
      return completeJsonData
    }
    if (completeJsonData.children[i].children !== undefined) {
      const b = getParent(componentId, completeJsonData.children[i])
      if (b !== null) {
        return b
      }
    }
  }
  return null
}

export const getParentContainer = (componentId, completeJsonData) => {
  const containerLabels = [
    'FullWidthContainer',
    'HalfWidthContainer',
    'EightyTwentyContainer',
    'TwentyEightyContainer',
    'SixtyFortyContainer',
    'FortySixtyContainer'
  ]
  try {
    if (
      containerLabels.includes(
        getComponentJson(completeJsonData, componentId).label
      )
    ) {
      return getComponentJson(completeJsonData, componentId).label
    }
    const parent = getParent(componentId, completeJsonData)
    if (parent) {
      if (containerLabels.includes(parent.label)) {
        return parent.label
      }
      return getParentContainer(parent.id, completeJsonData)
    }
  } catch (_err) {
    return null
  }
  return null
}
