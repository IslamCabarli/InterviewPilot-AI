import { api, ensureCsrfCookie } from '../lib/axios'
import type { LoginInput, RegisterInput } from '../lib/validation'

export interface User {
  id: number
  name: string
  email: string
  email_verified_at?: string | null
  roles?: string[]
}

interface AuthResponse {
  user: User
  token?: string
}

interface MessageResponse {
  message: string
}

export const registerRequest = async (data: RegisterInput): Promise<AuthResponse> => {
  await ensureCsrfCookie()
  const res = await api.post<AuthResponse>('/auth/register', data)
  return res.data
}

export const loginRequest = async (data: LoginInput): Promise<AuthResponse> => {
  await ensureCsrfCookie()
  const res = await api.post<AuthResponse>('/auth/login', data)
  return res.data
}

export const logoutRequest = async (): Promise<void> => {
  await api.post('/auth/logout')
}

export const logoutAllRequest = async (): Promise<MessageResponse> => {
  const res = await api.post<MessageResponse>('/auth/logout-all')
  return res.data
}

export const getMeRequest = async (): Promise<User> => {
  const res = await api.get<User>('/auth/me')
  return res.data
}

export const forgotPasswordRequest = async (email: string): Promise<MessageResponse> => {
  await ensureCsrfCookie()
  const res = await api.post<MessageResponse>('/auth/forgot-password', { email })
  return res.data
}

export const resetPasswordRequest = async (data: {
  token: string
  email: string
  password: string
  password_confirmation: string
}): Promise<MessageResponse> => {
  await ensureCsrfCookie()
  const res = await api.post<MessageResponse>('/auth/reset-password', data)
  return res.data
}

export const resendVerificationRequest = async (): Promise<MessageResponse> => {
  const res = await api.post<MessageResponse>('/auth/email/verification-notification')
  return res.data
}

export const deleteAccountRequest = async (password: string): Promise<MessageResponse> => {
  const res = await api.delete<MessageResponse>('/auth/account', { data: { password } })
  return res.data
}
