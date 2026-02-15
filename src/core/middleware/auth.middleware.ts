import { createMiddleware } from 'hono/factory'
import { verifyToken } from '~/core/utils/jwt.util.js'

export const authMiddleware = createMiddleware(async (c, next) => {
  try {
    const authHeader = c.req.header('Authorization')

    if (!authHeader) {
      return c.json({ status: 0, info: 'Missing authentication token' }, 401)
    }

    const [scheme, token] = authHeader.split(' ')
    if (scheme !== 'Bearer' || !token) {
      return c.json({ status: 0, info: 'Invalid authentication format' }, 401)
    }

    const payload = await verifyToken(token)

    c.set('user', payload)
    c.set('userId', payload.userId)

    await next()
  } catch (error) {
    console.error('JWT verification failed:', error)
    return c.json({ status: 0, info: 'Authentication failed, please login again' }, 401)
  }
})

export const optionalAuthMiddleware = createMiddleware(async (c, next) => {
  const authHeader = c.req.header('Authorization')

  if (authHeader) {
    try {
      const [scheme, token] = authHeader.split(' ')
      if (scheme === 'Bearer' && token) {
        const payload = await verifyToken(token)
        c.set('user', payload)
        c.set('userId', payload.userId)
      }
    } catch (error) {
      console.warn('Optional authentication failed:', error)
    }
  }

  await next()
})

export const getCurrentUser = (c: any) => {
  return c.get('user') || null
}

export const getCurrentUserId = (c: any) => {
  return c.get('userId') || null
}
