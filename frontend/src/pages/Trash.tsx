import { Trash2, RotateCcw } from 'lucide-react'
import { useStore } from '@/lib/store'
import { PageHeader, EmptyState } from '@/components/ui'
import { timeAgo } from '@/lib/utils'

export default function Trash() {
  const { notes, restoreNote } = useStore()
  const trashed = notes.filter((n) => n.trashed)

  return (
    <div className="flex flex-1 flex-col overflow-y-auto">
      <PageHeader title="Trash" subtitle={`${trashed.length} items · Auto-deleted after 30 days`} />
      <div className="px-10 pb-12">
        {trashed.length === 0 ? (
          <EmptyState icon={<Trash2 className="h-10 w-10" strokeWidth={1.25} />} title="Trash is empty" hint="Deleted notes will appear here for 30 days." />
        ) : (
          <div className="card divide-y divide-line/[0.04] overflow-hidden p-0 shadow-card">
            {trashed.map((n) => (
              <div key={n.id} className="group flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-hover/[0.03]">
                <Trash2 className="h-4 w-4 text-faint" />
                <div className="flex-1">
                  <div className="text-[14px] font-medium text-ink">{n.title}</div>
                  <div className="text-[12px] text-faint">{n.folder} · deleted {timeAgo(n.updatedAt)}</div>
                </div>
                <button onClick={() => restoreNote(n.id)} className="flex items-center gap-1.5 rounded-lg border border-line/[0.06] px-3 py-1.5 text-[12px] text-muted opacity-0 transition-all hover:bg-hover/[0.06] hover:text-ink group-hover:opacity-100">
                  <RotateCcw className="h-3.5 w-3.5" /> Restore
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
