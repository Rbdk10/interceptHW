import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export default function GuruRequests() {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRequests()
  }, [])

  async function fetchRequests() {
    const { data } = await supabase
      .from('gurus')
      .select('*, accounts(name)')
      .eq('status', 'pending')
      .order('id')

    setRequests(data || [])
    setLoading(false)
  }

  async function updateStatus(id, status) {
    await supabase.from('gurus').update({ status }).eq('id', id)
    fetchRequests()
  }

  if (loading) return null

  return (
    <div className="bg-offwhite min-h-[calc(100vh-64px)] py-10 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-navy mb-8">Guru Requests</h1>

        {requests.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center">
            <p className="text-gray-400 text-sm">No guru requests yet.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {requests.map((req) => (
              <div key={req.id} className="bg-white rounded-2xl border border-gray-100 p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center">
                        <span className="text-gold text-sm font-bold">
                          {req.accounts?.name?.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2) || '—'}
                        </span>
                      </div>
                      <div>
                        <p className="text-navy font-medium text-sm">{req.accounts?.name || '—'}</p>
                        <p className="text-gray-400 text-xs">{req.school} • {req.grade}</p>
                      </div>
                    </div>

                    {req.subjects && req.subjects.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {req.subjects.map((s) => (
                          <span key={s} className="text-xs bg-cobalt/10 text-cobalt rounded-full px-3 py-1">{s}</span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`text-xs font-medium rounded-full px-3 py-1 capitalize ${
                      req.status === 'approved' ? 'bg-green-100 text-green-700'
                        : req.status === 'rejected' ? 'bg-red-100 text-red-600'
                        : 'bg-amber-100 text-amber-700'
                    }`}>
                      {req.status}
                    </span>

                    {req.status === 'pending' && (
                      <>
                        <button
                          onClick={() => updateStatus(req.id, 'approved')}
                          className="bg-navy text-gold text-xs font-medium rounded-lg py-2 px-4 hover:bg-navy/90 transition-colors"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => updateStatus(req.id, 'rejected')}
                          className="border border-gray-200 text-gray-500 text-xs font-medium rounded-lg py-2 px-4 hover:bg-gray-50 transition-colors"
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
