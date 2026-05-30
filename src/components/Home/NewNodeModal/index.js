import React, { useState } from 'react'
import TextField from '@material-ui/core/TextField'
import InputLabel from '@material-ui/core/InputLabel'
import FormControl from '@material-ui/core/FormControl'
import CloseIcon from '@material-ui/icons/Close'
import Box from '@material-ui/core/Box'
import useStyles from './index.css'
import IconButton from '@material-ui/core/IconButton'
import Dialog from '@material-ui/core/Dialog'
import { StyledButton } from '../../../../styles/button.module.css'
import { useDispatch } from 'react-redux'
import { getTemplates, createNode } from '../../../../redux/actions/Home'
import { useToast } from '../../../hooks/toastProvider'
import NodeSearch from '../../common/NodeSearch'
import { MenuItem } from '@material-ui/core'

export default function NewNodeModal(props) {
  const styles = useStyles()
  const { generateToast } = useToast()

  const [parentNode, setParentNode] = useState('')
  const [title, setTitle] = useState('')
  const [open, setOpen] = useState(false)
  const CREATE_SUCCESS = 201

  const [createLoading, setCreateLoading] = useState(false)

  const dispatch = useDispatch()

  const handleChangeTitle = event => {
    setTitle(event.target.value)
  }
  const handleClose = () => {
    setOpen(false)
    setTitle('')
  }

  const showToast = res => {
    if (res.status === CREATE_SUCCESS) {
      generateToast('success', 'Created ' + props.text + ' successfully')
    }
  }

  const handleSubmit = () => {
    const data = {
      folder_name: title,
      parent_node_pk: parentNode,
    }
    dispatch(
      createNode(data, res => {
        setOpen(false)
        setCreateLoading(false)
        showToast(res)
        setTitle('')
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
        Add New Node
      </MenuItem>
      <Dialog open={open} onClose={handleClose} fullScreen>
        <Box className={styles.container}>
          <Box className={styles.form} display='flex'>
            <Box display='flex' className={styles.headingClosebutton}>
              <Box>
                <p className={styles.headingText}> Add new Node:</p>
              </Box>
              <Box>
                <IconButton aria-label='delete' onClick={handleClose}>
                  <CloseIcon />
                </IconButton>
              </Box>
            </Box>
            <Box display='flex' className={styles.formFields}>
              <NodeSearch setSelectedNode={setParentNode} selectedNode={props.selectedNode}/>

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
                  Node name (Folder Name):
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
            </Box>
            <StyledButton
              onClick={handleSubmit}
              variant='contained'
              style={{ width: '12.5rem' }}
              disabled={
                title === '' || parentNode === '' || createLoading === true
              }
            >
              Create New {Node}
            </StyledButton>
          </Box>
        </Box>
      </Dialog>
    </Box>
  )
}
