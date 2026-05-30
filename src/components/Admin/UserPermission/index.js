import {
  AppBar,
  Box,
  Chip,
  FormControl,
  Input,
  InputLabel,
  MenuItem,
  Select,
  Tab,
  Tabs,
  TextField,
  Snackbar
} from '@material-ui/core'
import React, { useEffect, useState } from 'react'
import useStyles from './index.module.css'
import SearchIcon from '../../../../public/assets/icons/search.svg'
import GrantRoleIcon from '../../../../public/assets/icons/grantRole.svg'
import SpecialNodeIcon from '../../../../public/assets/icons/SpecialNode.svg'
import PageNodeIcon from '../../../../public/assets/icons/pageNode.svg'
import clsx from 'clsx'
import CloseIcon from '@material-ui/icons/Close'
import {
  StyledButton,
  StyledButtonGroup
} from '../../../../styles/button.module.css'
import { useDispatch, useSelector } from 'react-redux'
import { Autocomplete } from '@material-ui/lab'
import {
  addUserPermission,
  getAllJoshUsers,
  getAllSpecialNodes,
  getParentNodes,
  getRespectivePages
} from '../../../../redux/actions/Home/Permissions'
import { resetNodes } from '../../../../redux/actions/Home/Permissions'
import { apiClient } from '../../../utils/apiClient'
import { getUserSearchAPIUrl } from '../../../../urls'
import { getNodePermission } from '../../../../redux/actions/Home/Permissions'
import ViewPermission from './viewPermission'
import { useToast } from '../../../hooks/toastProvider'

const ROLES = ['Node Maintainer', 'Page Maintainer', 'Josh User']

const GRANT_SUCCESS = 201

function UserPermissionManagement ({ activeSpecialNode }) {
  const classes = useStyles()
  const { generateToast } = useToast()

  const [searchName, setsearchName] = useState('')
  const [selectedName, setSelectedName] = useState()
  const [searchedOption, setSearchedOption] = useState([])

  const [grantRole, setGrantRole] = useState('')
  const [availableSpecialNode, setAvailableSpecialNode] = useState([])
  const [specialNode, setSpecialNode] = useState({})

  // Node maintainer
  const [selectedNodes, setSelectedNodes] = useState([])
  const [availableParentNode, setAvailableParentNode] = useState([])

  // Page maintainer
  const [selectedParentNode, setSelectedParentNode] = useState({})
  const [availablePages, setAvailablePages] = useState([])
  const [selectedPages, setSelectedPages] = useState([])

  // Josh user
  const [allJoshFolders, setAllJoshFolders] = useState([])
  const [selectedFolder, setSelectedFolder] = useState({})

  // Grant Request states
  const [grantStatus, setGrantStatus] = useState(GRANT_SUCCESS)
  const [grantLoading, setGrantLoading] = useState(false)

  // Manage Permission
  const [selectedPage, setSelectedPage] = useState({})
  const [tabIndex, setTabIndex] = useState(0)

  const handleChangeAccess = (event, newValue) => {
    var arr = newValue.map(person => person.id)
    setSelectedName([...new Set(arr)])
  }

  const dispatch = useDispatch()
  const nodeData = useSelector(state => state.home)

  const handleSearchRequest = () => {
    apiClient
      .get(getUserSearchAPIUrl(searchName), {
        withCredentials: true
      })
      .then(function (response) {
        const arr = response.data.map(person => {
          return {
            id: person.id,
            name: `${person.full_name}, ${person.email}`
          }
        })
        setSearchedOption(arr)
      })
      .catch(() => {})
  }

  const handleSearch = e => {
    setsearchName(e.target.value)
    handleSearchRequest()
  }

  const handleRoleChange = e => {
    setSelectedNodes([])
    setSpecialNode('')
    setSelectedPages([])
    setGrantRole(e.target.value)
  }

  const handleSpecialNodeChange = e => {
    setSelectedNodes([])
    setSelectedPages([])
    setSelectedParentNode({})
    setSelectedPage({})
    setSpecialNode(e.target.value)
  }

  const handleParentNodeChange = e => {
    if (specialNode !== '') {
      setSelectedNodes(e.target.value)
    }
  }

  const handleSelectedPagesChange = e => {
    if (e.target.value !== '') {
      setSelectedPages(e.target.value)
    }
  }

  const handleSingleParentNodeChange = e => {
    setSelectedParentNode(e.target.value)
    setSelectedPages([])
    setSelectedPage({})
  }

  const handleDeleteChip = (e, val) => {
    let updatedParentNode = selectedNodes.filter(page => {
      return page !== val
    })
    setSelectedNodes(updatedParentNode)
  }

  const handleDeletePageChip = (e, val) => {
    let updatedSelectedPages = selectedPages.filter(page => {
      return page !== val
    })
    setSelectedPages(updatedSelectedPages)
  }

  const handleJoshFolderSelect = e => {
    setSelectedFolder(e.target.value)
  }

  useEffect(() => {
    // handleSearchRequest()
    dispatch(getAllJoshUsers())
    dispatch(getAllSpecialNodes())
  }, [])

  useEffect(() => {
    if (nodeData) {
      setAvailableSpecialNode(nodeData.allSpecialNodes)
      setAllJoshFolders(nodeData.joshUsers)
      if (nodeData.parentNodes) {
        let parentNode = nodeData.parentNodes
        if (
          grantRole === 'Page Maintainer' ||
          activeSpecialNode === 'Manage Permission'
        )
          parentNode = [...parentNode, specialNode]
        setAvailableParentNode(parentNode)
      }
      if (nodeData.pages) {
        setAvailablePages(nodeData.pages)
      }
    }
  }, [nodeData])

  useEffect(() => {
    if (specialNode.id) {
      dispatch(getParentNodes(specialNode.id))
    }
  }, [specialNode])

  useEffect(() => {
    if (selectedParentNode.id) {
      dispatch(getRespectivePages(selectedParentNode.id))
    }
  }, [selectedParentNode])

  const handleReset = () => {
    setAvailableParentNode([])
    setSelectedNodes([])
    setSelectedParentNode({})
    setAvailablePages([])
    setSelectedPages([])
    setSelectedFolder({})
    setGrantRole('')
    setSelectedPage({})
    setSpecialNode({})
    dispatch(resetNodes())
  }

  useEffect(() => {
    handleReset()
    setSelectedName()
  }, [activeSpecialNode])

  const isSubmitDisable = () => {
    if (
      selectedName === undefined ||
      selectedName.length === 0 ||
      grantRole === ''
    ) {
      return true
    } else {
      if (grantRole === 'Josh User') {
        if (selectedFolder === {} || selectedFolder.id === undefined)
          return true
      } else {
        if (specialNode === {} || specialNode === '') {
          return true
        } else {
          if (grantRole === 'Page Maintainer') {
            if (selectedPages === undefined || selectedPages.length === 0)
              return true
          }
        }
        return false
      }
      return false
    }
  }

  const isViewDisable = () => {
    if (
      tabIndex === 0 &&
      (specialNode === {} ||
        specialNode === '' ||
        specialNode.id === undefined ||
        selectedParentNode === {} ||
        selectedParentNode.id === undefined)
    ) {
      return true
    } else if (
      tabIndex === 1 &&
      (selectedFolder === {} || selectedFolder.id === undefined)
    ) {
      return true
    } else {
      return false
    }
  }

  const handleSubmit = () => {
    let data
    setGrantLoading(true)
    if (
      selectedName === undefined ||
      selectedName.length === 0 ||
      grantRole === ''
    )
      return
    if (grantRole === 'Node Maintainer') {
      data = {
        role: 'nod',
        users_pk: selectedName,
        pk:
          selectedNodes.length > 0
            ? selectedNodes.map(node => {
                return node.id
              })
            : [specialNode.id]
      }
    } else if (grantRole === 'Page Maintainer') {
      if (selectedPages.length === 0) return
      data = {
        role: 'pag',
        users_pk: selectedName,
        pk:
          selectedPages &&
          selectedPages.map(page => {
            return page.id
          })
      }
    } else if (grantRole === 'Josh User') {
      if (selectedFolder.id === undefined) return
      data = {
        role: 'jos',
        users_pk: selectedName,
        pk: [selectedFolder.id]
      }
    }
    dispatch(
      addUserPermission(data, status => {
        setGrantStatus(status)
        setGrantLoading(false)
        showToast(status)
        handleReset()
      })
    )
  }

  const showToast = status => {
    switch (status) {
      case GRANT_SUCCESS:
        generateToast('success', 'Permission Granted Successfully')
        break
      default:
        generateToast('error', 'Permission Grant Failed')
        break
    }
  }

  const handleViewAccess = () => {
    if (tabIndex === 0) {
      if (specialNode === {}) return
      if (selectedPage.id) {
        let data = {
          role: 'pag',
          pk: selectedPage.id
        }
        dispatch(getNodePermission(data))
      } else if (selectedParentNode.id) {
        let data = {
          role: 'nod',
          pk: selectedParentNode.id
        }
        dispatch(getNodePermission(data))
      }
    } else {
      let data = {
        role: 'jos',
        pk: selectedFolder.id
      }
      dispatch(getNodePermission(data))
    }
  }

  const renderSpecialNodeSelect = type => {
    return (
      <Box className={clsx(classes.fieldBox, classes.select, classes.dropDown)}>
        <span className={classes.fieldIcon}>
          <SpecialNodeIcon />
        </span>
        <Box>
          <FormControl variant='outlined' className={classes.formControl}>
            <InputLabel id='demo-simple-select-outlined-label'>
              {type === 'manage'
                ? 'Select a special node to check permission within:'
                : 'Select a special node to give permission within:'}
            </InputLabel>
            <Select
              labelId='demo-simple-select-outlined-label'
              defaultValue=''
              id='demo-simple-select-outlined'
              renderValue={() => specialNode.folder_name}
              value={specialNode.folder_name}
              onChange={handleSpecialNodeChange}
            >
              {availableSpecialNode &&
                availableSpecialNode.map((node, index) => {
                  return (
                    <MenuItem key={node.id} value={node}>
                      {node.folder_name}
                    </MenuItem>
                  )
                })}
            </Select>
          </FormControl>
        </Box>
      </Box>
    )
  }

  const renderSelectSingleParentNode = type => {
    return (
      <Box
        className={clsx(
          classes.fieldBox,
          classes.multipleSelect,
          classes.dropDown
        )}
      >
        <span className={classes.fieldIcon}>
          <PageNodeIcon />
        </span>
        <Box>
          <FormControl variant='outlined' className={classes.formControl}>
            <InputLabel id='demo-simple-select-outlined-label'>
              {type === 'manage'
                ? 'Select parent nodes to check permission within:'
                : 'Select parent nodes to give permission within:'}
            </InputLabel>
            <Select
              labelId='demo-mutiple-chip-label'
              id='demo-mutiple-chip'
              renderValue={() => selectedParentNode.folder_name}
              defaultValue=''
              value={selectedParentNode.folder_name}
              onChange={handleSingleParentNodeChange}
            >
              {availableParentNode !== [] ? (
                availableParentNode.map(node => (
                  <MenuItem key={node.id} value={node}>
                    {node.folder_name}
                  </MenuItem>
                ))
              ) : (
                <MenuItem key='' value=''></MenuItem>
              )}
            </Select>
          </FormControl>
        </Box>
      </Box>
    )
  }

  const renderGrantPermission = () => {
    return (
      <Box className={classes.permissionContainer}>
        <Box className={clsx(classes.fieldBox, classes.searchField)}>
          <span className={classes.fieldIcon}>
            <SearchIcon />
          </span>
          <FormControl className={clsx(classes.formControl)}>
            <Autocomplete
              multiple
              size='small'
              options={searchedOption}
              getOptionLabel={option => option.name}
              getOptionSelected={(option, value) => option.id === value.id}
              value={selectedName}
              onChange={handleChangeAccess}
              filterSelectedOptions
              renderInput={params => (
                <TextField
                  {...params}
                  variant='outlined'
                  value={searchName}
                  label='Grant Access To:'
                  placeholder={
                    selectedName && selectedName.length == 0
                      ? 'Find a user across Chakra'
                      : null
                  }
                />
              )}
              onInputChange={handleSearch}
              renderTags={(value, getTagProps) =>
                value.map((option, index) => {
                  return (
                    <Chip
                      key={index}
                      label={option.name}
                      className={classes.chip}
                    />
                  )
                })
              }
            />
          </FormControl>
        </Box>

        <Box className={clsx(classes.fieldBox, classes.dropDown)}>
          <span className={classes.fieldIcon}>
            <GrantRoleIcon />
          </span>
          <Box>
            <FormControl variant='outlined' className={classes.formControl}>
              <InputLabel id='demo-simple-select-outlined-label'>
                Grant Role
              </InputLabel>
              <Select
                labelId='demo-simple-select-outlined-label'
                id='demo-simple-select-outlined'
                defaultValue=''
                value={grantRole}
                onChange={handleRoleChange}
                label='Grant Role'
              >
                {ROLES.map((role, index) => {
                  return (
                    <MenuItem key={index} value={role}>
                      {role}
                    </MenuItem>
                  )
                })}
              </Select>
            </FormControl>
          </Box>
        </Box>

        {grantRole === 'Node Maintainer' && (
          <>
            {renderSpecialNodeSelect()}
            <Box
              className={clsx(
                classes.fieldBox,
                classes.multipleSelect,
                classes.dropDown
              )}
            >
              <span
                className={classes.fieldIcon}
                style={{ marginRight: '20px' }}
              >
                <PageNodeIcon />
              </span>
              <Box>
                <FormControl className={classes.formControl}>
                  <InputLabel id='demo-mutiple-chip-label'>
                    Select mutiple nodes to give permission within:
                  </InputLabel>
                  <Select
                    labelId='demo-mutiple-chip-label'
                    id='demo-mutiple-chip'
                    multiple
                    value={selectedNodes}
                    onChange={handleParentNodeChange}
                    input={<Input id='select-multiple-chip' />}
                    renderValue={selected => (
                      <div className={classes.chips}>
                        {selected &&
                          selected.map(value => (
                            <Chip
                              key={value.id}
                              label={value.folder_name}
                              className={classes.chip}
                              clickable
                              onDelete={e => handleDeleteChip(e, value)}
                              deleteIcon={
                                <CloseIcon
                                  onMouseDown={event => event.stopPropagation()}
                                />
                              }
                            />
                          ))}
                      </div>
                    )}
                  >
                    {availableParentNode !== [] ? (
                      availableParentNode.map(node => (
                        <MenuItem key={node.id} value={node}>
                          {node.folder_name}
                        </MenuItem>
                      ))
                    ) : (
                      <MenuItem key='' value=''></MenuItem>
                    )}
                  </Select>
                </FormControl>
              </Box>
            </Box>
          </>
        )}

        {grantRole === 'Page Maintainer' && (
          <>
            {renderSpecialNodeSelect()}
            {renderSelectSingleParentNode()}
            <Box
              className={clsx(
                classes.fieldBox,
                classes.multipleSelect,
                classes.dropDown
              )}
            >
              <span className={classes.fieldIcon}>
                <PageNodeIcon />
              </span>
              <Box>
                <FormControl variant='outlined' className={classes.formControl}>
                  <InputLabel id='demo-simple-select-outlined-label '>
                    Select mutiple pages to give permission:
                  </InputLabel>
                  <Select
                    labelId='demo-simple-select-outlined-label'
                    id='demo-simple-select-outlined'
                    multiple
                    value={selectedPages}
                    onChange={handleSelectedPagesChange}
                    input={<Input id='select-multiple-chip' />}
                    renderValue={selected => (
                      <div className={classes.chips}>
                        {selected &&
                          selected.map(value => (
                            <Chip
                              key={value.id}
                              label={value.title}
                              className={classes.chip}
                              clickable
                              onDelete={e => handleDeletePageChip(e, value)}
                              deleteIcon={
                                <CloseIcon
                                  onMouseDown={event => event.stopPropagation()}
                                />
                              }
                            />
                          ))}
                      </div>
                    )}
                  >
                    {availablePages !== [] ? (
                      availablePages.map(page => (
                        <MenuItem key={page.id} value={page}>
                          {page.title}
                        </MenuItem>
                      ))
                    ) : (
                      <MenuItem key='' value=''></MenuItem>
                    )}
                  </Select>
                </FormControl>
              </Box>
            </Box>
          </>
        )}

        {grantRole === 'Josh User' && (
          <Box
            className={clsx(classes.fieldBox, classes.select, classes.dropDown)}
          >
            <span className={classes.fieldIcon}>
              <SpecialNodeIcon />
            </span>
            <Box>
              <FormControl variant='outlined' className={classes.formControl}>
                <InputLabel id='demo-simple-select-outlined-label'>
                  Select a folder to give permission within:
                </InputLabel>
                <Select
                  labelId='demo-simple-select-outlined-label'
                  id='demo-simple-select-outlined'
                  value={selectedFolder.folder_name}
                  renderValue={() => selectedFolder.folder_name}
                  defaultValue=''
                  onChange={handleJoshFolderSelect}
                >
                  {allJoshFolders.map(user => {
                    return (
                      <MenuItem key={user.id} value={user}>
                        {user.folder_name}
                      </MenuItem>
                    )
                  })}
                </Select>
              </FormControl>
            </Box>
          </Box>
        )}
        <StyledButtonGroup>
          <StyledButton variant='outlined' onClick={handleReset}>
            Reset
          </StyledButton>
          <StyledButton
            variant='contained'
            disabled={isSubmitDisable() || grantLoading}
            onClick={handleSubmit}
          >
            Give Access
          </StyledButton>
        </StyledButtonGroup>
      </Box>
    )
  }

  const TabPanel = props => {
    const { children, value, index, ...other } = props

    return (
      <div
        role='tabpanel'
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
        {...other}
      >
        {value === index && <Box>{children}</Box>}
      </div>
    )
  }

  const a11yProps = index => {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`
    }
  }

  const renderManagePermission = () => {
    return (
      <Box className={classes.permissionContainer}>
        <AppBar elevation={0} position='static' className={classes.appbar}>
          <Tabs
            value={tabIndex}
            onChange={(event, newValue) => {
              setTabIndex(newValue)
            }}
            aria-label='simple tabs example'
            className={classes.tabs}
          >
            <Tab label='Node Maintainer' {...a11yProps(0)} />
            <Tab label='Josh User' {...a11yProps(1)} />
          </Tabs>
        </AppBar>
        <TabPanel value={tabIndex} index={0}>
          {renderSpecialNodeSelect('manage')}
          {renderSelectSingleParentNode('manage')}
          <Box
            className={clsx(
              classes.fieldBox,
              classes.multipleSelect,
              classes.dropDown
            )}
          >
            <span className={classes.fieldIcon}>
              <GrantRoleIcon />
            </span>
            <Box>
              <FormControl variant='outlined' className={classes.formControl}>
                <InputLabel id='demo-simple-select-outlined-label'>
                  Select pages to manage permission within:
                </InputLabel>
                <Select
                  labelId='demo-simple-select-outlined-label'
                  renderValue={() => selectedPage.title}
                  id='demo-simple-MenuItemselect-outlined'
                  value={selectedPage.title}
                  onChange={e => setSelectedPage(e.target.value)}
                >
                  {availablePages !== [] ? (
                    availablePages.map(page => (
                      <MenuItem key={page.id} value={page}>
                        {page.title}
                      </MenuItem>
                    ))
                  ) : (
                    <MenuItem key='' value=''></MenuItem>
                  )}
                </Select>
              </FormControl>
            </Box>
          </Box>
        </TabPanel>
        <TabPanel value={tabIndex} index={1}>
          <Box
            className={clsx(classes.fieldBox, classes.select, classes.dropDown)}
          >
            <span className={classes.fieldIcon}>
              <SpecialNodeIcon />
            </span>
            <Box>
              <FormControl variant='outlined' className={classes.formControl}>
                <InputLabel id='demo-simple-select-outlined-label'>
                  Select a sub-domain folder to view permission within:
                </InputLabel>
                <Select
                  labelId='demo-simple-select-outlined-label'
                  id='demo-simple-select-outlined'
                  renderValue={() => selectedFolder.folder_name}
                  value={selectedFolder.folder_name}
                  onChange={handleJoshFolderSelect}
                >
                  {allJoshFolders.map(user => {
                    return (
                      <MenuItem key={user.id} value={user}>
                        {user.folder_name}
                      </MenuItem>
                    )
                  })}
                </Select>
              </FormControl>
            </Box>
          </Box>
        </TabPanel>

        <StyledButtonGroup>
          <StyledButton variant='outlined' onClick={handleReset}>
            Reset
          </StyledButton>
          <StyledButton
            variant='contained'
            disabled={isViewDisable()}
            onClick={handleViewAccess}
          >
            View Access
          </StyledButton>
        </StyledButtonGroup>
        <ViewPermission
          specialNode={specialNode}
          parentNode={selectedParentNode}
          page={selectedPage}
          folder={selectedFolder}
          tabIndex={tabIndex}
        />
      </Box>
    )
  }

  return activeSpecialNode === 'Grant Permission'
    ? renderGrantPermission()
    : renderManagePermission()
}

export default UserPermissionManagement
