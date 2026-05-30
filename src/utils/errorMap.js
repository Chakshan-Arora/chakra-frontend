export const ERROR_MESSAGES = {
  400: "Bad Request: Please check your input and try again.",
  401: "Unauthorized: Your session has expired, please log in again.",
  403: "Forbidden: You do not have permission to perform this action.",
  404: "Not Found: The requested resource could not be found.",
  408: "Request Timeout: The server took too long to respond.",
  500: "Internal Server Error: Something went wrong on our end.",
  502: "Bad Gateway: The server received an invalid response.",
  503: "Service Unavailable: The server is currently unable to handle the request.",

  "DEFAULT": "An unexpected error occurred. Please try again."
}

export const getErrorMessage = (error) => {
  const data = error.response && error.response.data

  if (data) {
    if (data.msg && typeof data.msg === 'string' && data.msg.trim() !== '') {
      return data.msg.trim()
    }
    // Field-level validation dict (DRF serializer errors: {"field": ["msg", ...]})
    if (typeof data === 'object' && !Array.isArray(data)) {
      const validationErrors = []
      for (const key in data) {
        const errs = data[key]
        if (Array.isArray(errs)) {
          errs.forEach(err => validationErrors.push(`${key}: ${err}`))
        } else if (typeof errs === 'string') {
          validationErrors.push(`${key}: ${errs}`)
        }
      }
      if (validationErrors.length > 0) {
        return validationErrors.join(' | ')
      }
    }
  }

  const status = error.response?.status
  if (status && ERROR_MESSAGES[status]) {
    return ERROR_MESSAGES[status]
  }

  return ERROR_MESSAGES["DEFAULT"]
}
