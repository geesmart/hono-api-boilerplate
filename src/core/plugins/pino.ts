import pino from 'pino'

let logger: pino.Logger | null = null

export const usePino = () => {
  if (logger) return logger

  logger = pino({
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true,
        translateTime: 'SYS:standard',
        ignore: 'pid,hostname',
      },
    },
    level: process.env.LOG_LEVEL || 'info',
  })

  return logger
}

export type PinoLogger = pino.Logger
