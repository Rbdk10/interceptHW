import { Navigate } from 'react-router-dom'
import { useAuth } from '../lib/AuthContext'

export default function AdminRoute({ children }) {
  const { account, loading } = useAuth()

  if (loading) return null

  if (!account?.is_admin) return <Navigate to="/" replace />

  return children
}
