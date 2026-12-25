import { z } from 'zod'

export const strongPasswordSchema = z
  .string()
  .min(8, 'Şifrə ən azı 8 simvol olmalıdır')
  .regex(/[A-Z]/, 'Şifrədə ən azı 1 böyük hərf olmalıdır')
  .regex(/[a-z]/, 'Şifrədə ən azı 1 kiçik hərf olmalıdır')
  .regex(/[0-9]/, 'Şifrədə ən azı 1 rəqəm olmalıdır')
  .regex(/[^A-Za-z0-9]/, 'Şifrədə ən azı 1 xüsusi simvol olmalıdır (məs. !@#$%)')

export const registerSchema = z
  .object({
    name: z.string().trim().min(2, 'Ad ən azı 2 simvol olmalıdır'),
    email: z.string().trim().email('Düzgün email daxil edin'),
    password: strongPasswordSchema,
    password_confirmation: z.string().min(1, 'Şifrəni təsdiqləyin'),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: 'Şifrələr uyğun gəlmir',
    path: ['password_confirmation'],
  })

export const resetPasswordSchema = z
  .object({
    email: z.string().trim().email('Düzgün email daxil edin'),
    password: strongPasswordSchema,
    password_confirmation: z.string().min(1, 'Şifrəni təsdiqləyin'),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: 'Şifrələr uyğun gəlmir',
    path: ['password_confirmation'],
  })

export const loginSchema = z.object({
  email: z.string().trim().email('Düzgün email daxil edin'),
  password: z.string().min(1, 'Şifrə tələb olunur'),
})

export type RegisterInput = z.infer<typeof registerSchema>
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>
export type LoginInput = z.infer<typeof loginSchema>