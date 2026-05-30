import * as React from 'react'

import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  // MuiDialogTitle,
  IconButton,
  Grid,
  Paper,
  Box
  // experimentalStyled as styled
} from '@material-ui/core'
import MuiDialogTitle from '@material-ui/core/DialogTitle'

import { styled } from '@material-ui/core/styles'

import { useSelector, useDispatch } from 'react-redux'

import { addNewSection } from '../ChakraComponents/utils'
import { setPageJson } from '../../../../redux/actions/Edit'

import CloseIcon from '../../../../public/assets/icons/close.svg'
import FullWidthIcon from '../../../../public/assets/icons/container-icons/fullwidth.svg'
import HalfWidthIcon from '../../../../public/assets/icons/container-icons/halfwidth.svg'
import SixtyFortyIcon from '../../../../public/assets/icons/container-icons/sixtyforty.svg'
import FortySixtyIcon from '../../../../public/assets/icons/container-icons/fortysixty.svg'
import EightyTwentyIcon from '../../../../public/assets/icons/container-icons/eightytwenty.svg'
import TwentyEightyIcon from '../../../../public/assets/icons/container-icons/twentyeighty.svg'
import useStyles from './AddSection.module.css'
import { StyledButton } from '../../../../styles/button.module.css'
import { colors } from '../../../../styles/colors.module.css'
import { components } from '../ChakraComponents/config'

const Item = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  padding: theme.spacing(2),
  textAlign: 'center',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  color: colors.ns7,
  width: '10rem'
}))

const containerIdxMapping = {
  0: 'FullWidthContainer',
  1: 'HalfWidthContainer',
  2: 'EightyTwentyContainer',
  3: 'TwentyEightyContainer',
  4: 'SixtyFortyContainer',
  5: 'FortySixtyContainer'
}

export default function AddSection (props) {
  const [open, setOpen] = React.useState(false)
  const [selected, setSelected] = React.useState(0)

  const editStore = useSelector(state => state.edit)
  const dispatch = useDispatch()

  const handleClickOpen = () => {
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
  }

  const handleSubmit = () => {
    const data = components[containerIdxMapping[selected]].dummy_json
    const newJson = addNewSection(data, editStore.pageJson)
    dispatch(
      setPageJson(props.pageId, newJson, () => {})
    )
    setOpen(false)
  }

  const handleOnClickGridItem = idx => {
    setSelected(idx)
  }

  const getColor = idx => {
    if (selected === idx) return { background: colors.ns5 }
    else return { background: colors.containerInactive }
  }

  const classes = useStyles()
  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <StyledButton
        variant='contained'
        onClick={handleClickOpen}
        className={classes.button}
      >
        Add New Section
      </StyledButton>
      <Dialog open={open} onClose={handleClose}>
        <MuiDialogTitle>
          <Box className={classes.dialogTitle}>
            <span>Add new section:</span>
            <IconButton onClick={handleClose}>
              <CloseIcon />
            </IconButton>
          </Box>
        </MuiDialogTitle>
        <DialogContent>
          <DialogContentText className={classes.dialogContentText}>
            Choose a type of container to bind all the components
          </DialogContentText>
          <Grid
            container
            spacing={{ xs: 2, md: 3 }}
            columns={{ xs: 4, sm: 8, md: 12 }}
          >
            <Grid item xs={2} sm={4} md={4} key={0}>
              <Item style={getColor(0)}>
                <IconButton
                  name='FullWidthContainer'
                  onClick={() => handleOnClickGridItem(0)}
                >
                  <FullWidthIcon />
                </IconButton>
                Full Width Container
              </Item>
            </Grid>
            <Grid item xs={2} sm={4} md={4} key={1}>
              <Item style={getColor(1)}>
                <IconButton
                  name='HalfWidthContainer'
                  onClick={() => handleOnClickGridItem(1)}
                >
                  <HalfWidthIcon />
                </IconButton>
                Half Width Container
              </Item>
            </Grid>
            <Grid item xs={2} sm={4} md={4} key={2}>
              <Item style={getColor(2)}>
                <IconButton
                  name='EightyTwentyContainer'
                  onClick={() => handleOnClickGridItem(2)}
                >
                  <EightyTwentyIcon />
                </IconButton>
                Eighty Twenty Container
              </Item>
            </Grid>
            <Grid item xs={2} sm={4} md={4} key={3}>
              <Item style={getColor(3)}>
                <IconButton
                  name='TwentyEightyContainer'
                  onClick={() => handleOnClickGridItem(3)}
                >
                  <TwentyEightyIcon />
                </IconButton>
                Twenty Eighty Container
              </Item>
            </Grid>
            <Grid item xs={2} sm={4} md={4} key={4}>
              <Item style={getColor(4)}>
                <IconButton
                  name='SixtyFortyContainer'
                  onClick={() => handleOnClickGridItem(4)}
                >
                  <SixtyFortyIcon />
                </IconButton>
                Sixty Forty Container
              </Item>
            </Grid>
            <Grid item xs={2} sm={4} md={4} key={5}>
              <Item style={getColor(5)}>
                <IconButton
                  name='FortySixtyContainer'
                  onClick={() => handleOnClickGridItem(5)}
                >
                  <FortySixtyIcon />
                </IconButton>
                Forty Sixty Container
              </Item>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions disableSpacing className={classes.dialogAction}>
          <StyledButton variant='contained' onClick={handleSubmit}>
            Create new section
          </StyledButton>
        </DialogActions>
      </Dialog>
    </div>
  )
}
