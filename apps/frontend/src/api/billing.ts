import { api } from '../lib/axios'

export type BillingInterval = 'monthly' | 'yearly'

export interface BillingStatus {
  plan: 'free' | 'pro'
  limits: {
    name: string
    interviews_per_month: number
    voice: boolean
    cv: boolean
    full_report: boolean
  }
  usage: {
    interviews_used: number
    interviews_limit: number
    quota_resets_at?: string | null
  }
  subscription: {
    status: string
    interval: BillingInterval | null
    current_period_end: string | null
    cancel_at_period_end: boolean
  } | null
}

export const getBillingStatus = async (): Promise<BillingStatus> => {
  const res = await api.get<BillingStatus>('/billing/status')
  return res.data
}

export const createCheckout = async (interval: BillingInterval): Promise<string> => {
  const res = await api.post<{ url: string }>('/billing/checkout', { plan: 'pro', interval })
  return res.data.url
}

export const createPortal = async (): Promise<string> => {
  const res = await api.post<{ url: string }>('/billing/portal')
  return res.data.url
}