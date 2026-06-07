import { ChevronLeft, ChevronRight, GitBranch } from 'lucide-react'
import { useStore } from '@/lib/store'
import { Tag } from './ui'

function MiniCalendar() {
  const today = 4
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  // June 2025 grid starting from prev-month tail
  const cells = [
    26, 27, 28, 29, 30, 31, 1,
    2, 3, 4, 5, 6, 7, 8,
    9, 10, 11, 12, 13, 14, 15,
  ]
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[13px] font-semibold text-ink">June 2025</span>
        <div className="flex gap-1">
          <button className="rounded-md p-1 text-faint hover:bg-hover/[0.06] hover:text-ink">
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button className="rounded-md p-1 text-faint hover:bg-hover/[0.06] hover:text-ink">
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-y-1.5 text-center">
        {days.map((d, i) => (
          <span key={i} className="text-[10px] font-medium text-faint">{d}</span>
        ))}
        {cells.map((n, i) => {
          const dim = i < 6 || n > 8 ? n < 9 && i < 6 : false
          const outMonth = i < 6 || (i >= 14 && n <= 8 && false)
          const isToday = n === today && i >= 7 && i < 14
          return (
            <span
              key={i}
              className={[
                'flex h-7 items-center justify-center rounded-md text-[12px]',
                isToday ? 'bg-accent font-semibold text-[#06120d]' : 'text-muted',
                (i < 6) ? 'text-faint/60' : '',
              ].join(' ')}
            >
              {n}
            </span>
          )
        })}
      </div>
    </div>
  )
}

export default function ContextPanel() {
  const { notes } = useStore()
  const recentTags = ['design', 'architecture', 'frontend', 'product']
  const pinned = notes.find((n) => n.pinned)

  return (
    <aside className="glass hidden h-full w-[280px] shrink-0 flex-col gap-6 overflow-y-auto border-l border-line/[0.06] px-4 py-5 xl:flex">
      <MiniCalendar />

      <div>
        <div className="section-label mb-2.5">Tags</div>
        <div className="flex flex-wrap gap-1.5">
          {recentTags.map((t) => <Tag key={t} label={t} />)}
        </div>
      </div>

      <div>
        <div className="section-label mb-2.5">Backlinks</div>
        <div className="space-y-1">
          {['Sprint Planning Notes', 'Q2 Roadmap Review'].map((b) => (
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
          <div className="flex justify-between">
            <dt className="text-faint">Created</dt>
            <dd className="text-muted">Jun 1, 2025</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-faint">Modified</dt>
            <dd className="text-muted">2 hours ago</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-faint">Words</dt>
            <dd className="text-muted">1,247</dd>
          </div>
        </dl>
      </div>

      {pinned && (
        <div className="mt-auto rounded-xl border border-line/[0.06] bg-hover/[0.02] p-3">
          <div className="section-label mb-1.5">Pinned</div>
          <div className="text-[13px] font-medium text-ink">{pinned.title}</div>
          <div className="mt-0.5 line-clamp-2 text-[12px] text-faint">{pinned.excerpt}</div>
        </div>
      )}
    </aside>
  )
}
