import { createMiddleware } from 'hono/factory'
import config from '~/config/adapter.js'
import { useRedis } from '~/core/plugins/redis.js'
import { usePostgres } from '~/core/plugins/postgres.js'
import { usePino } from '~/core/plugins/pino.js'

export const loadConfig = createMiddleware(async (c, next) => {
  if (config.redis && config.redis.enable) {
    const redis = useRedis(config.redis.options)
    c.set('redis', redis)
  }

  if (config.db && config.db.enable) {
    const db = usePostgres(config.db.postgres.url!)
    c.set('db', db)
  }

  if (config.pino && config.pino.enable) {
    const pinoLogger = usePino()
    c.set('pino', pinoLogger)
  }

  await next()
})
