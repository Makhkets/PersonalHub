import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Loader2 } from 'lucide-react'
import { useAuth } from '@/lib/auth'

export default function Login() {
  const { login, register } = useAuth()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      if (mode === 'login') await login(email, password)
      else await register(email, password, name || undefined)
    } catch (err: any) {
      setError(err.message || 'Something went wrong')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="relative flex h-screen w-screen items-center justify-center overflow-hidden bg-canvas">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#5b8a7a] opacity-[0.12] blur-[140px]" />
      <div className="pointer-events-none absolute right-[20%] bottom-[10%] h-[360px] w-[360px] rounded-full bg-[#5b8acb] opacity-[0.08] blur-[140px]" />

      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-[400px] rounded-2xl border border-line/[0.08] bg-panel/70 p-8 shadow-float backdrop-blur-2xl"
      >
        <div className="mb-7 flex flex-col items-center text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[14px] bg-gradient-to-br from-[#6b9a8a] to-[#5b8a7a] text-[22px] font-bold text-[#06120d] shadow-glow">
            P
          </div>
          <h1 className="text-[22px] font-bold tracking-tight text-ink">Personal Hub</h1>
          <p className="mt-1 text-[13.5px] text-muted">
            {mode === 'login' ? 'Welcome back. Sign in to continue.' : 'Create your knowledge space.'}
          </p>
        </div>

        <form onSubmit={submit} className="space-y-3">
          {mode === 'register' && (
            <motion.input
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name (optional)"
              className="input-base w-full px-4 py-3 text-[14px]"
            />
          )}
          <input
            type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="input-base w-full px-4 py-3 text-[14px]"
          />
          <input
            type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="input-base w-full px-4 py-3 text-[14px]"
          />

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
              className="rounded-lg bg-[#cb5b5b]/12 px-3 py-2 text-[13px] text-[#e08a8a]"
            >
              {error}
            </motion.div>
          )}

          <button type="submit" disabled={busy} className="btn-accent flex w-full items-center justify-center gap-2 px-4 py-3 text-[14px] disabled:opacity-60">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <>{mode === 'login' ? 'Sign in' : 'Create account'} <ArrowRight className="h-4 w-4" /></>}
          </button>
        </form>

        <div className="mt-5 text-center text-[13px] text-muted">
          {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}{' '}
          <button
            onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError('') }}
            className="font-medium text-accent-fg hover:underline"
          >
            {mode === 'login' ? 'Sign up' : 'Sign in'}
          </button>
        </div>
      </motion.div>
    </div>
  )
}
