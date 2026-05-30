// import { initState } from '../../initialState'
import { CODE_REQUESTED, CHECK_LOGIN, PROMISE, LOGOUT, LOGIN_FAILED } from '../../types'
const initState = {
  auth: false,
  loggedIn: undefined,
  user: {}
}

export default function LoginReducer (state = initState, action) {
  switch (action.type) {
    case CODE_REQUESTED:
      return {
        ...state,
        auth: true
      }
    case PROMISE:
      return {
        ...state,
        payload: action.payload
      }
    case CHECK_LOGIN:
      return {
        ...state,
        loggedIn: action.payload.log,
        user: action.payload.user
      }
    case LOGOUT:
      return {
        auth: false,
        loggedIn: false,
        user: {}
      }
    case LOGIN_FAILED:
      return {
        ...state,
        auth: false,
        loggedIn: false,
        loginError: true
      }

    default:
      return state
  }
}
