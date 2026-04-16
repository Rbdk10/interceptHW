import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export default function ConnectionDot() {
  const [connected, setConnected] = useState(false)

  useEffect(() => {
    let mounted = true

    async function check() {
      try {
        const { data, error } = await supabase.auth.getSession()
        // getSession succeeds even with no logged-in user — that's fine, it means the API is reachable
        if (mounted) setConnected(!error)
      } catch {
        if (mounted) setConnected(false)
      }
    }

    check()
    const interval = setInterval(check, 30000)
    return () => { mounted = false; clearInterval(interval) }
  }, [])

  return (
    <div className="fixed bottom-4 right-4 flex items-center gap-2">
      <span className={`w-3 h-3 rounded-full ${connected ? 'bg-green-500' : 'bg-red-500'}`} />
      <span className="text-xs text-navy/60">
        {connected ? 'Connected' : 'Disconnected'}
      </span>
    </div>
  )
}
