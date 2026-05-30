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
  Snackbar,
  Typography,
  Collapse,
} from '@material-ui/core'
import React, { useEffect, useState } from 'react'
import { useStyles } from './confman.module.css'
import CollapseIcon from '../../../public/assets/icons/collapse.svg'
import ExpandIcon from '../../../public/assets/icons/expand.svg'
import CircleIcon from '../../../public/assets/icons/circle.svg'
import {
  fetchData,
  approveSubdomain,
  denySubdomain,
  deleteSubdomain,
} from '../../../redux/actions/Confman/subdomainManagement'
import { useDispatch, useSelector } from 'react-redux'
import {
  StyledButton,
  StyledButtonGroup,
} from '../../../styles/button.module.css'
import { useToast } from '../../hooks/toastProvider'
import { status } from 'nprogress'
import { RejectModal } from './RejectModal'

export default function SubdomainManagement() {
  const classes = useStyles()
  const dispatch = useDispatch()
  const subdomainData = useSelector((state) => state.confman.data)
  const [expandPending, setExpandPending] = useState(false)
  const [expandApproved, setExpandApproved] = useState(false)
  const [expandDeclined, setExpandDeclined] = useState(false)
  const [openRejectModal, setOpenRejectModal] = useState(false)
  const [objectID, setObjectID] = useState()

  const { generateToast } = useToast()

  const SUCCESS = 200
  const DELETE = 204

  useEffect(() => {
    dispatch(fetchData((status) => {}))
  }, [])

  const showToast = res => {
    if (res.status === SUCCESS || res.status === DELETE) {
      dispatch(fetchData((status) => {}))
      generateToast('success', res.data.msg || 'Subdomain request updated')
    }
  }

  const handleApprove = id => {
    dispatch(
      approveSubdomain(id, res => {
        showToast(res)
      })
    )
  }

  const handleDeny = (id, rejectionReason) => {
    const data = {
      rejection_reason: rejectionReason,
    }
    dispatch(
      denySubdomain(id, data, res => {
        showToast(res)
        handleCloseRejectModal()
      })
    )
  }
  const handleOpenRejectModal = id => {
    setObjectID(id)
    setOpenRejectModal(true)
  }
  const handleCloseRejectModal = () => {
    setOpenRejectModal(false)
  }

  const handleDelete = id => {
    dispatch(
      deleteSubdomain(id, res => {
        showToast(res)
      })
    )
  }

  const handlePendingExpand = () => {
    setExpandPending(false)
  }
  const handlePendingCollapse = () => {
    setExpandPending(true)
  }

  const handleApprovedExpand = () => {
    setExpandApproved(false)
  }
  const handleApprovedCollapse = () => {
    setExpandApproved(true)
  }

  const handleDeclinedExpand = () => {
    setExpandDeclined(false)
  }
  const handleDeclinedCollapse = () => {
    setExpandDeclined(true)
  }

  return (
    <Box>
      <Typography className={classes.subdomain}>Sub-domain requests</Typography>

      <Box>
        <Box className={classes.statusBox}>
          <div>
            <span>
              {expandPending === true ? (
                <CollapseIcon onClick={handlePendingExpand} />
              ) : (
                <ExpandIcon onClick={handlePendingCollapse} />
              )}
            </span>
            <span className={classes.status}>Pending</span>
            <span className={classes.dash}>-</span>
            <span className={classes.circleIcon}>
              <span className={classes.count}>
                {
                  subdomainData.filter(
                    (obj) => obj.approval_status == 'Pending'
                  ).length
                }
              </span>
              <CircleIcon />
            </span>
          </div>
        </Box>
        <Collapse in={expandPending}>
          <div>
            {subdomainData &&
              subdomainData.map(
                (obj) =>
                  obj.approval_status == 'Pending' && (
                    <Box className={classes.request}>
                      <Box>
                        <span className={classes.requestUser}>
                          {obj.user_name}
                        </span>
                        <span>&nbsp;wants to create sub-domain</span>
                        <span className={classes.requestDomain}>
                          &nbsp;{obj.sub_domain}
                        </span>
                      </Box>
                      <StyledButtonGroup className={classes.button}>
                        <StyledButton
                          variant='outlined'
                          className={classes.outlinedButton}
                          onClick={() => handleOpenRejectModal(obj.id)}
                        >
                          Deny
                        </StyledButton>
                        <StyledButton
                          variant='contained'
                          className={classes.containedButton}
                          onClick={() => handleApprove(obj.id)}
                        >
                          Allow
                        </StyledButton>
                      </StyledButtonGroup>
                    </Box>
                  )
              )}
          </div>
        </Collapse>
      </Box>

      <Box>
        <Box className={classes.statusBox}>
          <div>
            <span>
              {expandApproved === true ? (
                <CollapseIcon onClick={handleApprovedExpand} />
              ) : (
                <ExpandIcon onClick={handleApprovedCollapse} />
              )}
            </span>
            <span className={classes.status}>Approved</span>
            <span className={classes.dash}>-</span>
            <span className={classes.circleIcon}>
              <span className={classes.count}>
                {
                  subdomainData.filter(
                    (obj) => obj.approval_status == 'Approved'
                  ).length
                }
              </span>
              <CircleIcon />
            </span>
          </div>
        </Box>
        <Collapse in={expandApproved}>
          <div>
            {subdomainData &&
              subdomainData.map(
                (obj) =>
                  obj.approval_status == 'Approved' && (
                    <Box className={classes.request}>
                      <Box>
                        <span className={classes.requestDomain}>
                          {obj.sub_domain}
                        </span>
                        <span>&nbsp;was created through</span>
                        <span className={classes.requestUser}>
                          &nbsp;{obj.user_name}
                        </span>
                      </Box>
                      <StyledButtonGroup className={classes.button}>
                        <StyledButton
                          variant='outlined'
                          className={classes.outlinedButton}
                          onClick={() => handleDelete(obj.id)}
                        >
                          Delete
                        </StyledButton>
                      </StyledButtonGroup>
                    </Box>
                  )
              )}
          </div>
        </Collapse>
      </Box>

      <Box>
        <Box className={classes.statusBox}>
          <div>
            <span>
              {expandDeclined === true ? (
                <CollapseIcon onClick={handleDeclinedExpand} />
              ) : (
                <ExpandIcon onClick={handleDeclinedCollapse} />
              )}
            </span>
            <span className={classes.status}>Declined</span>
            <span className={classes.dash}>-</span>
            <span className={classes.circleIcon}>
              <span className={classes.count}>
                {subdomainData &&
                  subdomainData.filter(
                    (obj) => obj.approval_status == 'Declined'
                  ).length}
              </span>
              <CircleIcon />
            </span>
          </div>
        </Box>
        <Collapse in={expandDeclined}>
          <div>
            {subdomainData &&
              subdomainData.map(
                (obj) =>
                  obj.approval_status == 'Declined' && (
                    <Box className={classes.request}>
                      <Box>
                        <span>Request to create </span>
                        <span className={classes.requestDomain}>
                          {obj.sub_domain}
                        </span>
                        <span>&nbsp;by </span>
                        <span className={classes.requestUser}>
                          {obj.user_name}
                        </span>
                        <span>&nbsp;was denied.</span>
                      </Box>
                      <StyledButtonGroup className={classes.button}>
                        <StyledButton
                          variant='outlined'
                          className={classes.outlinedButton}
                          onClick={() => handleDelete(obj.id)}
                        >
                          Remove
                        </StyledButton>
                        <StyledButton
                          variant='contained'
                          className={classes.containedButton}
                          onClick={() => handleApprove(obj.id)}
                        >
                          Allow
                        </StyledButton>
                      </StyledButtonGroup>
                    </Box>
                  )
              )}
          </div>
        </Collapse>
      </Box>
      <RejectModal
        open={openRejectModal}
        onClose={handleCloseRejectModal}
        objectID={objectID}
        onReject={handleDeny}
      />
    </Box>
  )
}
