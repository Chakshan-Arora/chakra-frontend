import * as React from 'react'

import {
  Box,
  IconButton,
  ListItemText,
  MenuItem,
  Menu,
  ListItemIcon
} from '@material-ui/core'
import { withStyles } from '@material-ui/core/styles'

// import AccordianIcon from '../../../../../public/assets/icons/component-icons/accordian.svg'
import useStyles from './ComponentPalette.module.css'
import DescriptionIcon from '../../../../../public/assets/icons/component-icons/description.svg'
import { components } from '../config'
import CardIcon from '../../../../../public/assets/icons/component-icons/card.svg'
import LinkIcon from '../../../../../public/assets/icons/component-icons/link.svg'
import SliderIcon from '../../../../../public/assets/icons/component-icons/slider.svg'
import FlexBoxIcon from '../../../../../public/assets/icons/component-icons/flexbox.svg'
import ListIcon from '../../../../../public/assets/icons/component-icons/list.svg'
import AccordianIcon from '../../../../../public/assets/icons/component-icons/accordian.svg'
import TabsIcon from '../../../../../public/assets/icons/component-icons/tabs.svg'
import CarouselIcon from '../../../../../public/assets/icons/component-icons/carousel.svg'
import IframeIcon from '../../../../../public/assets/icons/component-icons/iframe.svg'
import TitleBarIcon from '../../../../../public/assets/icons/component-icons/titlebar.svg'
import TableIcon from '../../../../../public/assets/icons/component-icons/table.svg'
import PrimaryTabIcon from '../../../../../public/assets/icons/component-icons/primary_tab.svg'
import SecondaryTabIcon from '../../../../../public/assets/icons/component-icons/secondary_tabs.svg'
import NumberedListIcon from '../../../../../public/assets/icons/component-icons/numbered_list.svg'
import BulletedListIcon from '../../../../../public/assets/icons/component-icons/bulleted_list.svg'
import PublicationListIcon from '../../../../../public/assets/icons/component-icons/publication_list.svg'
import BasicListIcon from '../../../../../public/assets/icons/component-icons/basic_list.svg'
import FacultyCardIcon from '../../../../../public/assets/icons/component-icons/faculty_card.svg'
import NumberedCardIcon from '../../../../../public/assets/icons/component-icons/numbered_card.svg'
import ImageCardIcon from '../../../../../public/assets/icons/component-icons/image_card.svg'
import QuoteCardIcon from '../../../../../public/assets/icons/component-icons/quote_card.svg'
import DescriptionCardIcon from '../../../../../public/assets/icons/component-icons/description_card.svg'
import SpotlightCardIcon from '../../../../../public/assets/icons/component-icons/spotlight_card.svg'
import TextCardIcon from '../../../../../public/assets/icons/component-icons/text_card.svg'
import CompleteInfoCardIcon from '../../../../../public/assets/icons/component-icons/complete_info_card.svg'
import ImageDescCardIcon from '../../../../../public/assets/icons/component-icons/image_desc_card.svg'
import TextLinkIcon from '../../../../../public/assets/icons/component-icons/text_link.svg'
import ArrowLinkIcon from '../../../../../public/assets/icons/component-icons/arrow_link.svg'
import ButtonIcon from '../../../../../public/assets/icons/component-icons/button.svg'
import StatsCardIcon from '../../../../../public/assets/icons/component-icons/stats_card.svg'
import ContactCardIcon from '../../../../../public/assets/icons/component-icons/contact_card.svg'
import IconCardIcon from '../../../../../public/assets/icons/component-icons/icon_card.svg'
import TextAccordionIcon from '../../../../../public/assets/icons/component-icons/text_accordion.svg'
import ImageAccordionIcon from '../../../../../public/assets/icons/component-icons/image_accordion.svg'
import ImageComponentIcon from '../../../../../public/assets/icons/component-icons/image_component.svg'
import FacultyList from '../../../../../public/assets/icons/component-icons/faculty_list.svg'
import NoticeList from '../../../../../public/assets/icons/component-icons/notice_list.svg'
import AlumniList from '../../../../../public/assets/icons/component-icons/alumni_list.svg'
import StudentList from '../../../../../public/assets/icons/component-icons/student_list.svg'
import ProfilePlaceholder from '../../../../../public/assets/icons/component-icons/placeholder_card.svg'
import GalleryIcon from '../../../../../public/assets/icons/component-icons/gallery.svg'
import { useSelector, useDispatch } from 'react-redux'
import { addChildComponentJSON, getActive } from '../utils'
import clsx from 'clsx'
import { setPageJson } from '../../../../../redux/actions/Edit'
import { StyledTypographyLight } from '../../../../../styles/typography.module.css'

const StyledMenu = withStyles({
  list: {
    padding: 0
  },
  paper: {
    borderRadius: '0px'
  }
})(props => (
  <Menu
    elevation={0}
    getContentAnchorEl={null}
    anchorOrigin={{
      vertical: 'bottom',
      horizontal: 'left'
    }}
    transformOrigin={{
      vertical: 'top',
      horizontal: 'left'
    }}
    {...props}
  />
))

const ICON_LIST = [
  'Description',
  'Tabs',
  'Cards',
  'Links',
  'Slider',
  'FlexBox',
  'Accordion',
  'Lists',
  'Carousel',
  'Iframe',
  'TitleBar',
  'Table',
  'Image',
  'Gallery'
]

export function GetIcon (props) {
  const classes = useStyles()
  const [className, setClassName] = React.useState(classes.paletteIcon)
  React.useEffect(() => {
    if (props.open === true) setClassName(classes.paletteIconOpen)
    else {
      setClassName(classes.paletteIcon)
    }
  }, [props.open])
  switch (props.component) {
    case 'Description':
      return <DescriptionIcon className={className} />
    case 'Tabs':
      return <TabsIcon className={className} />
    case 'PrimaryTab':
      return <PrimaryTabIcon className={className} />
    case 'SecondaryTab':
      return <SecondaryTabIcon className={className} />
    case 'Cards':
      return <CardIcon className={className} />
    case 'FacultyCard':
      return <FacultyCardIcon className={className} />
    case 'ImageCard':
      return <ImageCardIcon className={className} />
    case 'IconCard':
      return <IconCardIcon className={className} />
    case 'StatsCard':
      return <StatsCardIcon className={className} />
    case 'ContactCard':
      return <ContactCardIcon className={className} />
    case 'NumberedCard':
      return <NumberedCardIcon className={className} />
    case 'QuoteCard':
      return <QuoteCardIcon className={className} />
    case 'DescriptionCard':
      return <DescriptionCardIcon className={className} />
    case 'SpotlightCard':
      return <SpotlightCardIcon className={className} />
    case 'CompleteInfoCard':
      return <CompleteInfoCardIcon className={className} />
    case 'TextCard':
      return <TextCardIcon className={className} />
    case 'ProfilePlaceholder':
      return <ProfilePlaceholder className={className} />
    case 'ImageDescCard':
      return <ImageDescCardIcon className={className} />
    case 'ImageCardwithoutButton':
      return <ImageCardIcon className={className} />
    case 'Links':
      return <LinkIcon className={className} />
    case 'TextLink':
      return <TextLinkIcon className={className} />
    case 'ArrowLink':
      return <ArrowLinkIcon className={className} />
    case 'Button':
      return <ButtonIcon className={className} />
    case 'MultiButton':
      return <ButtonIcon className={className} />
    case 'Slider':
      return <SliderIcon className={className} />
    case 'FlexBox':
      return <FlexBoxIcon className={className} />
    case 'Accordion':
      return <AccordianIcon className={className} />
    case 'ImageAccordion':
      return <ImageAccordionIcon className={className} />
    case 'NormalAccordion':
      return <TextAccordionIcon className={className} />
    case 'Lists':
      return <ListIcon className={className} />
    case 'BasicList':
      return <BasicListIcon className={className} />
    case 'BlueBasicList':
      return <BasicListIcon className={className} />
    case 'NumberedList':
      return <NumberedListIcon className={className} />
    case 'BulletedList':
      return <BulletedListIcon className={className} />
    case 'PublicationList':
      return <PublicationListIcon className={className} />
    case 'FacultyList':
      return <FacultyList className={className} />
    case 'AlumniList':
      return <AlumniList className={className} />
    case 'StudentList':
      return <StudentList className={className} />
    case 'NoticeList':
      return <NoticeList className={className} />
    case 'Carousel':
      return <CarouselIcon className={className} />
    case 'Iframe':
      return <IframeIcon className={className} />
    case 'TitleBar':
      return <TitleBarIcon className={className} />
    case 'Table':
      return <TableIcon className={className} />
    case 'Image':
      return <ImageComponentIcon className={className} />
    case 'Gallery':
      return <GalleryIcon className={className} />
    default:
      return null
  }
}

export default function ComponentPalette (props) {
  const [open, setOpen] = React.useState({})
  const [activeButtons, setActiveButtons] = React.useState([])
  const [anchorEl, setAnchorEl] = React.useState(null)
  const classes = useStyles()
  const editStore = useSelector(state => state.edit)
  const dispatch = useDispatch()

  React.useEffect(() => {
    const activeKeyword = props.activeKeyword ? props.activeKeyword : 'active'
    const active = getActive(props.componentLabel, activeKeyword)
    if (active !== null) {
      setActiveButtons(active)
    }
  }, [props])
  React.useEffect(() => {}, [activeButtons])

  const onClick = (e, entry) => {
    if (entry[1].types) {
      const newOpen = open
      newOpen[entry[0]] = true
      setOpen({ ...newOpen })
      setAnchorEl(e.currentTarget)
    } else {
      if (props.addComponent !== undefined) props.addComponent(entry)
      else addComponent(entry)
    }
  }
  const addComponent = entry => {
    const newJson = addChildComponentJSON(
      editStore.activeComponentId,
      entry[1].dummy_json,
      editStore.pageJson
    )
    dispatch(
      setPageJson(props.pageId, newJson, () => {})
    )
  }
  return (
    <Box display='flex' alignItems='center'>
      <StyledTypographyLight
        style={{
          marginLeft: '10px',
          marginRight: '23px',
          fontSize: '1.125rem',
          fontWeight: '400'
        }}
      >
        Content:
      </StyledTypographyLight>
      <Box className={classes.componentPalette}>
        {Object.entries(components).map((entry, index) => (
          <Box key={entry.key}>
            <IconButton
              className={clsx({
                [classes.paletteButtonOpen]: open[entry[0]],
                [classes.paletteButton]: !open[entry[0]],
                [classes.paletteDisplayNone]: !ICON_LIST.includes(entry[0]),
                [classes.palettedDisabled]: !activeButtons.includes(entry[0])
              })}
              onClick={e => onClick(e, entry)}
              disabled={!activeButtons.includes(entry[0])}
            >
              <GetIcon
                open={open[entry[0]] ? open[entry[0]] : false}
                component={entry[0]}
              />
            </IconButton>
            {entry[1].types && (
              <StyledMenu
                anchorEl={anchorEl}
                getContentAnchorEl={null}
                open={open[entry[0]] ? open[entry[0]] : false}
                onClose={() => {
                  const newOpen = open
                  newOpen[entry[0]] = false
                  setOpen({ ...newOpen })
                }}
                onKeyDown={e => e.stopPropagation()}
              >
                {Object.entries(entry[1].types).map(childEntry => (
                  <MenuItem
                    key={childEntry.key}
                    disableRipple
                    onClick={e => {
                      onClick(e, childEntry)
                    }}
                    disabled={!activeButtons.includes(childEntry[0])}
                    className={classes.menuItem}
                  >
                    <ListItemIcon>
                      <GetIcon component={childEntry[0]} />
                    </ListItemIcon>
                    <ListItemText>{childEntry[0]}</ListItemText>
                  </MenuItem>
                ))}
              </StyledMenu>
            )}
          </Box>
        ))}
      </Box>
    </Box>
  )
}
