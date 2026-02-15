import { SignJWT, jwtVerify } from 'jose'
import config from '~/config/adapter.js'

export interface JwtPayload {
  userId: number
  email: string
  iat?: number
  exp?: number
}

const getSecretKey = () => {
  return new TextEncoder().encode(config.jwt.secret)
}

export const generateToken = async (payload: JwtPayload): Promise<string> => {
  const secret = getSecretKey()

  const token = await new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(config.jwt.expiresIn)
    .sign(secret)

  return token
}

export const verifyToken = async (token: string): Promise<JwtPayload> => {
  const secret = getSecretKey()

  const { payload } = await jwtVerify(token, secret)

  return payload as unknown as JwtPayload
}
