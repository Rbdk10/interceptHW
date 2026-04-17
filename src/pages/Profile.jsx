import { useState } from 'react'
import { useAuth } from '../lib/AuthContext'
import { supabase } from '../lib/supabase'

export default function Profile() {
  const { account, refreshAccount } = useAuth()
  const [anonMode, setAnonMode] = useState(account?.mode === 'on')
  const [showAnonModal, setShowAnonModal] = useState(false)

  const name = account?.name || '—'
  const initials = name !== '—'
    ? name.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2)
    : '—'
  const type = account?.type || 'null'
  const joinedAt = account?.joined_at
    ? new Date(account.joined_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : '—'
  function handleAnonClick() {
    setShowAnonModal(true)
  }

  async function confirmAnonToggle() {
    const newMode = anonMode ? 'off' : 'on'
    setAnonMode(!anonMode)
    setShowAnonModal(false)
    await supabase
      .from('accounts')
      .update({ mode: newMode })
      .eq('user_id', account.user_id)
    refreshAccount(account.user_id)
  }

  const typePillClass = type === 'guru'
    ? 'bg-cobalt/10 text-cobalt'
    : type === 'student'
      ? 'bg-green-100 text-green-700'
      : 'bg-gray-100 text-gray-400'

  return (
    <div className="bg-offwhite min-h-[calc(100vh-64px)] py-8 px-4 md:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[280px_1fr] gap-6">

        {/* ── LEFT SIDEBAR ── */}
        <div className="flex flex-col gap-6">

          {/* Profile Card */}
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            {/* Navy banner */}
            <div className="relative h-12 bg-navy">
            </div>
            {/* Avatar */}
            <div className="relative z-10 flex justify-center -mt-8">
              <div className="w-16 h-16 rounded-full bg-navy border-4 border-white flex items-center justify-center">
                <span className="font-heading text-gold text-2xl font-bold">{initials}</span>
              </div>
            </div>
            <div className="p-6 pt-3 text-center">
              <h2 className="font-heading text-xl font-bold text-navy">{name}</h2>
              <span className={`inline-block mt-2 text-xs font-medium rounded-full px-3 py-1 capitalize ${typePillClass}`}>
                {type}
              </span>

              {/* Anonymous mode toggle */}
              <div
                onClick={handleAnonClick}
                className="flex items-center justify-between bg-offwhite rounded-xl border border-gray-100 p-3 mt-4 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-navy flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-gold">
                      <path fillRule="evenodd" d="M3.28 2.22a.75.75 0 0 0-1.06 1.06l14.5 14.5a.75.75 0 1 0 1.06-1.06l-1.745-1.745a10.029 10.029 0 0 0 3.3-4.38 1.651 1.651 0 0 0 0-1.185A10.004 10.004 0 0 0 9.999 3a9.956 9.956 0 0 0-4.744 1.194L3.28 2.22ZM7.752 6.69l1.092 1.092a2.5 2.5 0 0 1 3.374 3.373l1.092 1.092a4 4 0 0 0-5.558-5.558Z" clipRule="evenodd" />
                      <path d="M10.748 13.93 8.07 11.25A2.495 2.495 0 0 0 12.5 10c0-.052-.001-.104-.004-.155l-1.748-1.915ZM7.4 8.04 4.26 4.9A9.955 9.955 0 0 0 1.665 9.41a1.651 1.651 0 0 0 0 1.186A10.004 10.004 0 0 0 10 17c1.49 0 2.912-.326 4.186-.912L11.07 13.07A4 4 0 0 1 7.4 8.04Z" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <p className="text-navy text-[13px] font-medium">Anonymous mode</p>
                    <p className="text-gray-400 text-[11px]">Hide your name from Gurus</p>
                  </div>
                </div>
                <div className={`relative w-10 h-[22px] rounded-full transition-colors shrink-0 ${anonMode ? 'bg-navy' : 'bg-gray-300'}`}>
                  <span className={`absolute top-[3px] left-[3px] w-4 h-4 rounded-full bg-white shadow transition-transform ${anonMode ? 'translate-x-[18px]' : ''}`} />
                </div>
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-2 mt-5">
                {(type === 'guru'
                  ? [
                      { value: '—', label: 'Requests helped' },
                      { value: '—', label: 'Rating' },
                      { value: '—', label: 'Active now' },
                      { value: '—', label: 'Resolved rate' },
                    ]
                  : [
                      { value: '—', label: 'Favourite Guru' },
                      { value: joinedAt, label: 'Joined at' },
                      { value: account?.assignments ?? 0, label: 'Assignments intercepted' },
                      { value: '100%', label: 'Satisfaction rate' },
                    ]
                ).map((stat) => (
                  <div key={stat.label} className="bg-offwhite rounded-xl p-3">
                    <p className="font-heading text-lg font-bold text-navy">{stat.value}</p>
                    <p className="text-gray-400 text-xs whitespace-nowrap">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Edit profile button */}
              <button className="w-full mt-5 bg-navy text-gold font-medium rounded-lg py-3 px-7 hover:bg-navy/90 transition-colors text-sm">
                Edit profile
              </button>
            </div>
          </div>

          {/* Subjects Card — Guru only */}
          {type === 'guru' && <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading text-base font-semibold text-navy">Subjects</h3>
              <button className="w-7 h-7 rounded-full bg-offwhite text-navy hover:bg-gray-200 transition-colors flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                  <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
                </svg>
              </button>
            </div>
            <p className="text-gray-400 text-sm">No subjects added yet.</p>
          </div>}
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div className="flex flex-col gap-6">

          {/* My Requests */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-heading text-lg font-semibold text-navy">My requests</h3>
              <a href="#" className="text-cobalt text-sm hover:underline">View all</a>
            </div>
            <p className="text-gray-400 text-sm">No requests yet.</p>
          </div>

          {/* Recent Reviews — Guru only */}
          {type === 'guru' && <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-heading text-lg font-semibold text-navy">Recent reviews</h3>
              <a href="#" className="text-cobalt text-sm hover:underline">View all</a>
            </div>
            <p className="text-gray-400 text-sm">No reviews yet.</p>
          </div>}

          {/* Recent Activity */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h3 className="font-heading text-lg font-semibold text-navy mb-5">Recent activity</h3>
            <p className="text-gray-400 text-sm">No recent activity.</p>
          </div>
        </div>
      </div>

      {/* Anonymous mode confirmation modal */}
      {showAnonModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={() => setShowAnonModal(false)}>
          <div className="bg-white rounded-2xl border border-gray-100 p-6 w-full max-w-sm mx-4 text-center" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-heading text-lg font-bold text-navy mb-2">
              {anonMode ? 'Disable anonymous mode?' : 'Enable anonymous mode?'}
            </h3>
            <p className="text-gray-400 text-sm mb-6">
              {anonMode
                ? 'Your name will be visible to Gurus again.'
                : 'Your name will be hidden from Gurus.'}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowAnonModal(false)}
                className="flex-1 rounded-lg border border-gray-200 py-2.5 text-sm text-navy font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmAnonToggle}
                className="flex-1 rounded-lg bg-navy text-gold py-2.5 text-sm font-medium hover:bg-navy/90 transition-colors"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
