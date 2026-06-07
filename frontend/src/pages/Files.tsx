import { useState } from 'react'
import { Plus, LayoutGrid, List, Image, FileText, FileVideo, FileArchive, File, UploadCloud } from 'lucide-react'
import { useStore } from '@/lib/store'
import { PageHeader, AccentButton } from '@/components/ui'
import { cn, formatBytes, timeAgo } from '@/lib/utils'

const typeMeta = {
  image: { Icon: Image, color: '#5bb88a', tint: 'from-[#5bb88a]/20 to-[#5bb88a]/5' },
  pdf: { Icon: FileText, color: '#cb5b5b', tint: 'from-[#cb5b5b]/20 to-[#cb5b5b]/5' },
  doc: { Icon: FileText, color: '#5b8acb', tint: 'from-[#5b8acb]/20 to-[#5b8acb]/5' },
  video: { Icon: FileVideo, color: '#9b8acb', tint: 'from-[#9b8acb]/20 to-[#9b8acb]/5' },
  archive: { Icon: FileArchive, color: '#e0b341', tint: 'from-[#e0b341]/20 to-[#e0b341]/5' },
  other: { Icon: File, color: '#8b8b8e', tint: 'from-white/10 to-white/0' },
}

export default function Files() {
  const { files } = useStore()
  const [view, setView] = useState<'grid' | 'list'>('grid')

  return (
    <div className="flex flex-1 flex-col overflow-y-auto">
      <PageHeader
        title="Files"
        subtitle={`${files.length} items · 2.4 GB of 10 GB used`}
        actions={
          <>
            <div className="flex rounded-[10px] border border-line/[0.06] bg-hover/[0.02] p-0.5">
              <button onClick={() => setView('grid')} className={cn('rounded-[8px] p-1.5', view === 'grid' ? 'bg-hover/[0.06] text-ink' : 'text-faint')}><LayoutGrid className="h-4 w-4" /></button>
              <button onClick={() => setView('list')} className={cn('rounded-[8px] p-1.5', view === 'list' ? 'bg-hover/[0.06] text-ink' : 'text-faint')}><List className="h-4 w-4" /></button>
            </div>
            <AccentButton><Plus className="h-4 w-4" /> Upload</AccentButton>
          </>
        }
      />

      {view === 'grid' ? (
        <div className="grid grid-cols-2 gap-5 px-10 pb-12 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5">
          {files.map((f) => {
            const meta = typeMeta[f.type]
            return (
              <div key={f.id} className="group cursor-pointer">
                <div className={cn('relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-line/[0.06] bg-gradient-to-br shadow-card transition-all group-hover:-translate-y-0.5 group-hover:shadow-glow', meta.tint)}>
                  <meta.Icon className="h-10 w-10" strokeWidth={1.5} style={{ color: meta.color }} />
                  <span className="absolute bottom-2 right-2 rounded-md bg-black/40 px-1.5 py-0.5 text-[10px] font-medium uppercase text-white/70 backdrop-blur">{f.type}</span>
                </div>
                <div className="mt-2.5 px-0.5">
                  <div className="truncate text-[13.5px] font-medium text-ink">{f.name}</div>
                  <div className="text-[12px] text-faint">{formatBytes(f.size)} · {timeAgo(f.updatedAt)}</div>
                </div>
              </div>
            )
          })}
          <div className="flex aspect-[4/3] cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-line/[0.12] text-faint transition-colors hover:border-accent-ring/40 hover:text-accent-fg">
            <UploadCloud className="h-7 w-7" strokeWidth={1.5} />
            <span className="text-[12px]">Drop files</span>
          </div>
        </div>
      ) : (
        <div className="px-10 pb-12">
          <div className="card divide-y divide-line/[0.04] overflow-hidden p-0">
            {files.map((f) => {
              const meta = typeMeta[f.type]
              return (
                <button key={f.id} className="flex w-full items-center gap-4 px-5 py-3 text-left transition-colors hover:bg-hover/[0.03]">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-hover/[0.04]"><meta.Icon className="h-4.5 w-4.5" style={{ color: meta.color }} strokeWidth={1.75} /></span>
                  <span className="flex-1 truncate text-[14px] font-medium text-ink">{f.name}</span>
                  <span className="w-24 text-[12px] text-faint">{f.folder}</span>
                  <span className="w-20 text-right text-[12px] text-faint">{formatBytes(f.size)}</span>
                  <span className="w-24 text-right text-[12px] text-faint">{timeAgo(f.updatedAt)}</span>
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
