import React, { useState, useEffect } from 'react'
import InputLabel from '@material-ui/core/InputLabel'
import MenuItem from '@material-ui/core/MenuItem'
import FormControl from '@material-ui/core/FormControl'
import Select from '@material-ui/core/Select'
import CloseIcon from '@material-ui/icons/Close'
import Box from '@material-ui/core/Box'
import IconButton from '@material-ui/core/IconButton'
import Dialog from '@material-ui/core/Dialog'
import { StyledButton } from '../../../../styles/button.module.css'
import clsx from 'clsx'
import useStyles from './index.css'
import { useToast } from '../../../hooks/toastProvider'
import { useDispatch } from 'react-redux'
import { getPublishState, publishAll } from '../../../../redux/actions/Home'
import NodeSearch from '../../common/NodeSearch'

export const PublishAllModal = (props) => {
  const styles = useStyles()
  const { generateToast } = useToast()
  const [parentNode, setParentNode] = useState('')
  const [openPublishAll, setOpenPublishAll] = useState(false)
  const [withDraft, setWithDraft] = useState(null)
  const [publishAllStatus, setPublishAllStatus] = useState(false)
  const dispatch = useDispatch()
  const SUCCESS_PUBLISH_ALL = 200

  useEffect(() => {
    openPublishAll && checkPublishState(parentNode)
  }, [parentNode, openPublishAll])

  const handleChangeSelectDraft = event => {
    setWithDraft(event.target.value)
  }

  const handleClose = () => {
    setOpenPublishAll(false)
  }

  const showToastPublishAll = res => {
    if (res.status === SUCCESS_PUBLISH_ALL) {
      generateToast('success', 'Publishing folder in progress')
    }
  }

  const handleOpen = () => {
    setOpenPublishAll(true)
  }

  const handleSubmit = () => {
    let data = {
      folder_pk: parentNode,
      include_draft: withDraft,
    }
    dispatch(
      publishAll(data, res => {
        setOpenPublishAll(false)
        showToastPublishAll(res)
      })
    )
    setParentNode('')
    setWithDraft(null)
  }

  const checkPublishState = parentNode => {
    dispatch(
      getPublishState(parentNode, res => {
        if (res.data.status === 'SUCCESS') {
          setPublishAllStatus(false)
        } else if (res.data.status === 'PENDING') {
          let res = {
            status: 201,
            data: {
              msg: 'Publishing of this folder is already in progress',
            },
          }
          showToastPublishAll(res)
          setPublishAllStatus(true)
        }
      })
    )
  }

  return (
    <Box>
      <StyledButton
        variant='contained'
        className={styles.publishAllBtn}
        onClick={handleOpen}
      >
        Publish All
      </StyledButton>

      <Dialog open={openPublishAll} onClose={handleClose} fullScreen>
        <Box className={styles.container}>
          <Box
            className={clsx(styles.form, styles.publishAll)}
            display='flex'
          >
            <Box display='flex' className={styles.headingClosebutton}>
              <Box>
                <p className={styles.headingText}>Publish Pages:</p>
              </Box>
              <Box>
                <IconButton aria-label='delete' onClick={handleClose}>
                  <CloseIcon />
                </IconButton>
              </Box>
            </Box>
            <Box display='flex' className={styles.formFields}>
              <NodeSearch setSelectedNode={setParentNode} selectedNode={props.selectedNode}/>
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
                  fullWidth
                >
                  <InputLabel
                    id='initialtemplate'
                    className={styles.selectfieldLabel}
                  >
                    Select type of publish
                  </InputLabel>
                  <Select
                    labelId='initialtemplate'
                    className={styles.selectfield}
                    value={withDraft}
                    label='Initial Template '
                    size='small'
                    onChange={handleChangeSelectDraft}
                  >
                    <MenuItem value={true}>Publish with draft</MenuItem>
                    <MenuItem value={false}>Publish menu items</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Box>
            <StyledButton
              onClick={handleSubmit}
              variant='contained'
              style={{ width: '12.5rem' }}
              disabled={
                parentNode === '' || withDraft === null || publishAllStatus
              }
            >
              Publish
            </StyledButton>
          </Box>
        </Box>
      </Dialog>
    </Box>
  )
}
