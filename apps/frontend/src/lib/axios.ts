import axios from 'axios'
import { useAuthStore } from '../auth/authStore'
import { queryClient } from '../app/queryClient'
import { authKeys } from '../auth/queryKeys'

const DEFAULT_DEV_HOST =
  typeof window !== 'undefined' && window.location.hostname ? window.location.hostname : 'localhost'
const API_BASE_URL = import.meta.env.VITE_API_URL ?? `http://${DEFAULT_DEV_HOST}:8000/api`
const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, '')

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 180000,
  withCredentials: true,
  withXSRFToken: true,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})

export const ensureCsrfCookie = async (): Promise<void> => {
  await axios.get(`${API_ORIGIN}/sanctum/csrf-cookie`, {
    withCredentials: true,
  })
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error.config as (typeof error.config & { _csrfRetried?: boolean }) | undefined

    if (error.response?.status === 419 && config && !config._csrfRetried) {
      config._csrfRetried = true
      try {
        await ensureCsrfCookie()
        return await api.request(config)
      } catch {
        // CSRF yenilənməsi də uğursuz olarsa orijinal xətanı qaytar
      }
    }

    // Bizim backend-də login/register yanlış credential-lar üçün 422 qaytarır
    // (bax: AuthController — ValidationException), 401 yalnız etibarsız/vaxtı
    // keçmiş sessiya deməkdir. Ona görə 401-i qeydsiz-şərtsiz qlobal logout kimi
    // işləmək təhlükəsizdir.
    if (error.response?.status === 401) {
      useAuthStore.getState().clearSession()
      queryClient.removeQueries({ queryKey: authKeys.me })
    }
    return Promise.reject(error)
  },
)
