import Redis, { type RedisOptions } from 'ioredis'

let redis: Redis | null = null

export const useRedis = (options: RedisOptions) => {
  if (redis) return redis

  redis = new Redis(options)

  redis.on('connect', () => {
    console.log('✅ Redis connected')
  })

  redis.on('error', (err) => {
    console.error('❌ Redis error:', err)
  })

  return redis
}

export type RedisClient = Redis
