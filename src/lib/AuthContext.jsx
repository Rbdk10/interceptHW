import { createContext, useContext, useState, useEffect } from 'react'
import { supabase } from './supabase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(undefined)
  const [account, setAccount] = useState(undefined)

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      setSession(session)
      if (session) {
        await fetchAccount(session.user.id)
      } else {
        setAccount(null)
      }
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
      if (session) fetchAccount(session.user.id)
      else setAccount(null)
    })

    return () => subscription.unsubscribe()
  }, [])

  async function fetchAccount(userId) {
    const { data } = await supabase
      .from('accounts')
      .select('*')
      .eq('user_id', userId)
      .single()

    setAccount(data || null)
  }

  const loading = session === undefined || account === undefined

  return (
    <AuthContext.Provider value={{ session, account, loading, refreshAccount: fetchAccount }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
