import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="mt-4 text-gray-500">Page not found.</p>
      <Link to="/" className="mt-6 text-blue-500 hover:underline">
        Go home
      </Link>
    </div>
  )
}
