import * as React from 'react'

import { Box, Snackbar } from '@material-ui/core'
import {
  StyledButton,
  StyledButtonGroup
} from '../../../../styles/button.module.css'
import { useStyles } from './PublishBar.module.css'
import { useDispatch } from 'react-redux'
import {
  publishPage,
  restorePage,
  getPageJson,
  hindiConvert
} from '../../../../redux/actions/Edit'
import { useToast } from '../../../hooks/toastProvider'
import Link from 'next/link'
import ConfirmModal from '../../Filemanager/ConfirmModal'

const PUBLISH_SUCCESS = 200
const RESTORE_SUCCESS = 200
const HINDI_SUCCESS = 200
const DRAFT_NOT_FOUND = 404

export default function PublishBar(props) {
  const classes = useStyles()
  const { generateToast } = useToast()
  const dispatch = useDispatch()

  const [publishLoading, setPublishLoading] = React.useState(false)
  const [publishState, setPublishState] = React.useState(PUBLISH_SUCCESS)
  const [isRestore, setIsRestore] = React.useState(false)
  const showToast = status => {
    if (status === PUBLISH_SUCCESS) {
        generateToast('success', 'Published Page successfully')
    }
  }

  const showToastRestore = res => {
    if (res.status === RESTORE_SUCCESS) {
        generateToast('success', 'Page restored to previous published version')
    }
  }
  const showHindiToast = res => {
    if (res.status === HINDI_SUCCESS) {
      generateToast('success', res.data.msg)
    }
  }

  const handlePublish = event => {
    setPublishLoading(true)
    dispatch(
      publishPage(props.pageId, status => {
        setPublishState(status)
        setPublishLoading(false)
        showToast(status)
      })
    )
  }

  const handleRestore = event => {
    dispatch(
      restorePage(props.pageId, status => {
        if (status.status === RESTORE_SUCCESS) {
          dispatch(
            getPageJson(props.pageId, status => {
              setIsRestore(false)
              showToastRestore(status)
            })
          )
        } else {
          setIsRestore(false)
          showToastRestore(status)
        }
      })
    )
  }
  const handleHindiConversion = event => {
    dispatch(
      hindiConvert(props.pageId, res => {
        if (res.status === HINDI_SUCCESS) {
          dispatch(
            getPageJson(props.pageId, _ => {
              showHindiToast(res)
            })
          )
        } else {
          showHindiToast(res)
        }
      })
    )
  }

  React.useEffect(() => { }, [showToast])

  return (
    <Box className={classes.bar}>
      <Box className={classes.saveAndExitBox}>
        <Link href={`/manage/${props.pageId}`}>
          <a>
            <StyledButton variant='outlined'>Manage</StyledButton>
          </a>
        </Link>
        <StyledButton
          variant='contained'
          onClick={handleHindiConversion}
        >
          Convert to Hindi
        </StyledButton>
      </Box>
      <Box className={classes.previewBox}>
        <StyledButtonGroup>
          <StyledButton
            variant='contained'
            onClick={() => {
              setIsRestore(true)
            }}
          >
            Restore
          </StyledButton>
          <Link href={`/preview/${props.pageId}`}>
            <a>
              <StyledButton variant='outlined'>Preview</StyledButton>
            </a>
          </Link>
          <StyledButton
            disabled={publishLoading}
            variant='contained'
            onClick={handlePublish}
          >
            {publishState === PUBLISH_SUCCESS ? 'Publish' : 'Retry Publish'}
          </StyledButton>
        </StyledButtonGroup>
        <ConfirmModal
          show={isRestore}
          handleClose={() => {
            setIsRestore(false)
          }}
          type='restore'
          handleSubmit={() => handleRestore()}
          item='page'
        />
      </Box>
    </Box>
  )
}
