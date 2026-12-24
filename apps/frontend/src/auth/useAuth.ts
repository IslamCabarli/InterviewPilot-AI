import { useAuthStore } from './authStore'
import { useCurrentUser } from './queries'

export function useAuth() {
  const hasSession = useAuthStore((s) => s.hasSession)
  const { data: user, isLoading } = useCurrentUser()

  return {
    user,
    isAuthenticated: hasSession && !!user,
    isBootstrapping: hasSession && isLoading,
  }
}
