export const BaseAPIUrl = () => {
  return '/api'
}

export const BaseChakraAuthAPIUrl = () => {
  return `${BaseAPIUrl()}/chakra_auth`
}

export const BaseGeneratorAPIUrl = () => {
  return `${BaseAPIUrl()}/generator`
}
export const BaseConfmanAPIUrl = () => {
  return `${BaseAPIUrl()}/confman`
}

export const BaseConfmanApiUrl = () => {
  return `${BaseAPIUrl()}/confman`
}

// Login and Auth related URLs

export const whoAmiAPIUrl = () => {
  return `${BaseChakraAuthAPIUrl()}/whoami`
}

// Edit Page URLs
export const getPageJsonAPIUrl = id => {
  return `${BaseGeneratorAPIUrl()}/xml_pages/${id}/`
}

export const getEnglishPageJsonAPIUrl = (id) => {
  return `${BaseGeneratorAPIUrl()}/xml_pages/${id}/eng`
}

export const getPublishAPIUrl = () => {
  return `${BaseGeneratorAPIUrl()}/publish_page/`
}

export const restorePageAPIUrl = id => {
  return `${BaseGeneratorAPIUrl()}/xml_pages/${id}/restore_publish/`
}

export const converToHindiPageAPIUrl = id => {
  return `${BaseGeneratorAPIUrl()}/xml_pages/${id}/convert_hindi/`
}

// Add Page Modal URLs
export const getValidNodesAPIUrl = () => {
  return `${BaseChakraAuthAPIUrl()}/user_permissions/get_all_folders/`
}

export const getUserSearchAPIUrl = searchKeyword => {
  return `${BaseChakraAuthAPIUrl()}/search_user?search=${searchKeyword}`
}

export const getAddPageAPIUrl = () => {
  return `${BaseGeneratorAPIUrl()}/xml_pages/`
}

export const getLogoutAPIUrl = () => {
  return `${BaseChakraAuthAPIUrl()}/logout/`
}

export const getWhoAmIAPIUrl = () => {
  return `${BaseChakraAuthAPIUrl()}/whoami/`
}

export const getOauthAPIUrl = code => {
  return `${BaseChakraAuthAPIUrl()}/oauth_redirect/?code=${encodeURIComponent(code)}`
}

export const getHomepageAPIUrl = () => {
  return `${BaseGeneratorAPIUrl()}/home/`
}

export const getPreviewPageUrl = pageId => {
  return `${BaseGeneratorAPIUrl()}/preview?xml_page_pk=${pageId}`
}

export const getTemplatesAPIUrl = () => {
  return `${BaseGeneratorAPIUrl()}/templates/`
}

export const getLinkForPageUrl = pageId => {
  return `${BaseGeneratorAPIUrl()}/xml_pages/${pageId}/page_info/`
}

export const getPageActivityAPI = id => {
  return `${BaseGeneratorAPIUrl()}/xml_pages/${id}/get_logs/`
}
export const getPageMaintainersAPI = id => {
  return `${BaseGeneratorAPIUrl()}/xml_pages/${id}/get_page_maintainers/`
}
export const getShortURLSAPI = id => {
  return `${BaseGeneratorAPIUrl()}/xml_pages/${id}/get_shorturls/`
}

export const basePageFileAPI = () => {
  return `${BaseGeneratorAPIUrl()}/image/`
}

export const getPageFileAPI = id => {
  return `${basePageFileAPI()}?xml_page_pk=${id}`
}
export const getDeletePageFileAPI = (file, pageId) => {
  return `${basePageFileAPI()}?xml_page_pk=${pageId}&image_name=${file.label}`
}

export const duplicatePageAPIUrl = id => {
  return `${BaseGeneratorAPIUrl()}/xml_pages/${id}/duplicate_page/`
}

// Permissions URLs
export const getAllJoshUsersAPI = () => {
  return `${BaseChakraAuthAPIUrl()}/user_permissions/get_josh_folders/`
}

export const getAllSpecialNodesAPI = () => {
  return `${BaseChakraAuthAPIUrl()}/user_permissions/get_special_nodes/`
}

export const getParentNodesAPI = id => {
  return `${BaseChakraAuthAPIUrl()}/user_permissions/get_nodes?parent_node_pk=${id}`
}

export const getRespectivePagesAPI = id => {
  return `${BaseChakraAuthAPIUrl()}/user_permissions/get_pages?parent_node_pk=${id}`
}

export const getRootNodesAPIUrl = () => {
  return `${BaseChakraAuthAPIUrl()}/user_permissions/get_folders/`
}

export const getAllNodesAPIUrl = () => {
  return `${BaseChakraAuthAPIUrl()}/user_permissions/get_all_folders/`
}

export const getPagesAPIUrl = nodeId => {
  return `${BaseChakraAuthAPIUrl()}/user_permissions/${nodeId}/get_pages/`
}

export const getJoshFoldersAPIUrl = () => {
  return `${BaseChakraAuthAPIUrl()}/user_permissions/get_josh_folders/`
}
export const getNodeDataUrl = pk => {
  return `${BaseGeneratorAPIUrl()}/node/${pk}/`
}
export const createPermissionAPIUrl = () => {
  return `${BaseChakraAuthAPIUrl()}/user_permissions/`
}

export const getPermissionAPIUrl = (role, pk) => {
  return `${BaseChakraAuthAPIUrl()}/user_permissions/?role=${role}&pk=${pk}`
}

export const deletePermissionAPIUrl = pk => {
  return `${BaseChakraAuthAPIUrl()}/user_permissions/${pk}`
}

// Menu URLs

export const getAllMenusAPIUrl = () => {
  return `${BaseGeneratorAPIUrl()}/menu/`
}

export const getMenuAPIUrl = id => {
  return `${BaseGeneratorAPIUrl()}/menu/${id}`
}

// Footer URLs

export const getAllFootersAPIUrl = () => {
  return `${BaseGeneratorAPIUrl()}/footer/`
}

export const getFooterAPIUrl = id => {
  return `${BaseGeneratorAPIUrl()}/footer/${id}/`
}

export const createFooterAPIUrl = () => {
  return `${BaseGeneratorAPIUrl()}/footer/`
}

export const updateFooterAPIUrl = id => {
  return `${BaseGeneratorAPIUrl()}/footer/${id}/`
}

export const deleteFooterAPIUrl = id => {
  return `${BaseGeneratorAPIUrl()}/footer/${id}/`
}

export const getFooterByFolderAPIUrl = folderId => {
  return `${BaseGeneratorAPIUrl()}/footer/by-folder/${folderId}/`
}

export const getFooterByPageAPIUrl = pageId => {
  return `${BaseGeneratorAPIUrl()}/footer/by-page/${pageId}/`
}

// Publish All

export const publishAllPagesUrl = () => {
  return `${BaseGeneratorAPIUrl()}/publish_all/`
}

export const getPublishStateUrl = id => {
  return `${BaseGeneratorAPIUrl()}/poll_state?folder_id=${id}`
}

export const updatePageHeadApi = id => {
  return `${BaseGeneratorAPIUrl()}/xml_pages/${id}/update_head`
}
export const createShortURLAPI = () => {
  return `${BaseConfmanAPIUrl()}/shorturls/`
}

export const deleteUpdateShortURLAPI = (id) => {
  return `${BaseConfmanAPIUrl()}/shorturls/${id}/`
}

export const createSubdomainURL = () => {
  return `${BaseConfmanAPIUrl()}/subdomains/`
}
export const getSubdomain = id => {
  return `${BaseConfmanAPIUrl()}/subdomains/${id}/`
}
export const CreatePutSubdomain = id => {
  // return `${BaseGeneratorAPIUrl()}/xml_pages/${id}/`
}


// Confman URLs

export const confmanSubdomainUrl = () => {
  return `${BaseConfmanApiUrl()}/subdomains`
}

export const confmanSubdomainUrlApprove = id => {
  return `${confmanSubdomainUrl()}/${id}/approve`
}

export const confmanSubdomainUrlReject = id => {
  return `${confmanSubdomainUrl()}/${id}/reject`
}

export const confmanShorturl = () => {
  return `${BaseConfmanApiUrl()}/shorturls`
}

export const confmanShorturlApprove = id => {
  return `${confmanShorturl()}/${id}/approve`
}

export const confmanShorturlReject = id => {
  return `${confmanShorturl()}/${id}/reject`
}

export const confmanSubdomainDelete = id => {
  return `${confmanSubdomainUrl()}/${id}/`
}

export const confmanPageValidSubdomains = pageId => {
  return `${confmanSubdomainUrl()}/${pageId}/get_page_subdomains`
}

export const folderValidHomePages = folderId => {
  return `${confmanSubdomainUrl()}/${folderId}/get_homepages`
}
// Backend
export const FILE_APIS = {
  fileItem: '/api/filemanager/files',
  renameFile: '/rename_file/',
  download: '/download/',
  cut: 'move_file/',
  copy: 'copy_file/',
  getRootFiles: '/api/filemanager/files/get_root_files/',
  zip: '/api/filemanager/files/zip/',
  update_content: '/update_content/',
}

export const FOLDER_APIS = {
  folderItem: '/api/filemanager/folder',
  getRootFolders: '/api/filemanager/folder/get_root_folders/',
  parents: 'parents/',
  renameFolder: 'rename_folder/',
  cut: 'move_folder/',
  copy: 'copy_folder/',
  create_node: '/api/filemanager/folder/create_node/',
  create_static: 'create_static/',
  download: '/download/',
}

export const USER_APIS = {
  whoAmI: 'cms_auth/whoami',
  login: 'cms_auth/oauth_redirect',
  logout: 'cms_auth/logout',
}
