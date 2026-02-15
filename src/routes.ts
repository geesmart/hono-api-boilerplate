import { Hono } from 'hono'
import userController from '~/modules/user/user.controller.js'

export const routes = new Hono()
  .route('/users', userController)
