export default {
  db: {
    enable: true,
    type: 'postgres',
    postgres: {
      url: process.env.DATABASE_URL,
    },
  } as const,

  redis: {
    enable: false,
    options: {
      host: process.env.REDIS_HOST || 'localhost',
      port: parseInt(process.env.REDIS_PORT || '6379'),
      password: process.env.REDIS_PASSWORD,
      db: parseInt(process.env.REDIS_DB || '0'),
      maxRetriesPerRequest: 3,
    },
  } as const,

  pino: {
    enable: true,
  },

  jwt: {
    secret: process.env.JWT_SECRET || 'your-secret-key',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  } as const,
}
