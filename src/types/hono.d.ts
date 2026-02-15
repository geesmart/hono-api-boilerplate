import type { Context as HonoContext } from 'hono'
import type { Redis } from 'ioredis'
import type { Database } from '~/core/plugins/postgres.js'
import type { PinoLogger } from '~/core/plugins/pino.js'
import type { JwtPayload } from '~/core/utils/jwt.util.js'

declare module 'hono' {
  interface Context {
    success: <T>(data: T) => Response
    fail: (info: string, status?: number) => Response
  }

  interface ContextVariableMap {
    redis: Redis | null
    db: Database | null
    pino: PinoLogger
    user: JwtPayload
    userId: number
  }
}
