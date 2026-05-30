import React, { useState, useEffect } from 'react'
import TextField from '@material-ui/core/TextField'
import InputLabel from '@material-ui/core/InputLabel'
import MenuItem from '@material-ui/core/MenuItem'
import FormControl from '@material-ui/core/FormControl'
import Select from '@material-ui/core/Select'
import CloseIcon from '@material-ui/icons/Close'
import Box from '@material-ui/core/Box'
import Chip from '@material-ui/core/Chip'
import useStyles from './index.css'
import IconButton from '@material-ui/core/IconButton'
import Dialog from '@material-ui/core/Dialog'
import Autocomplete from '@material-ui/lab/Autocomplete'
import { getUserSearchAPIUrl } from '../../../../urls'
import { StyledButton } from '../../../../styles/button.module.css'
import { useDispatch } from 'react-redux'
import { createPage, getTemplates } from '../../../../redux/actions/Home'
import { apiClient } from '../../../utils/apiClient'
import { useToast } from '../../../hooks/toastProvider'
import NodeSearch from '../../common/NodeSearch'

export default function AddPageModal(props) {
  const styles = useStyles()
  const { generateToast } = useToast()

  const [personName, setPersonName] = useState()
  const [parentNode, setParentNode] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [template, setTemplate] = useState('')
  const [open, setOpen] = useState(false)
  const [searchName, setsearchName] = useState('')
  const [options, setOptions] = useState([])
  const CREATE_SUCCESS = 201

  const [createLoading, setCreateLoading] = useState(false)
  const [createState, setCreateState] = useState(CREATE_SUCCESS)
  const [createMsg, setCreateMsg] = useState('')

  const dispatch = useDispatch()
  const handleSearchRequest = () => {
    apiClient
      .get(getUserSearchAPIUrl(searchName), {
        withCredentials: true,
      })
      .then(function (response) {
        const arr = response.data.map(person => {
          return {
            id: person.id,
            name: `${person.full_name}, ${person.email}`,
          }
        })
        setOptions(arr)
      })
      .catch(() => {})
  }
  const handleSearch = event => {
    setsearchName(event.target.value)
    handleSearchRequest()
  }
  useEffect(() => {
    handleSearchRequest()
  }, [open, createState])

  const [templates, setTemplates] = React.useState([])

  const handleChangeTitle = event => {
    setTitle(event.target.value)
  }
  const handleChangeDesc = event => {
    setDescription(event.target.value)
  }
  const handleChangeTemplate = event => {
    setTemplate(event.target.value)
  }
  const handleChangeAccess = (event, newValue) => {
    const arr = newValue.map(person => person.id)
    setPersonName([...new Set(arr)])
  }

  const handleClose = () => {
    setOpen(false)
    setTitle('')
    setDescription('')
    setTemplate('')
    setPersonName([])
  }

  const showToast = res => {
    if (res.status === CREATE_SUCCESS) {
      generateToast('success', 'Created ' + props.text + ' successfully')
    }
  }

  const handleSubmit = () => {
    const data = {
      title: title,
      description: description,
      parent_node_pk: parentNode,
      page_maintainers: personName,
      template_id: template,
    }
    dispatch(
      createPage(data, res => {
        setOpen(false)
        setCreateState(res.status)
        setCreateMsg(res.data)
        setCreateLoading(false)
        showToast(res)
        setTitle('')
        setDescription('')
        setTemplate('')
        setPersonName([])
      })
    )
  }
  const handleClickOpen = () => {
    setOpen(true)
    dispatch(
      getTemplates(res => {
        if (res.status === 200) {
          setTemplates(res.data)
        }
      })
    )
  }

  return (
    <Box>
      <MenuItem onClick={handleClickOpen} className={styles.menuItem}>
        Add New Page
      </MenuItem>

      <Dialog open={open} onClose={handleClose} fullScreen>
        <Box className={styles.addpageContainer}>
          <Box className={styles.addpageForm} display='flex'>
            <Box display='flex' className={styles.headingClosebutton}>
              <Box>
                <p className={styles.headingText}> Add new page:</p>
              </Box>
              <Box>
                <IconButton aria-label='delete' onClick={handleClose}>
                  <CloseIcon />
                </IconButton>
              </Box>
            </Box>
            <Box display='flex' className={styles.formFields}>
              <NodeSearch setSelectedNode={setParentNode} selectedNode={props.selectedNode} />
              <FormControl
                className={styles.textfieldControl}
                variant='outlined'
                required
              >
                <InputLabel
                  shrink
                  htmlFor='textfield-input'
                  className={styles.textfieldLabel}
                >
                  Page Title (File name)
                </InputLabel>
                <TextField
                  className={styles.textfieldInput}
                  margin='dense'
                  size='small'
                  value={title}
                  variant='outlined'
                  onChange={handleChangeTitle}
                />
              </FormControl>

              <FormControl
                className={styles.textfieldControl}
                variant='outlined'
                required
                displayEmpty
              >
                <InputLabel
                  shrink
                  htmlFor='textfield-input'
                  className={styles.textfieldLabel}
                >
                  Page description here:
                </InputLabel>
                <TextField
                  className={styles.textfieldInput}
                  margin='dense'
                  value={description}
                  variant='outlined'
                  onChange={handleChangeDesc}
                />
              </FormControl>
              <Box
                display='flex'
                justifyContent='space-between'
                className={styles.templateAccess}
              >
                <FormControl
                  className={styles.initialtemplate}
                  size='small'
                  variant='outlined'
                  displayEmpty
                >
                  <InputLabel
                    id='initialtemplate'
                    className={styles.selectfieldLabel}
                  >
                    Initial Template
                  </InputLabel>
                  <Select
                    labelId='initialtemplate'
                    className={styles.selectfield}
                    value={template}
                    label='Initial Template '
                    size='small'
                    onChange={handleChangeTemplate}
                  >
                    <MenuItem value={-1}>
                      <em>None</em>
                    </MenuItem>
                    {templates.map(node => (
                      <MenuItem key={node.name} value={node.id}>
                        {node.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl
                  className={styles.accessfield}
                  size='small'
                  variant='outlined'
                >
                  <Autocomplete
                    multiple
                    size='small'
                    options={options}
                    getOptionLabel={option => option.name}
                    value={personName}
                    onChange={handleChangeAccess}
                    filterSelectedOptions
                    renderInput={params => (
                      <TextField
                        {...params}
                        variant='outlined'
                        value={searchName}
                        label='Grant Access To:'
                        placeholder='Search user'
                        InputLabelProps={{
                          shrik: true,
                          className: styles.selectfieldLabel,
                        }}
                      />
                    )}
                    onInputChange={handleSearch}
                    renderTags={(value, getTagProps) =>
                      value.map((option, index) => (
                        <Chip
                          key={index}
                          label={option.name}
                          className={styles.selectedValues}
                        />
                      ))
                    }
                  />
                </FormControl>
              </Box>
            </Box>
            <StyledButton
              onClick={handleSubmit}
              variant='contained'
              style={{ width: '12.5rem' }}
              disabled={
                title === '' ||
                description === '' ||
                parentNode === '' ||
                createLoading === true
              }
            >
              Create New Page
            </StyledButton>
          </Box>
        </Box>
      </Dialog>
    </Box>
  )
}
