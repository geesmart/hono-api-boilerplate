import type { Config } from 'drizzle-kit'

export default {
  schema: './src/core/db/schema.ts',
  out: './db/pgsql',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
} satisfies Config
