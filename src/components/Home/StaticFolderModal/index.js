import React, { useState } from 'react'
import CloseIcon from '@material-ui/icons/Close'
import Box from '@material-ui/core/Box'
import useStyles from './index.css'
import IconButton from '@material-ui/core/IconButton'
import Dialog from '@material-ui/core/Dialog'
import { StyledButton } from '../../../../styles/button.module.css'
import { useDispatch } from 'react-redux'
import { createStaticNode } from '../../../../redux/actions/Home'
import { useToast } from '../../../hooks/toastProvider'
import NodeSearch from '../../common/NodeSearch'
import MenuItem from '@material-ui/core/MenuItem'

export default function StaticNodeModal(props) {
  const styles = useStyles()
  const { generateToast } = useToast()

  const [parentNode, setParentNode] = useState('')
  const [open, setOpen] = useState(false)
  const CREATE_SUCCESS = 201

  const [createLoading, setCreateLoading] = useState(false)

  const dispatch = useDispatch()

  const handleClose = () => {
    setOpen(false)
  }

  const showToast = res => {
    if (res.status === CREATE_SUCCESS) {
      generateToast('success', 'Created static folder successfully')
    }
  }

  const handleSubmit = () => {
    dispatch(
      createStaticNode(parentNode, res => {
        setOpen(false)
        setCreateLoading(false)
        showToast(res)
      })
    )
  }

  const handleClickOpen = () => {
    setOpen(true)
  }

  return (
    <Box>
      <MenuItem onClick={handleClickOpen} className={styles.menuItem}>
        Add Static Node
      </MenuItem>
      <Dialog open={open} onClose={handleClose} fullScreen>
        <Box className={styles.container}>
          <Box className={styles.form} display='flex'>
            <Box display='flex' className={styles.formFields}>
              <Box display='flex' className={styles.headingClosebutton}>
                <Box>
                  <p className={styles.headingText}> Add Static Folder In:</p>
                </Box>
                <Box>
                  <IconButton aria-label='delete' onClick={handleClose}>
                    <CloseIcon />
                  </IconButton>
                </Box>
              </Box>
              <NodeSearch setSelectedNode={setParentNode} selectedNode={props.selectedNode}/>
            </Box>
            <StyledButton
              onClick={handleSubmit}
              variant='contained'
              style={{ width: '12.5rem' }}
              disabled={
                parentNode === '' || createLoading === true
              }
            >
              Create Static Folder
            </StyledButton>
          </Box>
        </Box>
      </Dialog>
    </Box>
  )
}
