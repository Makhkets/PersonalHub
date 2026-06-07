import { useState } from 'react'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { PageHeader, AccentButton } from '@/components/ui'
import { cn } from '@/lib/utils'

const events: Record<number, { title: string; color: string }[]> = {
  4: [{ title: 'Architecture Review', color: '#5b8a7a' }],
  9: [{ title: 'Standup', color: '#5b8acb' }],
  10: [{ title: 'Design review', color: '#e0b341' }, { title: 'PR #42', color: '#5b8a7a' }],
  15: [{ title: 'Sprint demo', color: '#cb7a5b' }],
  18: [{ title: '1:1 with lead', color: '#9b8acb' }],
  23: [{ title: 'Release v2', color: '#5bb88a' }],
}

export default function CalendarPage() {
  const [month] = useState('June 2025')
  // June 2025 starts Sunday; show 6 weeks
  const firstWeekday = 0 // Sunday-led grid
  const daysInMonth = 30
  const cells: (number | null)[] = []
  for (let i = 0; i < firstWeekday; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)
  while (cells.length % 7 !== 0) cells.push(null)
  const today = 7
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <PageHeader
        title="Calendar"
        subtitle="June 2025 · 6 events this month"
        actions={
          <>
            <div className="flex items-center gap-1 rounded-[10px] border border-line/[0.06] bg-hover/[0.02] px-1 py-1">
              <button className="rounded-md p-1.5 text-faint hover:bg-hover/[0.06] hover:text-ink"><ChevronLeft className="h-4 w-4" /></button>
              <span className="px-2 text-[13px] font-medium text-ink">{month}</span>
              <button className="rounded-md p-1.5 text-faint hover:bg-hover/[0.06] hover:text-ink"><ChevronRight className="h-4 w-4" /></button>
            </div>
            <AccentButton><Plus className="h-4 w-4" /> Event</AccentButton>
          </>
        }
      />
      <div className="flex-1 overflow-y-auto px-10 pb-10">
        <div className="card overflow-hidden p-0 shadow-card">
          <div className="grid grid-cols-7 border-b border-line/[0.06]">
            {weekdays.map((w) => (
              <div key={w} className="px-4 py-3 text-[12px] font-medium uppercase tracking-wide text-faint">{w}</div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {cells.map((d, i) => {
              const dayEvents = d ? events[d] || [] : []
              const isToday = d === today
              return (
                <div key={i} className={cn('min-h-[116px] border-b border-r border-line/[0.04] p-2.5', i % 7 === 6 && 'border-r-0')}>
                  {d && (
                    <>
                      <span className={cn('inline-flex h-7 w-7 items-center justify-center rounded-full text-[13px]', isToday ? 'bg-accent font-semibold text-[#06120d]' : 'text-muted')}>{d}</span>
                      <div className="mt-1.5 space-y-1">
                        {dayEvents.map((e, j) => (
                          <div key={j} className="flex items-center gap-1.5 rounded-md px-1.5 py-1 text-[11px] text-ink" style={{ background: e.color + '1f' }}>
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: e.color }} />
                            <span className="truncate">{e.title}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
