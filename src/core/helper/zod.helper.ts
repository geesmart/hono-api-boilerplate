import { zValidator } from '@hono/zod-validator'
import { z, ZodSchema } from 'zod'

export type ZodValidationTarget = 'json' | 'query' | 'param' | 'form' | 'header'

export const validator = <T extends ZodSchema>(
  target: ZodValidationTarget,
  schema: ZodSchema,
  customMessage?: string,
) =>
  zValidator(target, schema, (result, c) => {
    if (!result.success) {
      const errorMessage = customMessage || 'Validation failed'
      const fieldErrors = result.error.flatten().fieldErrors
      return c.json({
        status: 10001,
        info: errorMessage,
        meta: fieldErrors,
      })
    }
  })

export const zValidateJson = <T extends ZodSchema>(schema: T) => {
  return zValidator('json', schema, (result, c) => {
    if (!result.success) {
      return c.json(
        {
          status: 10001,
          info: result.error.errors[0]?.message || 'Parameter error',
        },
        400,
      )
    }
  })
}

export const validateJson = <T extends ZodSchema>(
  schema: z.Schema<T>,
  customMessage?: string,
) => validator<T>('json', schema, customMessage)

export const validateQuery = <T extends ZodSchema>(
  schema: z.Schema<T>,
  customMessage?: string,
) => validator<T>('query', schema, customMessage)

export const validateParam = <T extends ZodSchema>(
  schema: z.Schema<T>,
  customMessage?: string,
) => validator<T>('param', schema, customMessage)

export const validateForm = <T extends ZodSchema>(
  schema: z.Schema<T>,
  customMessage?: string,
) => validator<T>('form', schema, customMessage)

export const validateHeader = <T extends ZodSchema>(
  schema: z.Schema<T>,
  customMessage?: string,
) => validator<T>('header', schema, customMessage)
