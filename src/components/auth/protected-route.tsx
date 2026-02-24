import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/stores/auth.store'

export function ProtectedRoute() {
  const { hydrated, isAuthenticated } = useAuthStore()
  const location = useLocation()

  if (!hydrated) {
    return (
      <div className="min-h-screen grid place-items-center text-sm text-slate-600">
        Carregando...
      </div>
    )
  }

  if (!isAuthenticated()) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}