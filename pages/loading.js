import React from 'react'
import AuthCodeCreator from '../redux/actions/Login/authAction'
import { useSelector, useDispatch, shallowEqual } from 'react-redux'
import PromiseAction from '../redux/actions/Login/promiseAction'
import LoadingComponent from '../src/components/common/Loading'
import { useRouter } from 'next/router'
import Alert from '@material-ui/lab/Alert'
import Button from '@material-ui/core/Button'
import { Box } from '@material-ui/core'

export default function Loading(props) {
  const { loggedIn, loginError } = useSelector(state => ({
    loggedIn: state.login.loggedIn,
    loginError: state.login.loginError
  }), shallowEqual)
  const Router = useRouter()
  const dispatch = useDispatch()

  React.useEffect(() => {
    if (!loginError) {
      const queryParams = new URLSearchParams(window.location.search)
      const code = queryParams.get('code')
      dispatch(AuthCodeCreator)
      if (code) {
        dispatch(PromiseAction(code))
      }
    }
  }, [dispatch, loginError])

  React.useEffect(() => {
    if (loggedIn === true) {
      Router.push('/')
    }
  }, [loggedIn])

  if (loginError) {
    return (
      <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" height="100vh">
        <Alert severity="error" style={{ marginBottom: '1rem' }}>
          Login failed. Please try again.
        </Alert>
        <Button variant="contained" color="primary" onClick={() => Router.push('/login')}>
          Back to Login
        </Button>
      </Box>
    )
  }

  return <LoadingComponent />
}
