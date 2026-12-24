import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  deleteAccountRequest,
  getMeRequest,
  loginRequest,
  logoutAllRequest,
  logoutRequest,
  registerRequest,
  resendVerificationRequest,
} from '../api/auth'
import { useAuthStore } from './authStore'
import { authKeys } from './queryKeys'

export function useCurrentUser() {
  const hasSession = useAuthStore((s) => s.hasSession)

  return useQuery({
    queryKey: authKeys.me,
    queryFn: getMeRequest,
    enabled: hasSession,
    staleTime: 5 * 60 * 1000,
    retry: false,
  })
}

export function useLogin() {
  const queryClient = useQueryClient()
  const markAuthenticated = useAuthStore((s) => s.markAuthenticated)

  return useMutation({
    mutationFn: loginRequest,
    onSuccess: (data) => {
      queryClient.removeQueries()
      markAuthenticated()
      queryClient.setQueryData(authKeys.me, data.user)
    },
  })
}

export function useRegister() {
  const queryClient = useQueryClient()
  const markAuthenticated = useAuthStore((s) => s.markAuthenticated)

  return useMutation({
    mutationFn: registerRequest,
    onSuccess: (data) => {
      queryClient.removeQueries()
      markAuthenticated()
      queryClient.setQueryData(authKeys.me, data.user)
    },
  })
}

export function useLogout() {
  const queryClient = useQueryClient()
  const clearSession = useAuthStore((s) => s.clearSession)

  return useMutation({
    mutationFn: logoutRequest,
    onSettled: () => {
      clearSession()
      queryClient.removeQueries()
    },
  })
}

export function useLogoutAll() {
  const queryClient = useQueryClient()
  const clearSession = useAuthStore((s) => s.clearSession)

  return useMutation({
    mutationFn: logoutAllRequest,
    onSettled: () => {
      clearSession()
      queryClient.removeQueries()
    },
  })
}

export function useResendVerification() {
  return useMutation({
    mutationFn: resendVerificationRequest,
  })
}

export function useDeleteAccount() {
  const queryClient = useQueryClient()
  const clearSession = useAuthStore((s) => s.clearSession)

  return useMutation({
    mutationFn: deleteAccountRequest,
    onSuccess: () => {
      clearSession()
      queryClient.removeQueries()
    },
  })
}