import { Link2, Lock, Eye, Plus, ExternalLink } from 'lucide-react'
import { useStore } from '@/lib/store'
import { PageHeader, AccentButton } from '@/components/ui'
import { cn } from '@/lib/utils'

export default function Shared() {
  const { sharedLinks } = useStore()
  return (
    <div className="flex flex-1 flex-col overflow-y-auto">
      <PageHeader
        title="Shared Links"
        subtitle={`${sharedLinks.length} active links`}
        actions={<AccentButton><Plus className="h-4 w-4" /> New Link</AccentButton>}
      />
      <div className="px-10 pb-12">
        <div className="card overflow-hidden p-0 shadow-card">
          <div className="grid grid-cols-[1fr_auto_auto_auto] gap-4 border-b border-line/[0.06] px-5 py-3 text-[12px] font-medium uppercase tracking-wide text-faint">
            <span>Title</span><span className="w-24 text-right">Views</span><span className="w-24 text-center">Access</span><span className="w-24 text-right">Expires</span>
          </div>
          {sharedLinks.map((l) => (
            <div key={l.id} className="grid grid-cols-[1fr_auto_auto_auto] items-center gap-4 border-b border-line/[0.03] px-5 py-3.5 transition-colors last:border-0 hover:bg-hover/[0.03]">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[14px] font-medium text-ink">
                  <Link2 className="h-3.5 w-3.5 text-accent-fg" /> {l.title}
                </div>
                <div className="mt-0.5 flex items-center gap-1 font-mono text-[12px] text-faint"><span>{l.url}</span><ExternalLink className="h-3 w-3" /></div>
              </div>
              <span className="flex w-24 items-center justify-end gap-1.5 text-[13px] text-muted"><Eye className="h-3.5 w-3.5 text-faint" /> {l.views}</span>
              <span className="flex w-24 justify-center">
                {l.hasPassword
                  ? <span className="flex items-center gap-1 rounded-md bg-[#e0b341]/15 px-2 py-0.5 text-[11px] text-[#e0b341]"><Lock className="h-3 w-3" /> Password</span>
                  : <span className="rounded-md bg-hover/[0.05] px-2 py-0.5 text-[11px] text-faint">Public</span>}
              </span>
              <span className={cn('w-24 text-right text-[12px]', l.expires === 'Expired' ? 'text-[#cb5b5b]' : 'text-faint')}>{l.expires || 'Never'}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
