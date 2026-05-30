import getUser from '../../../src/utils/getUser'
import LoginActionCreator from './loginUserAction'
import { PROMISE } from '../../types'

const PromiseAction = code => {
  return dispatch => {
    const response = dispatch({
      type: PROMISE,
      payload: getUser(code)
    })
    response.payload
      .then(data => {
        if (data.log) dispatch(LoginActionCreator(data))
        else dispatch({ type: 'LOGIN_FAILED', payload: data })
      })
  }
}

export default PromiseAction
