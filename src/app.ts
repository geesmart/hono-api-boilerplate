import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'
import { responseMiddleware } from '~/core/middleware/response.middleware.js'
import { loadConfig } from '~/core/middleware/load-config.js'
import { errorHandler } from '~/core/helper/error.helper.js'
import { contextStorage } from 'hono/context-storage'
import { routes } from '~/routes.js'

export const createApp = () => {
  return new Hono()
    .use('*', contextStorage())
    .use('*', loadConfig)
    .use('*', cors())
    .use('*', logger())
    .use('*', responseMiddleware)
    .route('/api', routes)
    .onError(errorHandler)
}
