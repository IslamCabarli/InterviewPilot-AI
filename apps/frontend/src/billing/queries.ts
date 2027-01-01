import { useQuery } from '@tanstack/react-query'
import { getBillingStatus } from '../api/billing'
import { useAuthStore } from '../auth/authStore'

export const billingKeys = {
  status: ['billing', 'status'] as const,
}

export function useBillingStatus() {
  const hasSession = useAuthStore((s) => s.hasSession)

  return useQuery({
    queryKey: billingKeys.status,
    queryFn: getBillingStatus,
    enabled: hasSession,
    staleTime: 60 * 1000,
  })
}