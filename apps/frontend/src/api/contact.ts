import { api, ensureCsrfCookie } from '../lib/axios'
import type { ContactCategory } from '../data/supportContent'

export interface ContactPayload {
  name: string
  email: string
  category: ContactCategory
  subject: string
  message: string
  page_url?: string
  website?: string
}

export async function submitContactForm(payload: ContactPayload): Promise<{ message: string }> {
  await ensureCsrfCookie()
  const res = await api.post<{ message: string }>('/public/contact', payload)
  return res.data
}
