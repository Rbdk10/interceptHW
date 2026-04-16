import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)]">
      <h1 className="text-4xl font-bold text-navy">404</h1>
      <p className="mt-4 text-navy/60">Page not found.</p>
      <Link to="/" className="mt-6 text-gold hover:underline">
        Go home
      </Link>
    </div>
  )
}
