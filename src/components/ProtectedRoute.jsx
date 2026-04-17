import { Navigate } from 'react-router-dom'
import { useAuth } from '../lib/AuthContext'

export default function ProtectedRoute({ children }) {
  const { session, account, loading } = useAuth()

  if (loading) return null

  if (!session || !account) return <Navigate to="/sign-up" replace />

  return children
}
