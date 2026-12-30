import { Navigate, Outlet } from 'react-router'
import LoadingScreen from '../components/LoadingScreen'
import { useAuth } from './useAuth'

export function ProtectedRoute() {
  const { isAuthenticated, isBootstrapping } = useAuth()
  if (isBootstrapping) {
    return <LoadingScreen />
  }
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />
}
