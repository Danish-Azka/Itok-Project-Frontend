import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

// Halaman yang hanya boleh dibuka oleh role tertentu (admin / capster)
export default function RequireRole({ role, children }) {
  const { user, checking } = useAuth()
  const location = useLocation()
  if (checking) return <p role="status" className="grid min-h-screen place-items-center text-sm text-white/50">Loading...</p>
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname, role }} />
  if (user.role !== role) return <Navigate to={dashboardPath(user.role)} replace />
  return children
}

export const dashboardPath = role => role === 'admin' ? '/admin' : role === 'capster' ? '/stylist' : '/hairstylists'
