import { create } from 'zustand'

// Köhnə versiyalardan qalmış localStorage token-ını təmizlə (artıq HttpOnly Sanctum cookie işlənir)
if (typeof window !== 'undefined') {
  try {
    window.localStorage.removeItem('token')
  } catch {
    // storage əlçatan olmaya bilər
  }
}

interface AuthState {
  hasSession: boolean
  markAuthenticated: () => void
  clearSession: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  hasSession: true,
  markAuthenticated: () => set({ hasSession: true }),
  clearSession: () => set({ hasSession: false }),
}))
