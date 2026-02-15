import {
  pgTable,
  text,
  timestamp,
  serial,
  integer,
} from 'drizzle-orm/pg-core'

export const users = pgTable('users', {
  id: serial('id').primaryKey(),

  nickname: text('nickname').notNull(),

  email: text('email').notNull().unique(),

  password: text('password').notNull(),

  avatar: text('avatar'),

  phone: text('phone').unique(),

  status: integer('status').default(1).notNull(),

  createdAt: timestamp('created_at', {
    withTimezone: true,
    mode: 'date',
  })
    .defaultNow()
    .notNull(),

  updatedAt: timestamp('updated_at', {
    withTimezone: true,
    mode: 'date',
  })
    .defaultNow()
    .notNull(),
})

export type User = typeof users.$inferSelect
export type NewUser = typeof users.$inferInsert
