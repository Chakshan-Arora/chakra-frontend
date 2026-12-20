import Login from '../src/components/Login'
import { useSelector, shallowEqual, useDispatch } from 'react-redux'
import React from 'react'
import Router from 'next/router'
import PromiseAction from '../redux/actions/Login/promiseAction'
import { takeLoginCode } from '../src/utils/loginState'

// The app remounts pages once after hydration; a callback URL must be handled only once,
// or the second run (state already used) checks the session and races the code exchange.
let handledCallback = null

export default function Authenticate (props) {
  const { loggedIn } = useSelector(
    state => ({
      loggedIn: state.login.loggedIn
    }),
    shallowEqual
  )

  const loginUser = () => {
    const search = window.location.search
    if (new URLSearchParams(search).has('code')) {
      if (search === handledCallback) return
      handledCallback = search
    }
    const callback = takeLoginCode()
    if (callback) {
      dispatch(PromiseAction(callback.code, callback.state))
    } else {
      dispatch(PromiseAction(null))
    }
  }
  const dispatch = useDispatch()

  React.useEffect(() => {
    loginUser()
    // dispatch(PromiseAction())
  }, [])

  React.useEffect(() => {
    if (loggedIn === true) {
      Router.push('/home')
    }
  }, [loggedIn])

  return <Login />
}
