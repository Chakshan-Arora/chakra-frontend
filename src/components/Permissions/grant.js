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
import SearchIcon from '../../../public/assets/icons/search.svg'
import GrantRoleIcon from '../../../public/assets/icons/grantRole.svg'
import SpecialNodeIcon from '../../../public/assets/icons/SpecialNode.svg'
import PageNodeIcon from '../../../public/assets/icons/pageNode.svg'
import clsx from 'clsx'
import CloseIcon from '@material-ui/icons/Close'
import {
  StyledButton,
  StyledButtonGroup
} from '../../../styles/button.module.css'
import { useDispatch, useSelector } from 'react-redux'
import { Autocomplete } from '@material-ui/lab'
import { getAllNodes } from '../../../redux/actions/Home'
import {
  getPages,
  getJoshFolders,
  createPermission
} from '../../../redux/actions/Permissions'
import { apiClient } from '../../utils/apiClient'
import { getUserSearchAPIUrl } from '../../../urls'
import { colors } from '../../../styles/colors.module.css'
import { useToast } from '../../hooks/toastProvider'

const ROLES = ['Node Maintainer', 'Page Maintainer', 'Josh User']

const GRANT_SUCCESS = 201

export default function GrantPermissionForm () {
  const classes = useStyles()
  const { generateToast } = useToast()

  const [nodes, setNodes] = React.useState({})
  const [joshFolders, setJoshFolders] = React.useState({})
  const [pages, setPages] = React.useState({})
  const [role, setRole] = React.useState('')
  const [selectedFolder, setSelectedFolder] = React.useState('')
  const [selectedPage, setSelectedPage] = React.useState('')
  const [selectedName, setSelectedName] = useState()
  const [searchName, setsearchName] = useState('')
  const [searchedOption, setSearchedOption] = useState([])
  const [disabled, setDisabled] = useState(false)
  const [grantStatus, setGrantStatus] = useState(GRANT_SUCCESS)
  const GRANT_SUCCESS = 201

  const dispatch = useDispatch()
  React.useEffect(() => {
    dispatch(
      getAllNodes(res => {
        if (res.status === 200) setNodes(res.data)
      })
    )
    dispatch(
      getJoshFolders(res => {
        if (res.status === 200) setJoshFolders(res.data)
      })
    )
  }, [])

  const handleChangeAccess = (event, newValue) => {
    var arr = newValue.map(person => person.id)
    setSelectedName([...new Set(arr)])
  }

  const handleReset = event => {
    setSelectedFolder('')
    setSelectedPage('')
    setRole('')
  }

  const isSubmitDisabled = () => {
    if (
      selectedName === undefined ||
      selectedName.length === 0 ||
      role === ''
    ) {
      return true
    } else {
      if (
        selectedFolder === null ||
        selectedFolder === undefined ||
        selectedFolder === ''
      ) {
        return true
      } else {
        if (role === 'Page Maintainer') {
          if (
            selectedPage === undefined ||
            selectedPage === null ||
            selectedPage === ''
          )
            return true
        }
      }
    }
    return false
  }

  React.useEffect(() => {
    setSelectedPage('')
  }, [selectedFolder])

  const handleChangeFolder = (event, value) => {
    if (value) {
      if (role === 'Page Maintainer') {
        dispatch(
          getPages(value.id, res => {
            if (res.status === 200) setPages(res.data)
          })
        )
      }
      setSelectedFolder(value.id)
    } else {
      setSelectedFolder('')
    }
  }

  const handleSearch = e => {
    setsearchName(e.target.value)
    handleSearchRequest()
  }

  const handleChangePage = (event, value) => {
    if (value) {
      setSelectedPage(value.id)
    } else {
      setSelectedPage('')
    }
  }

  const handleRoleChange = e => {
    setRole(e.target.value)
    setSelectedFolder('')
  }

  const handleSearchRequest = () => {
    apiClient
      .get(getUserSearchAPIUrl(searchName))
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

  const handleSubmit = () => {
    setDisabled(true)
    if (selectedName === undefined || selectedName.length === 0 || role === '')
      return
    let data = {}
    if (role === 'Node Maintainer') data.role = 'nod'
    else if (role === 'Page Maintainer') data.role = 'pag'
    else if (role === 'Josh User') data.role = 'jos'
    if (role === 'Page Maintainer') {
      data.pk = [selectedPage]
    } else data.pk = [selectedFolder]
    data.users_pk = selectedName
    dispatch(
      createPermission(data, res => {
        setGrantStatus(res.status)
        showToast(res.status)
        setDisabled(false)
      })
    )
  }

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
              defaultValue='Node Maintainer'
              value={role}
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
      <Box className={clsx(classes.fieldBox, classes.searchField)}>
        <span className={classes.fieldIcon}>
          <PageNodeIcon />
        </span>
        <FormControl className={clsx(classes.formControl)}>
          <Autocomplete
            options={role === 'Josh User' ? joshFolders : nodes}
            getOptionLabel={option => option.path}
            key={role === '' ? true : false}
            renderInput={params => (
              <TextField
                margin='dense'
                size='medium'
                {...params}
                label='Folder'
                variant='outlined'
              />
            )}
            onChange={handleChangeFolder}
          />
        </FormControl>
      </Box>
      {role === 'Page Maintainer' && pages.length > 0 && (
        <Box className={clsx(classes.fieldBox, classes.searchField)}>
          <span className={classes.fieldIcon}>
            <PageNodeIcon />
          </span>
          <FormControl className={clsx(classes.formControl)}>
            <Autocomplete
              options={pages}
              getOptionLabel={option => option.title}
              renderInput={params => (
                <TextField
                  margin='dense'
                  size='medium'
                  {...params}
                  label='Page'
                  variant='outlined'
                />
              )}
              onChange={handleChangePage}
            />
          </FormControl>
        </Box>
      )}
      <StyledButtonGroup>
        <StyledButton variant='outlined' onClick={handleReset}>
          Reset
        </StyledButton>
        <StyledButton
          variant='contained'
          disabled={isSubmitDisabled() || disabled}
          onClick={handleSubmit}
        >
          Give Access
        </StyledButton>
      </StyledButtonGroup>
    </Box>
  )
}
