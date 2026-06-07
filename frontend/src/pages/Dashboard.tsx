import { useNavigate } from 'react-router-dom'
import { Plus, FileText, Image, FileCode } from 'lucide-react'
import { useStore } from '@/lib/store'
import { PageHeader, AccentButton, GhostButton } from '@/components/ui'
import ContextPanel from '@/components/ContextPanel'
import { timeAgo, formatBytes } from '@/lib/utils'

function Widget({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="card flex flex-col p-5 shadow-card">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-[15px] font-semibold text-ink">{title}</h3>
        {action}
      </div>
      {children}
    </div>
  )
}

export default function Dashboard() {
  const navigate = useNavigate()
  const { notes, files, reminders, journal, addNote } = useStore()
  const recentNotes = notes.filter((n) => !n.trashed).slice(0, 3)
  const upcoming = reminders.filter((r) => !r.done).slice(0, 3)
  const favorites = ['Architecture', 'Design System', 'APIs', 'Frontend', 'DevOps', 'Journal 2025']
  const fileIcon = { image: Image, doc: FileText, pdf: FileText } as const

  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex-1 overflow-y-auto">
        <PageHeader
          title="Dashboard"
          subtitle="Welcome back, Rakhim. You have 3 tasks today."
          actions={
            <>
              <GhostButton onClick={() => navigate('/calendar')}>Today</GhostButton>
              <AccentButton onClick={() => { addNote().then((n) => navigate('/notes/' + n.id)) }}>
                <Plus className="h-4 w-4" /> New Note
              </AccentButton>
            </>
          }
        />

        <div className="grid grid-cols-1 gap-5 px-10 pb-12 lg:grid-cols-3">
          {/* Recent Notes */}
          <Widget title="Recent Notes" action={<button onClick={() => navigate('/notes')} className="text-[13px] text-accent-fg hover:underline">View all →</button>}>
            <div className="space-y-2.5">
              {recentNotes.map((n) => (
                <button
                  key={n.id}
                  onClick={() => navigate('/notes/' + n.id)}
                  className="flex w-full items-start gap-3 rounded-xl border border-line/[0.05] bg-hover/[0.02] p-3 text-left transition-colors hover:bg-hover/[0.05]"
                >
                  <div className="flex-1 leading-tight">
                    <div className="text-[14px] font-medium text-ink">{n.title}</div>
                    <div className="mt-1 text-[12px] text-faint">
                      Edited {timeAgo(n.updatedAt)} · {n.tags.length} tags
                    </div>
                  </div>
                  <span className="chip shrink-0">Note</span>
                </button>
              ))}
            </div>
          </Widget>

          {/* Quick Stats */}
          <Widget title="Quick Stats">
            <div className="space-y-4">
              {[
                ['Total Notes', notes.length.toString()],
                ['Journal Entries', '342'],
                ['Snippets', '56'],
                ['Storage Used', '2.4 GB'],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between border-b border-line/[0.04] pb-3 last:border-0 last:pb-0">
                  <span className="text-[14px] text-muted">{label}</span>
                  <span className="text-[22px] font-bold tracking-tight text-ink">{value}</span>
                </div>
              ))}
            </div>
          </Widget>

          {/* Upcoming */}
          <Widget title="Upcoming" action={<button onClick={() => navigate('/reminders')} className="text-[13px] text-accent-fg hover:underline">View all →</button>}>
            <div className="space-y-3.5">
              {upcoming.map((r) => (
                <div key={r.id} className="flex items-start gap-3">
                  <span className="mt-0.5 h-[18px] w-[18px] shrink-0 rounded-[6px] border border-line/[0.12]" />
                  <div className="leading-tight">
                    <div className="text-[14px] font-medium text-ink">{r.title}</div>
                    <div className="mt-0.5 text-[12px] text-faint">{r.due}</div>
                  </div>
                </div>
              ))}
            </div>
          </Widget>

          {/* Recent Files */}
          <Widget title="Recent Files">
            <div className="space-y-1">
              {files.slice(0, 3).map((f) => {
                const Icon = (fileIcon as any)[f.type] || FileCode
                return (
                  <button key={f.id} onClick={() => navigate('/files')} className="flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left transition-colors hover:bg-hover/[0.04]">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-hover/[0.05] text-muted">
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <div className="flex-1 leading-tight">
                      <div className="text-[14px] font-medium text-ink">{f.name}</div>
                      <div className="text-[12px] text-faint">{formatBytes(f.size)} · {timeAgo(f.updatedAt)}</div>
                    </div>
                  </button>
                )
              })}
            </div>
          </Widget>

          {/* Favorites */}
          <Widget title="Favorites" action={<button onClick={() => navigate('/favorites')} className="text-[13px] text-accent-fg hover:underline">View all →</button>}>
            <div className="flex flex-wrap gap-2">
              {favorites.map((f) => (
                <span key={f} className="rounded-lg bg-hover/[0.04] px-3 py-1.5 text-[13px] text-muted transition-colors hover:bg-accent-soft hover:text-accent-fg">
                  {f}
                </span>
              ))}
            </div>
          </Widget>

          {/* Recent Journal */}
          <Widget title="Recent Journal" action={<button onClick={() => navigate('/journal')} className="text-[13px] text-accent-fg hover:underline">View all →</button>}>
            <div className="space-y-2.5">
              {journal.slice(0, 3).map((j) => (
                <button key={j.id} onClick={() => navigate('/journal')} className="flex w-full items-center gap-3 rounded-xl border border-line/[0.05] bg-hover/[0.02] p-3 text-left hover:bg-hover/[0.05]">
                  <div className="flex h-9 w-9 shrink-0 flex-col items-center justify-center rounded-lg bg-hover/[0.04]">
                    <span className="text-[14px] font-bold leading-none text-ink">{j.date.slice(8)}</span>
                  </div>
                  <div className="flex-1 leading-tight">
                    <div className="text-[14px] font-medium text-ink">{j.title}</div>
                    <div className="text-[12px] text-faint">{j.words} words</div>
                  </div>
                </button>
              ))}
            </div>
          </Widget>
        </div>
      </div>
      <ContextPanel />
    </div>
  )
}
