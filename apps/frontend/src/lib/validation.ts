import { z } from 'zod'
import type { PublicLocale } from '../data/landingContent'
import { PUBLIC_TRANSLATIONS } from '../i18n/publicTranslations'

export function createStrongPasswordSchema(locale: PublicLocale = 'az') {
  const v = PUBLIC_TRANSLATIONS[locale].auth.validation
  return z
    .string()
    .min(8, v.passwordMin)
    .regex(/[A-Z]/, v.passwordUpper)
    .regex(/[a-z]/, v.passwordLower)
    .regex(/[0-9]/, v.passwordDigit)
    .regex(/[^A-Za-z0-9]/, v.passwordSpecial)
}

export function createRegisterSchema(locale: PublicLocale = 'az') {
  const v = PUBLIC_TRANSLATIONS[locale].auth.validation
  return z
    .object({
      name: z.string().trim().min(2, v.nameMin),
      email: z.string().trim().email(v.invalidEmail),
      password: createStrongPasswordSchema(locale),
      password_confirmation: z.string().min(1, v.confirmPasswordRequired),
    })
    .refine((data) => data.password === data.password_confirmation, {
      message: v.passwordsMismatch,
      path: ['password_confirmation'],
    })
}

export function createResetPasswordSchema(locale: PublicLocale = 'az') {
  const v = PUBLIC_TRANSLATIONS[locale].auth.validation
  return z
    .object({
      email: z.string().trim().email(v.invalidEmail),
      password: createStrongPasswordSchema(locale),
      password_confirmation: z.string().min(1, v.confirmPasswordRequired),
    })
    .refine((data) => data.password === data.password_confirmation, {
      message: v.passwordsMismatch,
      path: ['password_confirmation'],
    })
}

export function createLoginSchema(locale: PublicLocale = 'az') {
  const v = PUBLIC_TRANSLATIONS[locale].auth.validation
  return z.object({
    email: z.string().trim().email(v.invalidEmail),
    password: z.string().min(1, v.passwordRequired),
  })
}

export const strongPasswordSchema = createStrongPasswordSchema('az')
export const registerSchema = createRegisterSchema('az')
export const resetPasswordSchema = createResetPasswordSchema('az')
export const loginSchema = createLoginSchema('az')

export type RegisterInput = z.infer<typeof registerSchema>
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>
export type LoginInput = z.infer<typeof loginSchema>