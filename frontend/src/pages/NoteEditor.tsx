import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Star, Pin, Link2, MoreHorizontal, Trash2 } from 'lucide-react'
import { useStore } from '@/lib/store'
import Markdown from '@/components/Markdown'
import { cn, formatDate, timeAgo } from '@/lib/utils'

export default function NoteEditor() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { notes, updateNote, togglePin, toggleFav, trashNote } = useStore()
  const note = notes.find((n) => n.id === id)
  const [mode, setMode] = useState<'edit' | 'preview'>('preview')

  if (!note) {
    return <div className="flex flex-1 items-center justify-center text-muted">Note not found</div>
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b border-line/[0.06] px-6 py-3">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/notes')} className="rounded-lg p-2 text-faint hover:bg-hover/[0.05] hover:text-ink"><ArrowLeft className="h-4 w-4" /></button>
          <div className="flex gap-1 rounded-lg bg-hover/[0.04] p-0.5">
            <button onClick={() => setMode('edit')} className={cn('rounded-md px-3 py-1 text-[13px]', mode === 'edit' ? 'bg-hover/[0.06] font-medium text-ink' : 'text-faint hover:text-muted')}>Markdown</button>
            <button onClick={() => setMode('preview')} className={cn('rounded-md px-3 py-1 text-[13px]', mode === 'preview' ? 'bg-hover/[0.06] font-medium text-ink' : 'text-faint hover:text-muted')}>Preview</button>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={() => togglePin(note.id)} className={cn('rounded-lg p-2 hover:bg-hover/[0.05]', note.pinned ? 'text-accent-fg' : 'text-faint hover:text-ink')}><Pin className="h-4 w-4" /></button>
          <button onClick={() => toggleFav(note.id)} className={cn('rounded-lg p-2 hover:bg-hover/[0.05]', note.favorite ? 'text-[#e0b341]' : 'text-faint hover:text-ink')}><Star className={cn('h-4 w-4', note.favorite && 'fill-current')} /></button>
          <button className="rounded-lg p-2 text-faint hover:bg-hover/[0.05] hover:text-ink"><Link2 className="h-4 w-4" /></button>
          <button onClick={() => { trashNote(note.id); navigate('/notes') }} className="rounded-lg p-2 text-faint hover:bg-hover/[0.05] hover:text-ink"><Trash2 className="h-4 w-4" /></button>
          <button className="rounded-lg p-2 text-faint hover:bg-hover/[0.05] hover:text-ink"><MoreHorizontal className="h-4 w-4" /></button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-[720px] px-10 py-10">
            <div className="mb-5 flex flex-wrap items-center gap-2 text-[13px]">
              <span className="chip">{note.folder}</span>
              {note.tags.map((t) => <span key={t} className="chip">#{t}</span>)}
              <span className="text-faint">· edited {timeAgo(note.updatedAt)}</span>
            </div>
            {mode === 'edit' ? (
              <textarea
                value={note.body}
                onChange={(e) => updateNote(note.id, { body: e.target.value })}
                spellCheck={false}
                className="min-h-[60vh] w-full resize-none bg-transparent font-mono text-[14px] leading-[1.75] text-ink outline-none placeholder:text-faint"
              />
            ) : (
              <Markdown source={note.body} />
            )}
          </div>
        </div>

        <aside className="hidden w-[280px] shrink-0 flex-col gap-6 overflow-y-auto border-l border-line/[0.06] px-4 py-5 lg:flex">
          <div>
            <div className="section-label mb-2.5">Properties</div>
            <dl className="space-y-2 text-[13px]">
              <div className="flex justify-between"><dt className="text-faint">Created</dt><dd className="text-muted">{formatDate(note.createdAt)}</dd></div>
              <div className="flex justify-between"><dt className="text-faint">Modified</dt><dd className="text-muted">{timeAgo(note.updatedAt)}</dd></div>
              <div className="flex justify-between"><dt className="text-faint">Folder</dt><dd className="text-muted">{note.folder}</dd></div>
              <div className="flex justify-between"><dt className="text-faint">Words</dt><dd className="text-muted">{note.body.split(/\s+/).filter(Boolean).length}</dd></div>
            </dl>
          </div>
          <div>
            <div className="section-label mb-2.5">Tags</div>
            <div className="flex flex-wrap gap-1.5">
              {note.tags.length ? note.tags.map((t) => <span key={t} className="chip">#{t}</span>) : <span className="text-[13px] text-faint">No tags</span>}
            </div>
          </div>
          <div>
            <div className="section-label mb-2.5">Backlinks</div>
            <div className="space-y-1 text-[13px] text-muted">
              <div className="rounded-md px-1.5 py-1 hover:bg-hover/[0.04]">Sprint Planning Notes</div>
              <div className="rounded-md px-1.5 py-1 hover:bg-hover/[0.04]">Q2 Roadmap Review</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
