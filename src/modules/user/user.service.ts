import { eq } from 'drizzle-orm'
import { users, type User, type NewUser } from '~/core/db/schema.js'
import { BizException } from '~/core/lib/biz.exception.js'
import { ErrorCode } from '~/config/error-code.js'
import { hashPassword, comparePassword } from '~/core/utils/password.util.js'
import { generateToken, type JwtPayload } from '~/core/utils/jwt.util.js'

export const findByEmail = async (db: any, email: string): Promise<User | undefined> => {
  const result = await db.select().from(users).where(eq(users.email, email)).limit(1)
  return result[0]
}

export const findById = async (db: any, id: number): Promise<User | undefined> => {
  const result = await db.select().from(users).where(eq(users.id, id)).limit(1)
  return result[0]
}

export const register = async (db: any, data: NewUser): Promise<User> => {
  const existingUser = await findByEmail(db, data.email)

  if (existingUser) {
    throw new BizException(ErrorCode.USER_ALREADY_EXISTS)
  }

  const hashedPassword = await hashPassword(data.password)

  const result = await db.insert(users).values({
    ...data,
    password: hashedPassword,
  }).returning()

  return result[0]
}

export const login = async (db: any, email: string, password: string): Promise<{ user: User; token: string }> => {
  const user = await findByEmail(db, email)

  if (!user) {
    throw new BizException(ErrorCode.USER_NOT_FOUND)
  }

  const isValidPassword = await comparePassword(password, user.password)

  if (!isValidPassword) {
    throw new BizException(ErrorCode.INVALID_PASSWORD)
  }

  const payload: JwtPayload = {
    userId: user.id,
    email: user.email,
  }

  const token = await generateToken(payload)

  return { user, token }
}

export const getProfile = async (db: any, userId: number): Promise<User> => {
  const user = await findById(db, userId)

  if (!user) {
    throw new BizException(ErrorCode.USER_NOT_FOUND)
  }

  return user
}
