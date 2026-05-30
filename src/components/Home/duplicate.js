import React, { useState } from 'react'
import { useStyles } from './index.module.css'
import { useDispatch, useSelector } from 'react-redux'
import CloseIcon from '@material-ui/icons/Close'
import {
  Box,
  Dialog,
  IconButton,
  FormControl,
  InputLabel,
  TextField,
  Snackbar
} from '@material-ui/core'
import DuplicateIcon from '../../../public/assets/icons/duplicate.svg'
import { setNodeData } from '../../../redux/actions/Home'
import { StyledButton } from '../../../styles/button.module.css'
import { duplicatePage } from '../../../redux/actions/Home'
import { useToast } from '../../hooks/toastProvider'

export default function DuplicatePageModal (props) {
  const classes = useStyles()
  const { generateToast } = useToast()

  const dispatch = useDispatch()
  const [duplicateNodeTitle, setDuplicateNodeTitle] = useState('')
  const [openDialog, setOpenDialog] = useState(false)
  const homeStore = useSelector(state => state.home)

  const handleDuplicate = () => {
    if (duplicateNodeTitle !== '') {
      dispatch(
        duplicatePage(props.page.id, duplicateNodeTitle, res => {
          dispatch(setNodeData(homeStore.activeNodeId, () => {}))
          setCreateState(res.status)
          setCreateMsg(res.data)
          setCreateLoading(false)
          showToast(res)
        })
      )
    }
    handleCloseDialog()
  }

  //   useEffect(() => {}, [props.page])
  const handleOpenDialog = () => {
    setOpenDialog(true)
  }

  const handleCloseDialog = () => {
    setOpenDialog(false)
  }

  const CREATE_SUCCESS = 201
  const [createLoading, setCreateLoading] = useState(false)
  const [createState, setCreateState] = useState(CREATE_SUCCESS)
  const [createMsg, setCreateMsg] = useState('')

  const showToast = res => {
    if (res.status === CREATE_SUCCESS) {
      generateToast('success', 'Page Duplicated successfully')
    }
  }

  return (
    <>
      <IconButton onClick={handleOpenDialog} style={{ padding: '0px' }}>
        <DuplicateIcon />
      </IconButton>
      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <Box className={classes.addpageContainer}>
          <Box className={classes.addpageForm} display='flex'>
            <Box display='flex' className={classes.headingClosebutton}>
              <Box>
                <p className={classes.headingText}> Duplicate Page:</p>
              </Box>
              <Box>
                <IconButton aria-label='delete' onClick={handleCloseDialog}>
                  <CloseIcon />
                </IconButton>
              </Box>
            </Box>
            <Box display='flex' className={classes.formFields}>
              <FormControl
                className={classes.textfieldControl}
                variant='outlined'
              >
                <InputLabel
                  shrink
                  htmlFor='textfield-input'
                  className={classes.textfieldLabel}
                >
                  Page Title (File Name):
                </InputLabel>
                <TextField
                  className={classes.textfieldInput}
                  margin='dense'
                  size='small'
                  value={duplicateNodeTitle}
                  variant='outlined'
                  onChange={e => setDuplicateNodeTitle(e.currentTarget.value)}
                />
              </FormControl>
            </Box>
            <StyledButton
              onClick={handleDuplicate}
              variant='contained'
              style={{ width: '12.5rem' }}
              disabled={createLoading}
            >
              Create Duplicate Page
            </StyledButton>
          </Box>
        </Box>
      </Dialog>
    </>
  )
}
