import { FormControl, TextField, CircularProgress } from '@material-ui/core'
import { Autocomplete } from '@material-ui/lab'
import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { getAllNodes } from '../../../../redux/actions/Home'
import useStyles from './index.css'

const NodeSearch = ({ setSelectedNode, selectedNode }) => {
  const [nodes, setNodes] = useState([]) 
  const dispatch = useDispatch()
  const styles = useStyles()
  const [defaultSelectedNode,setDefaultSelectedNode]=React.useState({})
  const [loading, setLoading] = useState(false)
  
  useEffect(() => {
    setLoading(true)
    dispatch(
      getAllNodes(res => {
        setLoading(false)
        if (res.status === 200) {
          setNodes(res.data)
          if (selectedNode) {
            const currentNode = res.data.find(obj => obj.id == selectedNode.substring(1))
            setDefaultSelectedNode(currentNode)
            setSelectedNode(currentNode?.id)
          } else {
            setDefaultSelectedNode(null)
          }
        }
      })
    )
  }, [dispatch])

  const handleChangeParentNode = (event, value) => {
    if (value && value.id) {
      setSelectedNode(value.id)
    } else {
      setSelectedNode('')
    }
  }
  return (
    <FormControl
        className={styles.textfieldControl}
      size='medium'
      variant='outlined'
      required
    >
      {nodes && nodes.length > 0 && (
        <Autocomplete
        defaultValue={defaultSelectedNode}
            className={styles.textfieldInput}
          options={nodes}
          getOptionLabel={option => option.path}
          renderInput={params => (
            <TextField
              {...params}
              className={styles.textfieldInput}
              margin='dense'
              size='medium'
              label='Folder'
              variant='outlined'
              InputProps={{
                ...params.InputProps,
                endAdornment: (
                  <React.Fragment>
                    {loading ? <CircularProgress color="inherit" size={20} /> : null}
                    {params.InputProps.endAdornment}
                  </React.Fragment>
                ),
              }}
            />
          )}
          onChange={handleChangeParentNode}
        />
      )}
    </FormControl>
  )
}

export default NodeSearch
