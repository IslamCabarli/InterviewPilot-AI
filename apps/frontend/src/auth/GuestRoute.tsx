import { Navigate, Outlet } from 'react-router'
import LoadingScreen from '../components/LoadingScreen'
import { useAuth } from './useAuth'

export function GuestRoute() {
  const { isAuthenticated, isBootstrapping } = useAuth()
  if (isBootstrapping) return <LoadingScreen />
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : <Outlet />
}