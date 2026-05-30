import * as React from 'react'
import useStyles from './ChakraComponent.module.css'
import {
  TextEditField,
  FormHeader,
  DropdownWithCaptionField
} from './editFormFields'

import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { SaveButtonGroup } from './saveButtonGroup'
import { bulletedIconList } from './icon'

import { setPageJson } from '../../../../redux/actions/Edit'
import { addChildComponentJSON } from './utils'
import { StyledTypographyLight } from '../../../../styles/typography.module.css'

export function ListEditForm (props) {
  const [data, setData] = React.useState({})
  const editStore = useSelector(state => state.edit)
  const classes = useStyles()
  const dispatch = useDispatch()

  const menu = [
    { value: 'BasicList', key: '1', label: 'Basic List' },
    { value: 'BlueBasicList', key: '2', label: 'Blue Basic List' }
  ]

  React.useEffect(() => {
    setData({
      ...props.data
    })
  }, [])

  const onChange = e => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    })
  }

  const onListItemSelect = e => {
    let newChildJson = {}
    switch (e.target.value) {
      case 'ListItem':
        newChildJson = {
          label: 'ListItem',
          innerText: '',
          children: [
            { label: 'TypographyText', innerText: '', type: 'sub-heading' },
            { label: 'TypographyText', innerText: '', type: 'intro-text' }
          ]
        }
        break
      case 'EventItem':
        newChildJson = {
          label: 'EventItem',
          innerText: '',
          link: '#',
          day: '',
          month: '',
          children: [
            {
              label: 'Info',
              innerText: '',
              children: [
                {
                  label: 'TypographyText',
                  innerText: '',
                  type: 'sub-heading'
                },
                {
                  label: 'TypographyText',
                  innerText: '',
                  type: 'one-liner-captions'
                }
              ]
            }
          ]
        }
        break
    }

    const newJson = addChildComponentJSON(
      editStore.activeComponentId,
      newChildJson,
      editStore.pageJson
    )
    dispatch(
      setPageJson(props.pageId, newJson, () => {})
    )
  }

  React.useEffect(() => {
    setData({
      ...props.data
    })
  }, [props.data, editStore])

  const listItemMenu = [
    { value: 'EventItem', key: 'EventItem', label: 'Event Item' },
    { value: 'ListItem', key: 'ListItem', label: 'Basic List Item' }
  ]

  return (
    <>
      <div className={classes.typeSelectHeader}>
        <FormHeader title='List' description='Different lists are suited for different purposes. A bulleted list can be used to add important links.' />
      </div>
      {data.label && (
        <DropdownWithCaptionField
          name='label'
          onChange={onChange}
          fieldName='List select'
          menu={menu}
          value={data.label}
        />
      )}
      {(data.children === undefined || data.children.length === 0) && (
        <DropdownWithCaptionField
          name='label'
          onChange={onListItemSelect}
          fieldName='List Item select'
          menu={listItemMenu}
          value={data.children ? data.children[0].label : ''}
        />
      )}
      {data.children && data.children.length > 0 && (
        <StyledTypographyLight>
          To add another {data.children[0].label} use Save and Add another Item
          in a child item
        </StyledTypographyLight>
      )}
      <SaveButtonGroup
        dispatch={dispatch}
        pageId={props.pageId}
        activeComponentId={editStore.activeComponentId}
        data={data}
        pageJson={editStore.pageJson}
      />
    </>
  )
}

export function BulletedListEditForm (props) {
  const [data, setData] = React.useState({})
  const editStore = useSelector(state => state.edit)
  const classes = useStyles()
  const dispatch = useDispatch()
  React.useEffect(() => {
    setData({
      ...props.data
    })
  }, [])

  const onChange = e => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    })
  }

  React.useEffect(() => {
    setData({
      ...props.data
    })
  }, [props.data, editStore])

  return (
    <>
      <div className={classes.typeSelectHeader}>
        <FormHeader title='List' description='Different lists are suited for different purposes. A bulleted list can be used to add important links.' />
      </div>
      {data['data-icon'] && (
        <DropdownWithCaptionField
          name='data-icon'
          onChange={onChange}
          fieldName='Option select'
          menu={bulletedIconList}
          value={data['data-icon']}
        />
      )}
      <SaveButtonGroup
        dispatch={dispatch}
        pageId={props.pageId}
        activeComponentId={editStore.activeComponentId}
        data={data}
        pageJson={editStore.pageJson}
      />
    </>
  )
}

export function ListItemEditForm (props) {
  const classes = useStyles()

  const [data, setData] = useState(props.data)
  const editStore = useSelector(state => state.edit)

  const onChangeDesc = e => {
    const newData = data
    newData.children[1].innerText = e.target.value
    setData({ ...newData })
  }

  const onChangeTitle = e => {
    const newData = data
    newData.children[0].innerText = e.target.value
    setData({ ...newData })
  }

  const onChangeLink = e => {
    const newData = data
    newData.link = e.target.value
    setData({ ...newData })
  }

  React.useEffect(() => {
    if (props.data.children && props.data.children[0].label === 'Content') {
      setData({
        ...props.data.children[0]
      })
    } else {
      setData({
        ...props.data
      })
    }
  }, [])

  React.useEffect(() => {
    if (props.data.children && props.data.children[0].label === 'Content') {
      setData({
        ...props.data.children[0]
      })
    } else {
      setData({
        ...props.data
      })
    }
  }, [props.data, editStore])
  const dispatch = useDispatch()

  return (
    <>
      <div className={classes.typeSelectHeader}>
        <div>
          <FormHeader title='List Item' description='One pointer within a list is a list item.' />
        </div>
      </div>
      {data.children && (
        <>
          <TextEditField
            name='title'
            onChange={onChangeTitle}
            fieldName='Title'
            size='small'
            rows={1}
            value={data.children[0].innerText ? data.children[0].innerText : ''}
          />
          <TextEditField
            name='link'
            onChange={onChangeLink}
            fieldName='Link'
            size='small'
            rows={1}
            value={data.link ? data.link : ''}
          />
          {data.children[1] && data.children[1] !== undefined && (
            <TextEditField
              name='description'
              onChange={onChangeDesc}
              fieldName='Description'
              size='normal'
              rows={1}
              value={
                data.children[1].innerText ? data.children[1].innerText : ''
              }
            />
          )}
        </>
      )}

      <SaveButtonGroup
        dispatch={dispatch}
        pageId={props.pageId}
        activeComponentId={editStore.activeComponentId}
        data={
          props.data.children && props.data.children[0].label === 'Content'
            ? {
                label: 'ListItem',
                id: props.data.id,
                innerText: '',
                link: data.link,
                children: [{ ...data }]
              }
            : data
        }
        pageJson={editStore.pageJson}
      />
    </>
  )
}

export function NoticeItemEditForm (props) {
  const classes = useStyles()
  const [data, setData] = useState(props.data)
  const editStore = useSelector(state => state.edit)

  const onChange = e => {
    const newData = data
    newData.children[1].innerText = e.target.value
    setData({
      ...newData
    })
  }
  const onNoticeTitleChange = e => {
    const newData = data
    newData.children[0].children[0].innerText = e.target.value
    setData({
      ...newData
    })
  }
  const onNoticeDateChange = e => {
    const newData = data
    newData.children[0].children[1].innerText = e.target.value
    setData({
      ...newData
    })
  }

  React.useEffect(() => {
    setData({
      ...props.data
    })
  }, [props.data, editStore])

  const dispatch = useDispatch()

  return (
    <>
      <div className={classes.typeSelectHeader}>
        <FormHeader
          title='Noticeboard Item'
          description='Add tour notice item here. Dont forget to fill the title bar child!'
        />
      </div>

      <TextEditField
        fieldName='Notice Title'
        size='large'
        rows={3}
        value={
          data.children[0].children[0]
            ? data.children[0].children[0].innerText
            : ''
        }
        onChange={onNoticeTitleChange}
      />
      <TextEditField
        fieldName='Notice Date'
        size='large'
        rows={3}
        value={
          data.children[0].children[1]
            ? data.children[0].children[1].innerText
            : ''
        }
        onChange={onNoticeDateChange}
      />
      <TextEditField
        fieldName='Notice Description'
        size='large'
        rows={3}
        value={data.children[1] ? data.children[1].innerText : ''}
        onChange={onChange}
      />
      <SaveButtonGroup
        dispatch={dispatch}
        pageId={props.pageId}
        activeComponentId={editStore.activeComponentId}
        data={data}
        pageJson={editStore.pageJson}
      />
    </>
  )
}

export function EventItemEditForm (props) {
  const classes = useStyles()
  const [data, setData] = useState(props.data)
  const editStore = useSelector(state => state.edit)

  const onEventTitleChange = e => {
    const newData = data
    newData.children[0].children[0].innerText = e.target.value
    setData({
      ...newData
    })
  }
  const onEventDescChange = e => {
    const newData = data
    newData.children[0].children[1].innerText = e.target.value
    setData({
      ...newData
    })
  }

  const onEventDateOrLinkChange = e => {
    const newData = data
    newData[e.target.name] = e.target.value
    setData({
      ...newData
    })
  }

  React.useEffect(() => {
    setData({
      ...props.data
    })
  }, [props.data, editStore])

  const dispatch = useDispatch()

  return (
    <>
      <div className={classes.typeSelectHeader}>
        <FormHeader
          title='Event Item'
          description='Add your Event Item here!'
        />
      </div>

      <TextEditField
        fieldName='Event Title'
        size='large'
        rows={3}
        value={
          data.children[0].children[0]
            ? data.children[0].children[0].innerText
            : ''
        }
        onChange={onEventTitleChange}
      />
      <TextEditField
        fieldName='Event Description'
        size='large'
        rows={3}
        value={
          data.children[0].children[1]
            ? data.children[0].children[1].innerText
            : ''
        }
        onChange={onEventDescChange}
      />
      <TextEditField
        fieldName='Event Date'
        size='small'
        rows={1}
        name='day'
        value={data.day ? data.day : ''}
        onChange={onEventDateOrLinkChange}
      />
      <TextEditField
        fieldName='Event Month'
        size='small'
        rows={1}
        name='month'
        value={data.month ? data.month : ''}
        onChange={onEventDateOrLinkChange}
      />
      <TextEditField
        fieldName='Event Link'
        size='large'
        rows={1}
        name='link'
        value={data.link ? data.link : ''}
        onChange={onEventDateOrLinkChange}
      />
      <SaveButtonGroup
        dispatch={dispatch}
        pageId={props.pageId}
        activeComponentId={editStore.activeComponentId}
        data={data}
        pageJson={editStore.pageJson}
      />
    </>
  )
}

export function PublicationItemEditForm (props) {
  const classes = useStyles()
  const [data, setData] = useState(props.data)
  const editStore = useSelector(state => state.edit)

  const onISBNChange = e => {
    const newData = data
    newData.children[0].children[0].innerText = e.target.value
    setData({
      ...newData
    })
  }
  const onButtonTextChange = e => {
    const newData = data
    newData.children[0].children[1].innerText = e.target.value
    setData({
      ...newData
    })
  }
  const onAuthorChange = e => {
    const newData = data
    newData.children[1].innerText = e.target.value
    setData({
      ...newData
    })
  }
  const onTitleChange = e => {
    const newData = data
    newData.children[2].innerText = e.target.value
    setData({
      ...newData
    })
  }

  const onLinkChange = e => {
    const newData = data
    newData.children[0].children[1][e.target.name] = e.target.value
    setData({
      ...newData
    })
  }

  React.useEffect(() => {
    setData({
      ...props.data
    })
  }, [props.data, editStore])

  const dispatch = useDispatch()

  return (
    <>
      <div className={classes.typeSelectHeader}>
        <FormHeader
          title='Publication Item'
          description='Add your Publication here!'
        />
      </div>

      <TextEditField
        fieldName='ISBN Code'
        size='large'
        rows={3}
        value={
          data.children[0].children[0]
            ? data.children[0].children[0].innerText
            : ''
        }
        onChange={onISBNChange}
      />
      <TextEditField
        fieldName='Authors'
        size='large'
        rows={3}
        value={data.children[1] ? data.children[1].innerText : ''}
        onChange={onAuthorChange}
      />
      <TextEditField
        fieldName='Title'
        size='large'
        rows={3}
        value={data.children[2] ? data.children[2].innerText : ''}
        onChange={onTitleChange}
      />
      <TextEditField
        fieldName='Link Text'
        size='large'
        rows={1}
        value={
          data.children[0].children[1]
            ? data.children[0].children[1].innerText
            : ''
        }
        onChange={onButtonTextChange}
      />
      <TextEditField
        fieldName='Link'
        size='small'
        rows={1}
        name='link'
        value={
          data.children[0].children[1] ? data.children[0].children[1].link : ''
        }
        onChange={onLinkChange}
      />
      <SaveButtonGroup
        dispatch={dispatch}
        pageId={props.pageId}
        activeComponentId={editStore.activeComponentId}
        data={data}
        pageJson={editStore.pageJson}
      />
    </>
  )
}
