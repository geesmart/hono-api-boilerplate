import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import * as schema from '~/core/db/schema.js'

let db: ReturnType<typeof drizzle> | null = null

export const usePostgres = (url: string) => {
  if (db) return db

  const client = postgres(url, {
    max: 10,
    idle_timeout: 20,
    connect_timeout: 10,
  })

  db = drizzle(client, { schema })
  return db
}

export type Database = ReturnType<typeof drizzle<typeof schema>>
