import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type {
  Note, JournalEntry, Snippet, Secret, FileItem, KanbanTask,
  Reminder, SharedLink, Backup, KBArticle,
} from './types'
import { api } from './api'
import { useAuth } from './auth'

type Theme = 'dark' | 'light' | 'system'

interface State {
  notes: Note[]
  journal: JournalEntry[]
  snippets: Snippet[]
  secrets: Secret[]
  files: FileItem[]
  kanban: KanbanTask[]
  reminders: Reminder[]
  sharedLinks: SharedLink[]
  backups: Backup[]
  kb: KBArticle[]
}

const empty: State = {
  notes: [], journal: [], snippets: [], secrets: [], files: [],
  kanban: [], reminders: [], sharedLinks: [], backups: [], kb: [],
}

// ---- normalization: API sends ISO strings, frontend types use ms timestamps ----
const ts = (v: any): number => (typeof v === 'number' ? v : v ? new Date(v).getTime() : Date.now())

const normNote = (n: any): Note => ({ ...n, createdAt: ts(n.createdAt), updatedAt: ts(n.updatedAt) })
const normSnippet = (s: any): Snippet => ({ ...s, updatedAt: ts(s.updatedAt) })
const normSecret = (s: any): Secret => ({ ...s, updatedAt: ts(s.updatedAt) })
const normFile = (f: any): FileItem => ({ ...f, updatedAt: ts(f.updatedAt) })
const normBackup = (b: any): Backup => ({ ...b, date: ts(b.date) })
const normSharedLink = (l: any): SharedLink => ({ ...l, createdAt: ts(l.createdAt) })

interface Ctx extends State {
  loading: boolean
  theme: Theme
  setTheme: (t: Theme) => void
  refresh: () => Promise<void>

  // Notes
  addNote: () => Promise<Note>
  updateNote: (id: string, patch: Partial<Note>) => Promise<void>
  trashNote: (id: string) => Promise<void>
  restoreNote: (id: string) => Promise<void>
  deleteNote: (id: string) => Promise<void>
  togglePin: (id: string) => Promise<void>
  toggleFav: (id: string) => Promise<void>

  // Journal
  addJournal: () => Promise<JournalEntry>
  updateJournal: (id: string, patch: Partial<JournalEntry>) => Promise<void>

  // Snippets
  addSnippet: () => Promise<void>
  updateSnippet: (id: string, patch: Partial<Snippet>) => Promise<void>
  deleteSnippet: (id: string) => Promise<void>

  // Secrets
  addSecret: () => Promise<void>
  updateSecret: (id: string, patch: Partial<Secret>) => Promise<void>
  deleteSecret: (id: string) => Promise<void>

  // Kanban
  updateKanban: (id: string, patch: Partial<KanbanTask>) => Promise<void>
  addKanban: (column: KanbanTask['column'], project: string) => Promise<void>

  // Reminders
  toggleReminder: (id: string) => Promise<void>
  addReminder: () => Promise<void>

  // Shared links
  deleteSharedLink: (id: string) => Promise<void>
}

const StoreContext = createContext<Ctx | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const { user, setUser } = useAuth()
  const [state, setState] = useState<State>(empty)
  const [loading, setLoading] = useState(true)
  const [theme, setThemeState] = useState<Theme>((user?.theme as Theme) || 'dark')
  const loadedFor = useRef<string | null>(null)

  // Apply theme to <html>
  useEffect(() => {
    const root = document.documentElement
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
      root.classList.toggle('dark', dark)
      root.classList.toggle('light', !dark)
    }
    apply()
    if (theme === 'system') {
      const mq = window.matchMedia('(prefers-color-scheme: dark)')
      mq.addEventListener('change', apply)
      return () => mq.removeEventListener('change', apply)
    }
  }, [theme])

  useEffect(() => {
    if (user?.theme) setThemeState(user.theme as Theme)
  }, [user?.theme])

  const refresh = async () => {
    setLoading(true)
    try {
      const [notes, journal, snippets, secrets, files, kanban, reminders, sharedLinks, backups, kb] = await Promise.all([
        api.get<any[]>('/notes'),
        api.get<any[]>('/journal'),
        api.get<any[]>('/snippets'),
        api.get<any[]>('/secrets'),
        api.get<any[]>('/files'),
        api.get<any[]>('/kanban'),
        api.get<any[]>('/reminders'),
        api.get<any[]>('/shared-links'),
        api.get<any[]>('/backups'),
        api.get<any[]>('/kb'),
      ])
      setState({
        notes: notes.map(normNote),
        journal,
        snippets: snippets.map(normSnippet),
        secrets: secrets.map(normSecret),
        files: files.map(normFile),
        kanban,
        reminders,
        sharedLinks: sharedLinks.map(normSharedLink),
        backups: backups.map(normBackup),
        kb,
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user && loadedFor.current !== user.id) {
      loadedFor.current = user.id
      refresh()
    }
    if (!user) {
      loadedFor.current = null
      setState(empty)
    }
  }, [user])

  // ---- mutation helpers ----
  const patchLocal = <K extends keyof State>(key: K, id: string, patch: Partial<State[K][number]>) =>
    setState((s) => ({ ...s, [key]: (s[key] as any[]).map((x) => (x.id === id ? { ...x, ...patch } : x)) }))

  const removeLocal = <K extends keyof State>(key: K, id: string) =>
    setState((s) => ({ ...s, [key]: (s[key] as any[]).filter((x) => x.id !== id) }))

  const ctx = useMemo<Ctx>(() => ({
    ...state,
    loading,
    theme,
    setTheme: (t) => {
      setThemeState(t)
      api.patch('/auth/me', { theme: t }).then(() => { if (user) setUser({ ...user, theme: t }) }).catch(() => {})
    },
    refresh,

    // Notes
    addNote: async () => {
      const created = normNote(await api.post<any>('/notes', { title: 'Untitled note', body: '# Untitled note\n\n', folder: 'Personal' }))
      setState((s) => ({ ...s, notes: [created, ...s.notes] }))
      return created
    },
    updateNote: async (id, patch) => {
      patchLocal('notes', id, { ...patch, updatedAt: Date.now() })
      await api.patch(`/notes/${id}`, patch)
    },
    trashNote: async (id) => { patchLocal('notes', id, { trashed: true }); await api.patch(`/notes/${id}`, { trashed: true }) },
    restoreNote: async (id) => { patchLocal('notes', id, { trashed: false }); await api.patch(`/notes/${id}`, { trashed: false }) },
    deleteNote: async (id) => { removeLocal('notes', id); await api.del(`/notes/${id}`) },
    togglePin: async (id) => {
      const n = state.notes.find((x) => x.id === id); if (!n) return
      patchLocal('notes', id, { pinned: !n.pinned }); await api.patch(`/notes/${id}`, { pinned: !n.pinned })
    },
    toggleFav: async (id) => {
      const n = state.notes.find((x) => x.id === id); if (!n) return
      patchLocal('notes', id, { favorite: !n.favorite }); await api.patch(`/notes/${id}`, { favorite: !n.favorite })
    },

    // Journal
    addJournal: async () => {
      const created = await api.post<JournalEntry>('/journal', { title: 'New entry', date: new Date().toISOString().slice(0, 10) })
      setState((s) => ({ ...s, journal: [created, ...s.journal] }))
      return created
    },
    updateJournal: async (id, patch) => { patchLocal('journal', id, patch); await api.patch(`/journal/${id}`, patch) },

    // Snippets
    addSnippet: async () => {
      const created = normSnippet(await api.post<any>('/snippets', { title: 'untitled.ts', language: 'TypeScript', code: '// new snippet\n' }))
      setState((s) => ({ ...s, snippets: [created, ...s.snippets] }))
    },
    updateSnippet: async (id, patch) => { patchLocal('snippets', id, patch); await api.patch(`/snippets/${id}`, patch) },
    deleteSnippet: async (id) => { removeLocal('snippets', id); await api.del(`/snippets/${id}`) },

    // Secrets
    addSecret: async () => {
      const created = normSecret(await api.post<any>('/secrets', { name: 'New secret' }))
      setState((s) => ({ ...s, secrets: [created, ...s.secrets] }))
    },
    updateSecret: async (id, patch) => { patchLocal('secrets', id, patch); await api.patch(`/secrets/${id}`, patch) },
    deleteSecret: async (id) => { removeLocal('secrets', id); await api.del(`/secrets/${id}`) },

    // Kanban
    updateKanban: async (id, patch) => { patchLocal('kanban', id, patch); await api.patch(`/kanban/${id}`, patch) },
    addKanban: async (column, project) => {
      const created = await api.post<KanbanTask>('/kanban', { title: 'New task', column, project })
      setState((s) => ({ ...s, kanban: [...s.kanban, created] }))
    },

    // Reminders
    toggleReminder: async (id) => {
      const r = state.reminders.find((x) => x.id === id); if (!r) return
      patchLocal('reminders', id, { done: !r.done }); await api.patch(`/reminders/${id}`, { done: !r.done })
    },
    addReminder: async () => {
      const created = await api.post<Reminder>('/reminders', { title: 'New reminder' })
      setState((s) => ({ ...s, reminders: [...s.reminders, created] }))
    },

    // Shared links
    deleteSharedLink: async (id) => { removeLocal('sharedLinks', id); await api.del(`/shared-links/${id}`) },
  }), [state, loading, theme, user])

  return <StoreContext.Provider value={ctx}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
