import * as React from 'react'
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle
} from '@material-ui/core'
import {
  StyledButton,
  StyledButtonGroup
} from '../../../../styles/button.module.css'
import { deletePage } from '../../../../redux/actions/Manage'
import Router from 'next/router'
import { useDispatch } from 'react-redux'
import { useToast } from '../../../hooks/toastProvider'

export default function DeletePageModal (props) {
  const dispatch = useDispatch()
  const { generateToast } = useToast()
  const [disabled, setDisabled] = React.useState(false)

  const DELETE_SUCCESS = 200

  const [deleteLoading, setDeleteLoading] = React.useState(false)
  const [deleteState, setDeleteState] = React.useState(DELETE_SUCCESS)

  const showToast = status => {
    if (status === DELETE_SUCCESS) {
        generateToast('success', 'Deleted Page successfully')
    }
  }

  React.useEffect(() => {}, [disabled])
  const handleDelete = () => {
    dispatch(
      deletePage(props.pageId, status => {
        setDeleteState(status)
        setDeleteLoading(false)
        showToast(status)
        if (status === 200) {
          Router.push('/home/')
        }
      })
    )
  }

  return (
    <Dialog open={props.open}>
      <DialogTitle>Are you sure you want to delete this page?</DialogTitle>
      <DialogContent>
        This is a permanent action. Page once deleted can not be recovered.
      </DialogContent>
      <DialogActions>
        <StyledButtonGroup>
          <StyledButton
            variant='outlined'
            disabled={deleteLoading}
            onClick={() => {
              handleDelete()
            }}
          >
            YES
          </StyledButton>
          <StyledButton variant='contained' onClick={props.onClose}>
            NO
          </StyledButton>
        </StyledButtonGroup>
      </DialogActions>
    </Dialog>
  )
}
