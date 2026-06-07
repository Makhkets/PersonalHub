import { Archive, RotateCcw, Plus, Check } from 'lucide-react'
import { useStore } from '@/lib/store'
import { PageHeader, AccentButton } from '@/components/ui'
import { formatBytes, timeAgo } from '@/lib/utils'

export default function Backups() {
  const { backups } = useStore()
  return (
    <div className="flex flex-1 flex-col overflow-y-auto">
      <PageHeader
        title="Backups"
        subtitle="Automatic backups enabled · Last backup 2 hours ago"
        actions={<AccentButton><Plus className="h-4 w-4" /> Back up now</AccentButton>}
      />

      <div className="px-10 pb-6">
        <div className="card flex items-center gap-5 p-5 shadow-card">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft"><Check className="h-6 w-6 text-accent-fg" /></div>
          <div className="flex-1">
            <div className="text-[15px] font-semibold text-ink">All systems backed up</div>
            <div className="text-[13px] text-muted">1,247 items · 248 MB · Next automatic backup in 4 hours</div>
          </div>
          <div className="h-2 w-40 overflow-hidden rounded-full bg-hover/[0.06]">
            <div className="h-full w-full rounded-full bg-gradient-to-r from-[#5b8a7a] to-[#8fc9b4]" />
          </div>
        </div>
      </div>

      <div className="px-10 pb-12">
        <div className="section-label mb-3">Timeline</div>
        <div className="relative pl-7">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-line/[0.08]" />
          <div className="space-y-3">
            {backups.map((b) => (
              <div key={b.id} className="relative">
                <span className="absolute -left-[26px] top-5 h-3 w-3 rounded-full border-2 border-canvas bg-accent shadow-[0_0_8px_rgba(91,138,122,0.5)]" />
                <div className="card group flex items-center gap-4 p-4 shadow-card transition-colors hover:border-line/[0.1]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-hover/[0.04]"><Archive className="h-4.5 w-4.5 text-muted" strokeWidth={1.75} /></div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-[14px] font-medium text-ink">
                      {b.label}
                      <span className={`rounded px-1.5 py-0.5 text-[10px] uppercase ${b.kind === 'manual' ? 'bg-[#5b8acb]/15 text-[#5b8acb]' : 'bg-hover/[0.06] text-faint'}`}>{b.kind}</span>
                    </div>
                    <div className="mt-0.5 text-[12.5px] text-faint">{timeAgo(b.date)} · {b.items} items · {formatBytes(b.size)}</div>
                  </div>
                  <button className="flex items-center gap-1.5 rounded-lg border border-line/[0.06] px-3 py-1.5 text-[12px] text-muted opacity-0 transition-all hover:bg-hover/[0.06] hover:text-ink group-hover:opacity-100">
                    <RotateCcw className="h-3.5 w-3.5" /> Restore
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
