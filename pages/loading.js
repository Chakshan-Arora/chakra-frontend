import React from 'react'
import AuthCodeCreator from '../redux/actions/Login/authAction'
import { useSelector, useDispatch, shallowEqual } from 'react-redux'
import PromiseAction from '../redux/actions/Login/promiseAction'
import LoadingComponent from '../src/components/common/Loading'
import Router from 'next/router'
import { takeLoginCode } from '../src/utils/loginState'

// The app remounts pages once after hydration, so each callback URL is handled only once.
let handledSearch = null

export default function Loading(props) {
  const loggedIn = useSelector(state => state.login.loggedIn, shallowEqual)
  const dispatch = useDispatch()

  React.useEffect(() => {
    if (window.location.search === handledSearch) return
    handledSearch = window.location.search
    dispatch(AuthCodeCreator)
    const callback = takeLoginCode()
    if (callback) {
      dispatch(PromiseAction(callback.code, callback.state))
    } else {
      Router.replace('/login')
    }
  }, [dispatch])

  React.useEffect(() => {
    if (loggedIn === true) {
      Router.push('/')
    }
  }, [loggedIn])

  return <LoadingComponent />
}
