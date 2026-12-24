import { useMutation, useQuery } from '@tanstack/react-query'
import { createCheckout, createPortal, getBillingStatus, type BillingInterval } from '../api/billing'
import { useAuthStore } from '../auth/authStore'
import { getApiErrorMessage } from '../lib/errors'
import { toast } from '../lib/toast'

export const billingKeys = {
  status: ['billing', 'status'] as const,
}

interface BillingStatusOptions {
  // Ödənişdən sonra webhook gələnə qədər planın yenilənməsini gözləyirik
  pollUntilPaid?: boolean
}

export function useBillingStatus({ pollUntilPaid = false }: BillingStatusOptions = {}) {
  const hasSession = useAuthStore((s) => s.hasSession)

  return useQuery({
    queryKey: billingKeys.status,
    queryFn: getBillingStatus,
    enabled: hasSession,
    staleTime: 60 * 1000,
    refetchOnMount: pollUntilPaid ? 'always' : true,
    refetchInterval: pollUntilPaid ? (query) => (query.state.data?.plan === 'free' ? 2000 : false) : false,
  })
}

export function useCheckout() {
  return useMutation({
    mutationFn: (interval: BillingInterval) => createCheckout(interval),
    onSuccess: (url) => {
      window.location.assign(url)
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, 'Could not start checkout. Please try again.'))
    },
  })
}

export function usePortal() {
  return useMutation({
    mutationFn: createPortal,
    onSuccess: (url) => {
      window.location.assign(url)
    },
    onError: (error) => {
      toast.error(getApiErrorMessage(error, 'Could not open the billing portal. Please try again.'))
    },
  })
}