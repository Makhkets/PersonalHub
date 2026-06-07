import { useEffect, useState } from 'react'
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'
import { AuthProvider, useAuth } from '@/lib/auth'
import { StoreProvider, useStore } from '@/lib/store'
import Sidebar from '@/components/Sidebar'
import CommandPalette from '@/components/CommandPalette'
import Login from '@/pages/Login'

import Dashboard from '@/pages/Dashboard'
import Journal from '@/pages/Journal'
import Knowledge from '@/pages/Knowledge'
import Notes from '@/pages/Notes'
import NoteEditor from '@/pages/NoteEditor'
import Snippets from '@/pages/Snippets'
import Secrets from '@/pages/Secrets'
import Files from '@/pages/Files'
import Kanban from '@/pages/Kanban'
import CalendarPage from '@/pages/Calendar'
import Reminders from '@/pages/Reminders'
import Favorites from '@/pages/Favorites'
import Shared from '@/pages/Shared'
import Backups from '@/pages/Backups'
import Trash from '@/pages/Trash'
import Settings from '@/pages/Settings'

const shortcutRoutes: Record<string, string> = {
  '1': '/', '2': '/journal', '3': '/knowledge', '4': '/notes',
  '5': '/snippets', '6': '/secrets', '7': '/files', '8': '/kanban',
  '9': '/calendar', '0': '/reminders',
}

// Wraps each routed page with a subtle enter/exit transition.
function Page({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      className="flex flex-1 overflow-hidden"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Page><Dashboard /></Page>} />
        <Route path="/journal" element={<Page><Journal /></Page>} />
        <Route path="/knowledge" element={<Page><Knowledge /></Page>} />
        <Route path="/notes" element={<Page><Notes /></Page>} />
        <Route path="/notes/:id" element={<Page><NoteEditor /></Page>} />
        <Route path="/snippets" element={<Page><Snippets /></Page>} />
        <Route path="/secrets" element={<Page><Secrets /></Page>} />
        <Route path="/files" element={<Page><Files /></Page>} />
        <Route path="/kanban" element={<Page><Kanban /></Page>} />
        <Route path="/calendar" element={<Page><CalendarPage /></Page>} />
        <Route path="/reminders" element={<Page><Reminders /></Page>} />
        <Route path="/favorites" element={<Page><Favorites /></Page>} />
        <Route path="/shared" element={<Page><Shared /></Page>} />
        <Route path="/backups" element={<Page><Backups /></Page>} />
        <Route path="/trash" element={<Page><Trash /></Page>} />
        <Route path="/settings" element={<Page><Settings /></Page>} />
      </Routes>
    </AnimatePresence>
  )
}

function Shell() {
  const navigate = useNavigate()
  const { loading } = useStore()
  const [palette, setPalette] = useState<{ open: boolean; mode: 'search' | 'command' }>({
    open: false, mode: 'search',
  })

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey
      if (mod && e.shiftKey && e.key.toLowerCase() === 'p') { e.preventDefault(); setPalette({ open: true, mode: 'command' }); return }
      if (mod && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette({ open: true, mode: 'search' }); return }
      if (mod && shortcutRoutes[e.key]) { e.preventDefault(); navigate(shortcutRoutes[e.key]) }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [navigate])

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-canvas">
      <Sidebar onSearch={() => setPalette({ open: true, mode: 'search' })} />
      <main className="relative flex flex-1 overflow-hidden">
        {loading ? (
          <div className="flex flex-1 items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-faint" />
          </div>
        ) : (
          <AnimatedRoutes />
        )}
      </main>
      <AnimatePresence>
        {palette.open && (
          <CommandPalette mode={palette.mode} onClose={() => setPalette((p) => ({ ...p, open: false }))} />
        )}
      </AnimatePresence>
    </div>
  )
}

function Gate() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-canvas">
        <Loader2 className="h-6 w-6 animate-spin text-faint" />
      </div>
    )
  }
  if (!user) return <Login />

  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <Gate />
    </AuthProvider>
  )
}
