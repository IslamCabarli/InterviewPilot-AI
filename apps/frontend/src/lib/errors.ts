import { isAxiosError } from 'axios'
import { useLocaleStore } from '../i18n/localeStore'
import { PUBLIC_TRANSLATIONS } from '../i18n/publicTranslations'

export function getApiErrorMessage(
  error: unknown,
  fallback: string,
  serverMessage?: string,
): string {
  const locale = useLocaleStore.getState().locale
  const errCopy = PUBLIC_TRANSLATIONS[locale].errors

  if (!isAxiosError(error)) return fallback

  if (!error.response) return errCopy.networkUnavailable

  const { status } = error.response
  if (status === 429) return errCopy.tooManyRequests
  if (status >= 500) return serverMessage ?? errCopy.serverDefault

  return fallback
}

export const getAuthErrorMessage = getApiErrorMessage

export function getApiErrorCode(error: unknown): string | null {
  if (!isAxiosError(error)) return null

  return (error.response?.data as { code?: string } | undefined)?.code ?? null
}