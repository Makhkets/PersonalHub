import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { api, setToken, getToken } from './api'

export interface AuthUser {
  id: string
  email: string
  name: string
  theme: string
}

interface AuthCtx {
  user: AuthUser | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name?: string) => Promise<void>
  logout: () => void
  setUser: (u: AuthUser) => void
}

const Ctx = createContext<AuthCtx | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    async function bootstrap() {
      if (!getToken()) { setLoading(false); return }
      try {
        const me = await api.get<AuthUser>('/auth/me')
        if (!cancelled) setUser(me)
      } catch {
        setToken(null)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    bootstrap()

    const onUnauthorized = () => setUser(null)
    window.addEventListener('ph-unauthorized', onUnauthorized)
    return () => { cancelled = true; window.removeEventListener('ph-unauthorized', onUnauthorized) }
  }, [])

  const login = async (email: string, password: string) => {
    const res = await api.post<{ token: string; user: AuthUser }>('/auth/login', { email, password })
    setToken(res.token)
    setUser(res.user)
  }

  const register = async (email: string, password: string, name?: string) => {
    const res = await api.post<{ token: string; user: AuthUser }>('/auth/register', { email, password, name })
    setToken(res.token)
    setUser(res.user)
  }

  const logout = () => {
    setToken(null)
    setUser(null)
  }

  return (
    <Ctx.Provider value={{ user, loading, login, register, logout, setUser }}>
      {children}
    </Ctx.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
