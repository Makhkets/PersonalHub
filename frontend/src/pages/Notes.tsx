import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, Plus, LayoutGrid, List, Star, Pin, Folder } from 'lucide-react'
import { useStore } from '@/lib/store'
import { AccentButton, stagger, fadeUp } from '@/components/ui'
import { cn, timeAgo } from '@/lib/utils'

const folders = [
  { name: 'All Notes', count: 128 },
  { name: 'Work', count: 42 },
  { name: 'Personal', count: 35 },
  { name: 'Projects', count: 28 },
  { name: 'Archive', count: 23 },
]

const noteIcons = ['📝', '🎨', '💻', '📋', '📊', '📚', '🗒️']

export default function Notes() {
  const navigate = useNavigate()
  const { notes, togglePin, toggleFav, addNote } = useStore()
  const [folder, setFolder] = useState('All Notes')
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [q, setQ] = useState('')

  const visible = notes
    .filter((n) => !n.trashed)
    .filter((n) => folder === 'All Notes' || n.folder === folder)
    .filter((n) => n.title.toLowerCase().includes(q.toLowerCase()) || n.excerpt.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.updatedAt - a.updatedAt)

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Folder sidebar */}
      <div className="flex w-[260px] shrink-0 flex-col border-r border-line/[0.06]">
        <div className="px-4 pb-3 pt-4">
          <div className="text-[15px] font-semibold text-ink">Notes</div>
          <div className="input-base mt-3 flex items-center gap-2 px-3 py-2">
            <Search className="h-3.5 w-3.5 text-faint" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search notes..." className="flex-1 bg-transparent text-[13px] text-ink outline-none placeholder:text-faint" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-2">
          <div className="section-label px-3 py-2">Folders</div>
          {folders.map((f) => (
            <button
              key={f.name}
              onClick={() => setFolder(f.name)}
              className={cn(
                'flex w-full items-center gap-2.5 rounded-[8px] px-3 py-2 text-[13.5px] transition-colors',
                folder === f.name ? 'bg-accent-soft text-ink' : 'text-muted hover:bg-hover/[0.04] hover:text-ink',
              )}
            >
              <Folder className="h-4 w-4 shrink-0 text-accent-fg/80" strokeWidth={1.75} />
              <span className="flex-1 text-left">{f.name}</span>
              <span className="text-[11px] text-faint">{f.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 overflow-y-auto">
        <div className="flex items-start justify-between gap-4 px-8 pb-6 pt-8">
          <div>
            <h1 className="text-[28px] font-bold leading-none tracking-[-0.02em] text-ink">{folder}</h1>
            <p className="mt-2 text-[14px] text-muted">{visible.length} notes · Sorted by last modified</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex rounded-[10px] border border-line/[0.06] bg-hover/[0.02] p-0.5">
              <button onClick={() => setView('grid')} className={cn('rounded-[8px] p-1.5', view === 'grid' ? 'bg-hover/[0.06] text-ink' : 'text-faint')}><LayoutGrid className="h-4 w-4" /></button>
              <button onClick={() => setView('list')} className={cn('rounded-[8px] p-1.5', view === 'list' ? 'bg-hover/[0.06] text-ink' : 'text-faint')}><List className="h-4 w-4" /></button>
            </div>
            <AccentButton onClick={() => { addNote().then((n) => navigate('/notes/' + n.id)) }}><Plus className="h-4 w-4" /> New Note</AccentButton>
          </div>
        </div>

        {view === 'grid' ? (
          <motion.div
            key={folder + q}
            variants={stagger}
            initial="hidden"
            animate="show"
            className="columns-1 gap-5 px-8 pb-12 md:columns-2 2xl:columns-3 [&>*]:mb-5"
          >
            {visible.map((n, i) => (
              <motion.div
                key={n.id}
                variants={fadeUp}
                onClick={() => navigate('/notes/' + n.id)}
                whileHover={{ y: -2 }}
                className="card group break-inside-avoid cursor-pointer p-5 shadow-card transition-colors hover:border-accent-ring/40 hover:shadow-glow"
              >
                <div className="mb-3 flex items-start justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-hover/[0.05] text-[18px]">{noteIcons[i % noteIcons.length]}</span>
                  <div className="flex items-center gap-1">
                    {n.pinned && <span className="flex items-center gap-1 text-[11px] text-faint">Pinned <Star className="h-3 w-3 fill-[#e0b341] text-[#e0b341]" /></span>}
                    <button onClick={(e) => { e.stopPropagation(); togglePin(n.id) }} className={cn('rounded p-1 opacity-0 transition-opacity group-hover:opacity-100', n.pinned && 'opacity-100 text-accent-fg')}><Pin className="h-3.5 w-3.5" /></button>
                  </div>
                </div>
                <h3 className="text-[16px] font-semibold leading-snug text-ink">{n.title}</h3>
                <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-[1.5] text-muted">{n.excerpt}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {n.tags.slice(0, 3).map((t) => <span key={t} className="chip">{t}</span>)}
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-line/[0.04] pt-3 text-[12px] text-faint">
                  <span>{timeAgo(n.updatedAt)}</span>
                  <span>{n.tags.length} tag{n.tags.length !== 1 ? 's' : ''}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="px-8 pb-12">
            <div className="card divide-y divide-line/[0.04] overflow-hidden p-0">
              {visible.map((n, i) => (
                <button key={n.id} onClick={() => navigate('/notes/' + n.id)} className="flex w-full items-center gap-4 px-5 py-3.5 text-left transition-colors hover:bg-hover/[0.03]">
                  <span className="text-[18px]">{noteIcons[i % noteIcons.length]}</span>
                  <div className="flex-1 leading-tight">
                    <div className="flex items-center gap-2 text-[14px] font-medium text-ink">{n.title}{n.pinned && <Star className="h-3 w-3 fill-[#e0b341] text-[#e0b341]" />}</div>
                    <div className="line-clamp-1 text-[12.5px] text-faint">{n.excerpt}</div>
                  </div>
                  <div className="hidden gap-1.5 md:flex">{n.tags.slice(0, 2).map((t) => <span key={t} className="chip">{t}</span>)}</div>
                  <span className="w-20 shrink-0 text-right text-[12px] text-faint">{timeAgo(n.updatedAt)}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
