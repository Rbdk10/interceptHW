import { useState, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../lib/AuthContext'

const CODE_LENGTH = 6

export default function Verify() {
  const location = useLocation()
  const navigate = useNavigate()
  const { refreshAccount } = useAuth()
  const email = location.state?.email || ''
  const [digits, setDigits] = useState(Array(CODE_LENGTH).fill(''))
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const inputRefs = useRef([])

  function updateDigits(newDigits) {
    setDigits(newDigits)
    if (newDigits.every((d) => d !== '')) {
      submitCode(newDigits.join(''))
    }
  }

  function handleChange(index, value) {
    if (!/^\d*$/.test(value)) return
    const newDigits = [...digits]
    newDigits[index] = value.slice(-1)
    updateDigits(newDigits)
    if (value && index < CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  function handleKeyDown(index, e) {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  function handlePaste(e) {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, CODE_LENGTH)
    if (!pasted) return
    const newDigits = [...digits]
    for (let i = 0; i < CODE_LENGTH; i++) {
      newDigits[i] = pasted[i] || ''
    }
    updateDigits(newDigits)
    const focusIndex = Math.min(pasted.length, CODE_LENGTH - 1)
    inputRefs.current[focusIndex]?.focus()
  }

  async function submitCode(token) {
    setError(null)
    setLoading(true)

    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token,
      type: 'signup',
    })

    if (error) {
      setLoading(false)
      setError(error.message)
      return
    }

    const user = data.user
    const meta = user?.user_metadata || {}

    const { error: insertError } = await supabase.from('accounts').insert({
      name: `${meta.first_name || ''} ${meta.last_name || ''}`.trim(),
      nickname: null,
      type: 'student',
      user_id: user.id,
    })

    setLoading(false)

    if (insertError) {
      setError(insertError.message)
      return
    }

    await refreshAccount(user.id)
    navigate('/profile')
  }

  async function handleResend() {
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email,
    })
    if (error) {
      setError(error.message)
    }
  }

  return (
    <div className="bg-offwhite min-h-[calc(100vh-64px)] flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl border border-gray-100 p-8 w-full max-w-md text-center">
        <h1 className="font-heading text-2xl font-bold text-navy mb-2">Check your email</h1>
        <p className="text-gray-400 text-sm mb-8">
          We sent a verification code to<br />
          <span className="text-navy font-medium">{email}</span>
        </p>

        <div className="flex justify-center gap-3 mb-4">
          {digits.map((digit, i) => (
            <input
              key={i}
              ref={(el) => (inputRefs.current[i] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              onPaste={handlePaste}
              className="w-12 h-14 rounded-lg border border-gray-200 text-center text-xl font-heading font-bold text-navy focus:outline-none focus:border-cobalt transition-colors"
            />
          ))}
        </div>

        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        <button
          onClick={() => submitCode(digits.join(''))}
          disabled={loading || digits.some((d) => !d)}
          className="w-full bg-navy text-gold font-medium rounded-lg py-3 px-7 hover:bg-navy/90 transition-colors text-sm disabled:opacity-50"
        >
          {loading ? 'Verifying...' : 'Verify'}
        </button>

        <button
          onClick={handleResend}
          className="text-cobalt text-sm hover:underline mt-6 inline-block"
        >
          Resend code
        </button>
      </div>
    </div>
  )
}
