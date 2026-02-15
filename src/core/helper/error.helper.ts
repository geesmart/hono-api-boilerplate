import { BizException } from '~/core/lib/biz.exception.js'
import type { Context } from 'hono'

export const errorHandler = (err: BizException | Error, c: Context) => {
  if (err instanceof BizException) {
    return c.json({
      status: err.code,
      info: err.message,
      stack: process.env.NODE_ENV === 'development' ? err.stack?.split('\n') : undefined,
    })
  }

  return c.json(
    {
      status: 0,
      info: err.message || 'Internal Server Error',
      stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    },
    500,
  )
}
