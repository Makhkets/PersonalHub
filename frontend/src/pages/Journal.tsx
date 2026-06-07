import { useState } from 'react'
import { Search, Link2, Star, MoreHorizontal, Pencil, GitBranch } from 'lucide-react'
import { useStore } from '@/lib/store'
import Markdown from '@/components/Markdown'
import { cn } from '@/lib/utils'

function Heatmap() {
  // 7 rows x 8 cols, varying intensity
  const intensities = [
    0, 1, 0, 2, 1, 0, 0, 3,
    1, 3, 2, 1, 0, 4, 0, 1,
    0, 0, 1, 2, 3, 1, 0, 0,
    2, 4, 3, 2, 1, 0, 1, 2,
    1, 0, 2, 3, 4, 2, 1, 0,
    0, 1, 0, 1, 2, 0, 0, 1,
    3, 2, 4, 1, 0, 2, 3, 1,
  ]
  const colors = [
    'rgb(var(--hover) / 0.05)',
    'rgba(91,138,122,0.25)',
    'rgba(91,138,122,0.45)',
    'rgba(91,138,122,0.7)',
    'rgba(91,138,122,1)',
  ]
  return (
    <div>
      <div className="grid grid-flow-col grid-rows-7 gap-[3px]" style={{ gridTemplateColumns: 'repeat(8, 1fr)' }}>
        {intensities.map((v, i) => (
          <span key={i} className="aspect-square rounded-[3px]" style={{ background: colors[v] }} />
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between text-[10px] text-faint">
        <span>Less</span>
        <div className="flex gap-[3px]">
          {colors.map((c, i) => <span key={i} className="h-2.5 w-2.5 rounded-[2px]" style={{ background: c }} />)}
        </div>
        <span>More</span>
      </div>
    </div>
  )
}

export default function Journal() {
  const { journal } = useStore()
  const [activeId, setActiveId] = useState(journal[0].id)
  const entry = journal.find((j) => j.id === activeId)!

  const grouped: Record<string, typeof journal> = {}
  journal.forEach((j) => {
    const month = new Date(j.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }).toUpperCase()
    ;(grouped[month] ||= []).push(j)
  })

  const dayName = (d: string) => new Date(d).toLocaleDateString('en-US', { weekday: 'short' })

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Timeline */}
      <div className="flex w-[280px] shrink-0 flex-col border-r border-line/[0.06]">
        <div className="px-4 pb-3 pt-4">
          <div className="text-[15px] font-semibold text-ink">Journal</div>
          <div className="input-base mt-3 flex items-center gap-2 px-3 py-2">
            <Search className="h-3.5 w-3.5 text-faint" />
            <input placeholder="Search entries..." className="flex-1 bg-transparent text-[13px] text-ink outline-none placeholder:text-faint" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-2">
          {Object.entries(grouped).map(([month, entries]) => (
            <div key={month} className="mb-2">
              <div className="section-label px-3 py-2">{month}</div>
              {entries.map((j) => (
                <button
                  key={j.id}
                  onClick={() => setActiveId(j.id)}
                  className={cn(
                    'flex w-full gap-3 rounded-[10px] px-3 py-2.5 text-left transition-colors',
                    j.id === activeId ? 'bg-accent-soft' : 'hover:bg-hover/[0.03]',
                  )}
                >
                  <div className="flex w-9 shrink-0 flex-col items-center">
                    <span className="text-[16px] font-bold leading-none text-ink">{j.date.slice(8)}</span>
                    <span className="mt-0.5 text-[10px] text-faint">{dayName(j.date)}</span>
                  </div>
                  <div className="leading-tight">
                    <div className="text-[13px] font-medium text-ink">{j.title}</div>
                    <div className="mt-0.5 text-[11px] text-faint">{j.words} words{j.tags.length ? ` · ${j.tags.length} tag${j.tags.length > 1 ? 's' : ''}` : ''}</div>
                  </div>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Editor */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="flex items-center justify-between border-b border-line/[0.06] px-6 py-3">
          <div className="flex gap-1 rounded-lg bg-hover/[0.04] p-0.5">
            <button className="rounded-md bg-hover/[0.06] px-3 py-1 text-[13px] font-medium text-ink">Edit</button>
            <button className="rounded-md px-3 py-1 text-[13px] text-faint hover:text-muted">Preview</button>
          </div>
          <div className="flex items-center gap-1">
            <button className="rounded-lg p-2 text-faint hover:bg-hover/[0.05] hover:text-ink"><Link2 className="h-4 w-4" /></button>
            <button className="rounded-lg p-2 text-[#e0b341] hover:bg-hover/[0.05]"><Star className="h-4 w-4 fill-current" /></button>
            <button className="rounded-lg p-2 text-faint hover:bg-hover/[0.05] hover:text-ink"><MoreHorizontal className="h-4 w-4" /></button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-[680px] px-8 py-8">
            <div className="mb-6 flex items-center gap-3 text-[13px]">
              <span className="chip">Journal</span>
              <span className="text-faint">{new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
              <span className="text-faint">·</span>
              <span className="text-faint">{entry.words} words</span>
            </div>
            <h1 className="mb-1 flex items-center gap-2 text-[34px] font-bold tracking-[-0.02em] text-ink">
              {entry.title}
              <Pencil className="h-5 w-5 text-[#e0b341]" />
            </h1>
            <Markdown source={entry.body} />
          </div>
        </div>
      </div>

      {/* Metadata */}
      <aside className="hidden w-[280px] shrink-0 flex-col gap-6 overflow-y-auto border-l border-line/[0.06] px-4 py-5 xl:flex">
        <div>
          <div className="section-label mb-3">Activity</div>
          <Heatmap />
        </div>
        <div>
          <div className="section-label mb-2.5">Tags</div>
          <div className="flex flex-wrap gap-1.5">
            {entry.tags.length ? entry.tags.map((t) => <span key={t} className="chip">#{t}</span>) : <span className="text-[13px] text-faint">No tags</span>}
          </div>
        </div>
        <div>
          <div className="section-label mb-2.5">Linked References</div>
          <div className="space-y-1">
            {['Database Migration Strategy', 'Q3 Technical Roadmap'].map((b) => (
              <button key={b} className="flex w-full items-center gap-2 rounded-md px-1.5 py-1 text-left text-[13px] text-muted hover:bg-hover/[0.04] hover:text-ink">
                <GitBranch className="h-3 w-3 shrink-0 text-faint" />
                <span className="truncate">{b}</span>
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="section-label mb-2.5">Properties</div>
          <dl className="space-y-2 text-[13px]">
            <div className="flex justify-between"><dt className="text-faint">Created</dt><dd className="text-muted">Jun 4, 2025</dd></div>
            <div className="flex justify-between"><dt className="text-faint">Modified</dt><dd className="text-muted">2 hours ago</dd></div>
            <div className="flex justify-between"><dt className="text-faint">Words</dt><dd className="text-muted">{entry.words}</dd></div>
          </dl>
        </div>
      </aside>
    </div>
  )
}
