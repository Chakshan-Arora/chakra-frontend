import React, { useEffect, useState } from 'react'
import { Box, TextField, Typography, Snackbar } from '@material-ui/core'
import { useStyles } from '../index.module.css'
import { useDispatch, useSelector } from 'react-redux'
import { updateManagePageJson } from '../../../../redux/actions/Manage'
import { StyledButton } from '../../../../styles/button.module.css'
import { useToast } from '../../../hooks/toastProvider'

const PageSEO = ({ pid }) => {
  const classes = useStyles()
  const { generateToast } = useToast()

  const pageJson = useSelector(state => state.manage.pageJson)
  const [data, setData] = useState({ title: '', description: '', search: '' })
  const dispatch = useDispatch()

  useEffect(() => {
    let newTitle = ''
    let newDescription = ''
    let newSearch = ''
    if (Object.keys(pageJson).length === 0) return

    const head = pageJson.children.find(child => child.label === 'Head')
    if (head === undefined) return
    const children = head.children
    const titleJson = children.find(child => child.name === 'title')
    const descriptionJson = children.find(child => child.name === 'description')
    const searchJson = children.find(child => child.name === 'keywords')
    if (titleJson) newTitle = titleJson.content
    if (descriptionJson) newDescription = descriptionJson.content
    if (searchJson) newSearch = searchJson.content
    setData({
      title: newTitle,
      description: newDescription,
      search: newSearch
    })
  }, [pageJson])

  useEffect(() => { }, [data])

  const handleChange = name => e => {
    const value = e.target.value
    setData({ ...data, [name]: value })
  }

  const UPDATE_SUCCESS = 200
  const DRAFT_NOT_FOUND = 404

  const [updateLoading, setUpdateLoading] = useState(false)
  const [updateState, setUpdateState] = useState(UPDATE_SUCCESS)

  const showToast = status => {
    if (status === UPDATE_SUCCESS) {
      generateToast('success', 'Updated Page successfully')
    }
  }

  const handleSubmit = () => {
    if (Object.keys(pageJson).length === 0) return

    const head = pageJson.children.find(child => child.label === 'Head')
    if (head === undefined) return
    const title = data.title
    const description = data.description
    const search_keywords = data.search

    dispatch(
      updateManagePageJson(pid, title, description, search_keywords, status => {
        setUpdateState(status)
        setUpdateLoading(false)
        showToast(status)
      })
    )
  }

  return (
    <Box
      display='flex'
      flexDirection='column'
      className={classes.gridItemContainer}
    >
      <Typography className={classes.gridItemHeading}>Page SEO</Typography>
      <Box
        display='flex'
        flexDirection='column'
        className={classes.gridItemContent}
      >
        <Box className={classes.inputFieldContainer}>
          <Typography className={classes.inputFieldTitle}>
            Add meta title here:
          </Typography>
          <TextField
            fullWidth
            id='outlined-basic'
            variant='outlined'
            size='small'
            className={classes.inputField}
            onChange={handleChange('title')}
            value={data.title}
          />
        </Box>
        <Box className={classes.inputFieldContainer}>
          <Typography className={classes.inputFieldTitle}>
            Add meta description here:
          </Typography>
          <TextField
            fullWidth
            id='outlined-basic'
            variant='outlined'
            size='small'
            value={data.description}
            onChange={handleChange('description')}
            className={classes.inputField}
          />
        </Box>
        <Box className={classes.inputFieldContainer}>
          <Typography className={classes.inputFieldTitle}>
            Add search keywords here:
          </Typography>
          <TextField
            fullWidth
            id='outlined-basic'
            variant='outlined'
            size='small'
            value={data.search}
            onChange={handleChange('search')}
            className={classes.inputField}
          />
        </Box>
        <Box display='flex' justifyContent='end'>
          <StyledButton
            variant='contained'
            onClick={handleSubmit}
            disabled={updateLoading}
          >
            Update
          </StyledButton>
        </Box>
      </Box>
    </Box>
  )
}
export default PageSEO
