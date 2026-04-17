import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../lib/AuthContext'

export default function Navbar() {
  const { session, account, loading } = useAuth()
  const navigate = useNavigate()

  function handleProfileClick(e) {
    if (loading) return
    if (!session || !account) {
      e.preventDefault()
      navigate('/sign-up')
    }
  }

  return (
    <nav className="sticky top-0 z-50 bg-navy px-6 py-4 flex items-center justify-between">
      <NavLink to="/" className="font-heading text-gold font-bold text-xl">
        interceptHW
      </NavLink>
      <div className="flex items-center gap-6">
        <NavLink
          to="/gurus"
          className={({ isActive }) =>
            `text-champagne hover:text-gold transition-colors ${isActive ? 'border-b-2 border-cobalt pb-0.5' : ''}`
          }
        >
          Gurus
        </NavLink>
        {account?.is_admin && (
          <NavLink
            to="/guru-requests"
            className={({ isActive }) =>
              `text-champagne hover:text-gold transition-colors ${isActive ? 'border-b-2 border-cobalt pb-0.5' : ''}`
            }
          >
            Requests
          </NavLink>
        )}
        <NavLink
          to="/profile"
          onClick={handleProfileClick}
          className={({ isActive }) =>
            `text-champagne hover:text-gold transition-colors ${isActive ? 'border-b-2 border-cobalt pb-0.5' : ''}`
          }
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
            <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z" clipRule="evenodd" />
          </svg>
        </NavLink>
      </div>
    </nav>
  )
}
