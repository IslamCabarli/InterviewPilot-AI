import type { ReactNode } from 'react'
import { useAuth } from './useAuth'

export function AuthProvider({ children }: { children: ReactNode }) {
  // Sessiya yoxlamasını arxa planda başladırıq; yalnız ProtectedRoute
  // təsdiqlənmə bitənə qədər LoadingScreen göstərir ki, açıq SEO səhifələri
  // (/, /en, /ru, /interviews/*, /questions/*, /pricing) 0ms gecikmə ilə açılıb LCP-ni qorusun.
  useAuth()

  return <>{children}</>
}
