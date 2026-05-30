import { Snackbar } from '@material-ui/core'
import React, { createContext, useContext, useState } from 'react'
import MuiAlert from '@material-ui/lab/Alert'

const vertical = 'top'
const horizontal = 'center'

const ToastContext = createContext({
  generateToast: () => {}
})

const ToastProvider = ({ children }) => {
  const [showToast, setShowToast] = useState(false)
  const [type, setType] = useState('')
  const [message, setMessage] = useState('')
  const [timeout, setTimeout] = useState(3000)

  const generateToast = (type, message, timeout = 3000) => {
    setShowToast(true)
    setType(type)
    setMessage(message)
    setTimeout(timeout)
  }

  React.useEffect(() => {
    const handleApiError = (event) => {
      const msg = event.detail?.message || "Something went wrong"
      const duration = msg.length > 60 ? 7000 : 3000
      generateToast('error', msg, duration)
    }
    window.addEventListener('API_ERROR', handleApiError)
    
    return () => {
      window.removeEventListener('API_ERROR', handleApiError)
    }
  }, [])

  return (
    <>
      <ToastContext.Provider value={{ generateToast: generateToast }}>
        <Snackbar
          anchorOrigin={{ vertical, horizontal }}
          open={showToast}
          autoHideDuration={timeout}
          onClose={() => setShowToast(false)}
        >
          <MuiAlert
            onClose={() => setShowToast(false)}
            severity={type}
            elevation={6}
            variant='filled'
          >
            {message}
          </MuiAlert>
        </Snackbar>
        {children}
      </ToastContext.Provider>
    </>
  )
}
export default ToastProvider

export const useToast = () => {
  const { generateToast } = useContext(ToastContext)
  return { generateToast }
}
