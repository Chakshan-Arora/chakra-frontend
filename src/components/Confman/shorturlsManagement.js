import { Box, Typography } from '@material-ui/core'
import React, { useEffect, useState } from 'react'
import { useStyles } from './confman.module.css'
import {
  fetchShorturls,
  approveShorturls,
  denyShorturls,
} from '../../../redux/actions/Confman/shorturlsManagement'
import { useDispatch, useSelector } from 'react-redux'
import {
  StyledButton,
  StyledButtonGroup,
} from '../../../styles/button.module.css'
import { useToast } from '../../hooks/toastProvider'
import { RejectModal } from './RejectModal'

export default function ShorturlManagement() {
  const classes = useStyles()
  const dispatch = useDispatch()
  const shorturlsData = useSelector((state) => state.confman.shorturlsData)
  const { generateToast } = useToast()
  const [activeRequests, setActiveRequests] = useState([])
  const [openRejectModal, setOpenRejectModal] = useState(false)
  const [objectID, setObjectID] = useState()

  const SUCCESS = 200

  const showToast = res => {
    if (res.status === SUCCESS) {
      dispatch(fetchShorturls((status) => {}))
      generateToast('success', res.data.msg || 'Shorturl request updated')
    }
  }

  useEffect(() => {
    dispatch(fetchShorturls((status) => {}))
  }, [])

  const handleApprove = id => {
    setActiveRequests((activeRequests) => [...activeRequests, id])
    dispatch(
      approveShorturls(id, res => {
        showToast(res)
        setActiveRequests((activeRequests) => {
          let newActiveRequests = [...activeRequests]
          const index = newActiveRequests.indexOf(id)
          if (index > -1) {
            newActiveRequests.splice(index, 1)
          }
          return newActiveRequests
        })
      })
    )
  }

  const handleDeny = (id, rejectionReason) => {
    setActiveRequests((activeRequests) => [...activeRequests, id])
    const data = {
      rejection_reason: rejectionReason,
    }
    dispatch(
      denyShorturls(id, data, res => {
        showToast(res)
        setActiveRequests((activeRequests) => {
          let newActiveRequests = [...activeRequests]
          const index = newActiveRequests.indexOf(id)
          if (index > -1) {
            newActiveRequests.splice(index, 1)
          }
          return newActiveRequests
        })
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

  const openLink = link => {
    if (link) {
      window.open(link, '_blank')
    }
  }

  return (
    <Box>
      <Typography className={classes.subdomain}>Short URL requests</Typography>

      <Box>
        <div>
          {shorturlsData &&
            shorturlsData.filter(obj => obj.approval_status == 'pen')
              .length == 0 && (
              <Box className={classes.request}>
                No pending request to approve or deny
              </Box>
            )}
          {shorturlsData &&
            shorturlsData.map(
              (obj, index) =>
                obj.approval_status == 'pen' && (
                  <Box className={classes.request} key={index}>
                    <Box>
                      <span className={classes.requestUser}>
                        {obj.user_name}
                      </span>
                      <span>&nbsp;wants to add a URL as&nbsp;</span>
                      {obj.subdomains.map((subdomain, index) => {
                        return (
                          <span key={index} className={classes.requestDomain}>
                            https://{subdomain.sub_domain}/{obj.shorturl} &nbsp;
                          </span>
                        )
                      })}
                      <span>for page:&nbsp;</span>
                      <span
                        className={classes.requestDomain}
                        onClick={() => openLink(obj.site_link)}
                        style={{ cursor: 'pointer' }}
                      >
                        {obj.site_link}
                      </span>
                    </Box>
                    <StyledButtonGroup className={classes.button}>
                      <StyledButton
                        variant='outlined'
                        disabled={activeRequests.includes(obj.id)}
                        className={classes.outlinedButton}
                        onClick={() => handleOpenRejectModal(obj.id)}
                      >
                        Deny
                      </StyledButton>
                      <StyledButton
                        variant='contained'
                        disabled={activeRequests.includes(obj.id)}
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
