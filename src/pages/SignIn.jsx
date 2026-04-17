import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function SignIn() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    setLoading(false)

    if (error) {
      setError(error.message)
      return
    }

    navigate('/profile')
  }

  return (
    <div className="bg-offwhite min-h-[calc(100vh-64px)] flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl border border-gray-100 p-8 w-full max-w-md">
        <h1 className="font-heading text-2xl font-bold text-navy text-center mb-2">Welcome back</h1>
        <p className="text-gray-400 text-sm text-center mb-8">Sign in to your interceptHW account</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="text-navy text-sm font-medium mb-1 block">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-navy placeholder-gray-400 focus:outline-none focus:border-cobalt transition-colors"
            />
          </div>
          <div>
            <label className="text-navy text-sm font-medium mb-1 block">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-navy placeholder-gray-400 focus:outline-none focus:border-cobalt transition-colors"
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-gray-500">
              <input type="checkbox" className="accent-cobalt" />
              Remember me
            </label>
            <a href="#" className="text-cobalt text-sm hover:underline">Forgot password?</a>
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="bg-navy text-gold font-medium rounded-lg py-3 px-7 hover:bg-navy/90 transition-colors text-sm mt-2 disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <p className="text-gray-400 text-sm text-center mt-6">
          Don't have an account?{' '}
          <Link to="/sign-up" className="text-cobalt hover:underline">Sign up</Link>
        </p>
      </div>
    </div>
  )
}
