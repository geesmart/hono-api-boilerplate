import { Hono } from 'hono'
import { zValidateJson } from '~/core/helper/zod.helper.js'
import { authMiddleware, getCurrentUserId } from '~/core/middleware/auth.middleware.js'
import { RegisterUserSchema, LoginUserSchema } from './user.schema.js'
import * as userService from './user.service.js'

const userController = new Hono()
  .post('/register', zValidateJson(RegisterUserSchema), async (c) => {
    const db = c.get('db')
    const body = c.req.valid('json')

    const user = await userService.register(db, body)

    return c.success({
      id: user.id,
      email: user.email,
      nickname: user.nickname,
      createdAt: user.createdAt,
    })
  })
  .post('/login', zValidateJson(LoginUserSchema), async (c) => {
    const db = c.get('db')
    const { email, password } = c.req.valid('json')

    const { user, token } = await userService.login(db, email, password)

    return c.success({
      user: {
        id: user.id,
        email: user.email,
        nickname: user.nickname,
      },
      token,
    })
  })
  .get('/profile', authMiddleware, async (c) => {
    const db = c.get('db')
    const userId = getCurrentUserId(c)

    if (!userId) {
      return c.fail('User not authenticated', 401)
    }

    const user = await userService.getProfile(db, userId)

    return c.success({
      id: user.id,
      email: user.email,
      nickname: user.nickname,
      avatar: user.avatar,
      createdAt: user.createdAt,
    })
  })
  .get('/health', async (c) => {
    return c.success({ status: 'ok', timestamp: new Date().toISOString() })
  })

export default userController
