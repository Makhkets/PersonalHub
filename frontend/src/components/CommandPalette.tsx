import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Search, FileText, BookOpen, KeyRound, Code2, StickyNote,
  ArrowRight, CornerDownLeft,
} from 'lucide-react'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

interface Result {
  id: string
  title: string
  sub: string
  icon: typeof FileText
  action: () => void
}

export default function CommandPalette({
  mode, onClose,
}: { mode: 'search' | 'command'; onClose: () => void }) {
  const navigate = useNavigate()
  const { notes, journal, snippets, secrets, addNote, addSnippet } = useStore()
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setQuery('')
    setActive(0)
    setTimeout(() => inputRef.current?.focus(), 10)
  }, [mode])

  const commands: Result[] = useMemo(() => [
    { id: 'c-note', title: 'New Note', sub: 'Create a new note in the current folder', icon: StickyNote, action: () => { addNote().then((n) => navigate('/notes/' + n.id)) } },
    { id: 'c-journal', title: 'New Journal Entry', sub: "Write today's journal entry", icon: BookOpen, action: () => navigate('/journal') },
    { id: 'c-snippet', title: 'New Snippet', sub: 'Create a code snippet', icon: Code2, action: () => { addSnippet().then(() => navigate('/snippets')) } },
    { id: 'c-graph', title: 'Open Knowledge Graph', sub: 'Visualize your knowledge base', icon: ArrowRight, action: () => navigate('/knowledge') },
  ], [addNote, addSnippet, navigate])

  const searchResults: Result[] = useMemo(() => {
    const q = query.toLowerCase()
    const out: Result[] = []
    notes.filter((n) => !n.trashed && (n.title.toLowerCase().includes(q) || n.excerpt.toLowerCase().includes(q)))
      .slice(0, 4).forEach((n) => out.push({ id: 'n' + n.id, title: n.title, sub: 'Notes · ' + n.folder, icon: FileText, action: () => navigate('/notes/' + n.id) }))
    journal.filter((j) => j.title.toLowerCase().includes(q))
      .slice(0, 3).forEach((j) => out.push({ id: 'j' + j.id, title: j.title, sub: 'Journal · ' + j.date, icon: BookOpen, action: () => navigate('/journal') }))
    snippets.filter((s) => s.title.toLowerCase().includes(q))
      .slice(0, 2).forEach((s) => out.push({ id: 's' + s.id, title: s.title, sub: 'Snippet · ' + s.language, icon: Code2, action: () => navigate('/snippets') }))
    secrets.filter((s) => s.name.toLowerCase().includes(q))
      .slice(0, 2).forEach((s) => out.push({ id: 'sc' + s.id, title: s.name, sub: 'Secret · ' + s.category, icon: KeyRound, action: () => navigate('/secrets') }))
    return out
  }, [query, notes, journal, snippets, secrets, navigate])

  // In command mode show commands first; when typing show search results
  const showCommands = mode === 'command' || query === ''
  const quickActions = showCommands ? commands : []
  const recent: Result[] = showCommands && query === '' ? [
    { id: 'r1', title: 'Architecture Decisions Q2', sub: 'Notes · Edited 2h ago', icon: FileText, action: () => navigate('/notes/n1') },
    { id: 'r2', title: 'Daily Standup — Jun 4', sub: 'Journal · Today', icon: BookOpen, action: () => navigate('/journal') },
    { id: 'r3', title: 'AWS Production Credentials', sub: 'Secrets · Last accessed yesterday', icon: KeyRound, action: () => navigate('/secrets') },
  ] : []

  const results = query === '' ? [...quickActions, ...recent] : (mode === 'command' ? commands.filter(c => c.title.toLowerCase().includes(query.toLowerCase())) : searchResults)

  useEffect(() => { setActive(0) }, [query])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { onClose(); return }
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)) }
      if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)) }
      if (e.key === 'Enter') {
        e.preventDefault()
        const r = results[active]
        if (r) { r.action(); onClose() }
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [results, active, onClose])

  const sections = query === ''
    ? [
        ...(quickActions.length ? [{ label: 'Quick Actions', items: quickActions }] : []),
        ...(recent.length ? [{ label: 'Recently Opened', items: recent }] : []),
      ]
    : [{ label: mode === 'command' ? 'Commands' : 'Results', items: results }]

  let flatIndex = -1

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 pt-[14vh] backdrop-blur-[2px]"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      <motion.div
        className="w-full max-w-[620px] overflow-hidden rounded-2xl border border-line/[0.08] bg-elevated/95 shadow-float backdrop-blur-2xl"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.97, y: -8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: -4 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Input */}
        <div className="flex items-center gap-3 border-b border-line/[0.06] px-5 py-4">
          <Search className="h-[18px] w-[18px] text-faint" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={mode === 'command' ? 'Type a command...' : 'Search notes, journal, files...'}
            className="flex-1 bg-transparent text-[16px] text-ink outline-none placeholder:text-faint"
          />
          <kbd className="rounded-md border border-line/[0.08] bg-hover/[0.04] px-2 py-1 font-mono text-[11px] text-faint">Esc</kbd>
        </div>

        {/* Results */}
        <div className="max-h-[52vh] overflow-y-auto px-2 py-2">
          {results.length === 0 && (
            <div className="py-10 text-center text-[13px] text-faint">No results for “{query}”</div>
          )}
          {sections.map((section) => (
            <div key={section.label} className="mb-1">
              <div className="section-label px-3 py-2">{section.label}</div>
              {section.items.map((r) => {
                flatIndex++
                const idx = flatIndex
                const isActive = idx === active
                return (
                  <button
                    key={r.id}
                    onMouseEnter={() => setActive(idx)}
                    onClick={() => { r.action(); onClose() }}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-[10px] px-3 py-2.5 text-left transition-colors',
                      isActive ? 'bg-hover/[0.06]' : 'hover:bg-hover/[0.03]',
                    )}
                  >
                    <span className={cn(
                      'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg',
                      isActive ? 'bg-accent-soft text-accent-fg' : 'bg-hover/[0.04] text-muted',
                    )}>
                      <r.icon className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <span className="flex-1 leading-tight">
                      <span className="block text-[14px] font-medium text-ink">{r.title}</span>
                      <span className="block text-[12px] text-faint">{r.sub}</span>
                    </span>
                    {isActive && <CornerDownLeft className="h-3.5 w-3.5 text-faint" />}
                  </button>
                )
              })}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center gap-4 border-t border-line/[0.06] px-5 py-2.5 text-[11px] text-faint">
          <span className="flex items-center gap-1"><kbd className="font-mono">↵</kbd> select</span>
          <span className="flex items-center gap-1"><kbd className="font-mono">⌘P</kbd> command</span>
          <span className="flex items-center gap-1"><kbd className="font-mono">↑↓</kbd> navigate</span>
          <span className="ml-auto flex items-center gap-1"><kbd className="font-mono">esc</kbd> close</span>
        </div>
      </motion.div>
    </motion.div>
  )
}
