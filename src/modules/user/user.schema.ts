import { z } from 'zod'

export const RegisterUserSchema = z.object({
  nickname: z.string().min(2, 'Nickname must be at least 2 characters').max(50, 'Nickname must be at most 50 characters'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters').max(100, 'Password must be at most 100 characters'),
})

export const LoginUserSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password cannot be empty'),
})

export const UpdateUserSchema = z.object({
  nickname: z.string().min(2, 'Nickname must be at least 2 characters').max(50, 'Nickname must be at most 50 characters').optional(),
  avatar: z.string().url('Please enter a valid avatar URL').optional(),
}).refine(data => Object.keys(data).length > 0, {
  message: 'At least one field must be updated',
})

export type RegisterUser = z.infer<typeof RegisterUserSchema>
export type LoginUser = z.infer<typeof LoginUserSchema>
export type UpdateUser = z.infer<typeof UpdateUserSchema>
