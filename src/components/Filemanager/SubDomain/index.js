import React, { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import TextField from '@material-ui/core/TextField'
import { Autocomplete } from '@material-ui/lab'

import InputLabel from '@material-ui/core/InputLabel'
import FormControl from '@material-ui/core/FormControl'
import CloseIcon from '@material-ui/icons/Close'
import Box from '@material-ui/core/Box'
import useStyles from './index.css'
import IconButton from '@material-ui/core/IconButton'
import Dialog from '@material-ui/core/Dialog'
import { StyledButton } from '../../../../styles/button.module.css'
import { useDispatch } from 'react-redux'
import { apiClient } from '../../../utils/apiClient'
import { useToast } from '../../../hooks/toastProvider'
import { StyledTypographyIndigo } from '../../../../styles/typography.module.css'
import { folderValidHomePages } from '../../../../urls'
import { requestSubdomain } from '../../../../redux/actions/Manage'

const CREATE_SUCCESS = 201

export default function SubDomainRequestModal() {
  const styles = useStyles()
  const { generateToast } = useToast()

  const [shortName, setshortName] = useState('')
  const folder = useSelector((state) => state.folders.Folders)
  const [curFolder, setcurFolder] = useState('')
  const [homepage, setHomePage] = useState(null)
  const [validHomePages, setValidHomePages] = useState([])
  const [saving, setSaving] = useState(false)
  const [open, setOpen] = useState(false)

  const dispatch = useDispatch()

  const handleChangeshortName = event => {
    setshortName(event.target.value)
  }
  const handleChangeParentNode = (event, value) => {
    if (value && value.id) {
      setcurFolder(value.id)
    } else {
      setcurFolder('')
    }
  }
  const handleChangeHomePage = (event, value) => {
    if (value && value.id) {
      setHomePage(value.id)
    } else {
      setHomePage(null)
    }
  }

  useEffect(() => {
    apiClient
      .get(folderValidHomePages(curFolder))
      .then((res) => {
        setValidHomePages(res.data.pages)
      })
      .catch(() => {})
  }, [curFolder])

  useEffect(() => {
    if (saving !== true) return
    const data = {
      shortname: shortName,
      folder: curFolder,
      homepage: homepage,
    }
    dispatch(
      requestSubdomain(data, (res) => {
        setOpen(false)
        setSaving(false)
        showToast(res)
        setshortName('')
      })
    )
  }, [saving])

  const handleClose = () => {
    setOpen(false)
    setshortName('')
  }

  const showToast = res => {
    if (res.status === CREATE_SUCCESS) {
      generateToast('success', 'Subdomain Request Initiated')
    }
  }

  const handleSubmit = () => {
    setSaving(true)
  }
  const handleClickOpen = () => {
    setOpen(true)
  }

  return (
    <Box>
      <StyledButton
        id='basic-button'
        onClick={handleClickOpen}
        variant='outlined'
      >
        <StyledTypographyIndigo>Request/Edit SubDomain</StyledTypographyIndigo>
      </StyledButton>
      <Dialog open={open} onClose={handleClose} fullScreen>
        <Box className={styles.addpageContainer}>
          <Box className={styles.addpageForm} display='flex'>
            <Box display='flex' className={styles.headingClosebutton}>
              <Box>
                <p className={styles.headingText}> Request for Sub-Domain:</p>
              </Box>
              <Box>
                <IconButton aria-label='delete' onClick={handleClose}>
                  <CloseIcon />
                </IconButton>
              </Box>
            </Box>
            <Box display='flex' className={styles.formFields}>
              <FormControl
                className={styles.textfieldControl}
                size='medium'
                variant='outlined'
                required
              >
                {folder && folder.length > 0 && (
                  <Autocomplete
                    className={styles.textfieldInput}
                    options={folder}
                    getOptionLabel={(option) => option.folder_name}
                    renderInput={(params) => (
                      <TextField
                        className={styles.textfieldInput}
                        margin='dense'
                        size='medium'
                        {...params}
                        label='Folder'
                        variant='outlined'
                      />
                    )}
                    onChange={handleChangeParentNode}
                  />
                )}
              </FormControl>
              <FormControl
                className={styles.textfieldControl}
                size='medium'
                variant='outlined'
                required
              >
                {validHomePages && validHomePages.length > 0 && (
                  <Autocomplete
                    className={styles.textfieldInput}
                    options={validHomePages}
                    getOptionLabel={(option) => option.title}
                    renderInput={(params) => (
                      <TextField
                        className={styles.textfieldInput}
                        margin='dense'
                        size='medium'
                        {...params}
                        label='Choose Homepage (Default to index.html in chosen folder)'
                        variant='outlined'
                      />
                    )}
                    onChange={handleChangeHomePage}
                  />
                )}
              </FormControl>
              <FormControl
                className={styles.textfieldControl}
                style={{ marginTop: 10 }}
                variant='outlined'
                required
              >
                <InputLabel
                  shrink
                  htmlFor='textfield-input'
                  className={styles.textfieldLabel}
                >
                  Shortname for your subdomain
                </InputLabel>
                <TextField
                  className={styles.textfieldInput}
                  margin='dense'
                  size='small'
                  value={shortName}
                  variant='outlined'
                  onChange={handleChangeshortName}
                />
              </FormControl>
            </Box>
            <StyledButton
              onClick={handleSubmit}
              variant='contained'
              style={{ width: '12.5rem' }}
              disabled={shortName === '' || curFolder === '' || saving === true}
            >
              Submit
            </StyledButton>
          </Box>
        </Box>
      </Dialog>
    </Box>
  )
}
