import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { api } from '../lib/api'
import { isSupabaseConfigured, supabase as sbClient } from '../lib/supabase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    const s = await api.getSession()
    setSession(s)
    const p = s ? await api.getUserProfile(s) : null
    setProfile(p)
    setLoading(false)
  }, [])

  useEffect(() => {
    refresh()
    if (!isSupabaseConfigured) return
    const { data } = sbClient.auth.onAuthStateChange(() => {
      refresh()
    })
    return () => data.subscription.unsubscribe()
  }, [refresh])

  const signIn = useCallback(async (credentials) => {
    const p = await api.signIn(credentials)
    await refresh()
    return p
  }, [refresh])

  const signUp = useCallback(async (payload) => {
    const p = await api.signUp(payload)
    await refresh()
    return p
  }, [refresh])

  const signOut = useCallback(async () => {
    // Hapus sesi lokal segera untuk transisi UI instan
    setSession(null)
    setProfile(null)
    
    // Jalankan api.signOut di background
    api.signOut().catch((err) => {
      console.error('Error during sign out:', err)
    })
  }, [])

  return (
    <AuthContext.Provider value={{ session, profile, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth harus dipakai di dalam AuthProvider')
  return ctx
}
