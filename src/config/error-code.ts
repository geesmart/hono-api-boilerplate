export const ErrorCode = {
  SERVER_ERROR: {
    code: 10000,
    message: 'Server error',
  },
  INVALID_REQUEST: {
    code: 10001,
    message: 'Invalid request',
  },
  FORBIDDEN: {
    code: 10002,
    message: 'Forbidden',
  },
  UNAUTHORIZED: {
    code: 10003,
    message: 'Unauthorized',
  },
  USER_NOT_FOUND: {
    code: 20001,
    message: 'User not found',
  },
  USER_ALREADY_EXISTS: {
    code: 20002,
    message: 'User already exists',
  },
  INVALID_PASSWORD: {
    code: 20003,
    message: 'Invalid password',
  },
}
