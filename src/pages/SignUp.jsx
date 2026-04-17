import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const UNIVERSITIES = [
  'UC Berkeley',
  'UCLA',
  'USC',
  'Stanford',
  'Fresno State',
  'San Diego State',
  'San Jose State',
  'Cal Poly',
  'Sacramento State',
  'UC Davis',
  'University of San Diego',
  'Cal State Bakersfield',
  'Cal State Fullerton',
  'Cal State Northridge',
  'Long Beach State',
  'Loyola Marymount',
  'University of the Pacific',
  'Pepperdine',
  "Saint Mary's College",
  'University of San Francisco',
  'Santa Clara',
  'UC Irvine',
  'UC Riverside',
  'UC San Diego',
  'UC Santa Barbara',
]

export default function SignUp() {
  const navigate = useNavigate()
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [university, setUniversity] = useState('')
  const [showUniModal, setShowUniModal] = useState(false)
  const [uniSearch, setUniSearch] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const filteredUnis = UNIVERSITIES.filter((u) =>
    u.toLowerCase().includes(uniSearch.toLowerCase())
  )

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          first_name: firstName,
          last_name: lastName,
          university,
        },
      },
    })

    setLoading(false)

    if (error) {
      setError(error.message)
      return
    }

    navigate('/verify', { state: { email } })
  }

  return (
    <div className="bg-offwhite min-h-[calc(100vh-64px)] flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl border border-gray-100 p-8 w-full max-w-md">
        <h1 className="font-heading text-2xl font-bold text-navy text-center mb-2">Create your account</h1>
        <p className="text-gray-400 text-sm text-center mb-8">Join interceptHW and get started</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-navy text-sm font-medium mb-1 block">First name</label>
              <input
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="John"
                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-navy placeholder-gray-400 focus:outline-none focus:border-cobalt transition-colors"
              />
            </div>
            <div>
              <label className="text-navy text-sm font-medium mb-1 block">Last name</label>
              <input
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Doe"
                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-navy placeholder-gray-400 focus:outline-none focus:border-cobalt transition-colors"
              />
            </div>
          </div>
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
            <label className="text-navy text-sm font-medium mb-1 block">University</label>
            <button
              type="button"
              onClick={() => { setShowUniModal(true); setUniSearch('') }}
              className={`w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-left transition-colors focus:outline-none focus:border-cobalt ${
                university ? 'text-navy' : 'text-gray-400'
              }`}
            >
              {university || 'Select your university'}
            </button>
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
          <div>
            <label className="text-navy text-sm font-medium mb-1 block">Confirm password</label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-navy placeholder-gray-400 focus:outline-none focus:border-cobalt transition-colors"
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="bg-navy text-gold font-medium rounded-lg py-3 px-7 hover:bg-navy/90 transition-colors text-sm mt-2 disabled:opacity-50"
          >
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="text-gray-400 text-sm text-center mt-6">
          Already have an account?{' '}
          <Link to="/sign-in" className="text-cobalt hover:underline">Sign in</Link>
        </p>
      </div>

      {/* University select modal */}
      {showUniModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={() => setShowUniModal(false)}>
          <div className="bg-white rounded-2xl border border-gray-100 w-full max-w-sm mx-4 overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="p-4 border-b border-gray-100">
              <input
                type="text"
                autoFocus
                value={uniSearch}
                onChange={(e) => setUniSearch(e.target.value)}
                placeholder="Search universities..."
                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-navy placeholder-gray-400 focus:outline-none focus:border-cobalt transition-colors"
              />
            </div>
            <ul className="max-h-64 overflow-y-auto">
              {filteredUnis.length === 0 && (
                <li className="px-4 py-3 text-gray-400 text-sm">No results found.</li>
              )}
              {filteredUnis.map((uni) => (
                <li key={uni}>
                  <button
                    type="button"
                    onClick={() => { setUniversity(uni); setShowUniModal(false) }}
                    className={`w-full text-left px-4 py-3 text-sm hover:bg-offwhite transition-colors ${
                      university === uni ? 'text-cobalt font-medium bg-cobalt/5' : 'text-navy'
                    }`}
                  >
                    {uni}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}
