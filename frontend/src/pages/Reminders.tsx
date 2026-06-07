import { Plus, Check, Repeat } from 'lucide-react'
import { useStore } from '@/lib/store'
import { PageHeader, AccentButton } from '@/components/ui'
import { cn } from '@/lib/utils'

export default function Reminders() {
  const { reminders, toggleReminder, addReminder } = useStore()
  const lists = ['Work', 'Personal']
  const active = reminders.filter((r) => !r.done)
  const done = reminders.filter((r) => r.done)

  const Row = ({ r }: { r: any }) => (
    <div className="flex items-center gap-3.5 rounded-xl px-4 py-3 transition-colors hover:bg-hover/[0.03]">
      <button
        onClick={() => toggleReminder(r.id)}
        className={cn(
          'flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border transition-all',
          r.done ? 'border-accent bg-accent text-[#06120d]' : 'border-line/[0.18] hover:border-accent',
        )}
      >
        {r.done && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
      </button>
      <div className="flex-1 leading-tight">
        <div className={cn('text-[14.5px] font-medium text-ink', r.done && 'text-muted line-through')}>{r.title}</div>
        <div className="mt-0.5 flex items-center gap-2 text-[12.5px] text-faint">
          <span>{r.due}</span>
          {r.recurring && <span className="flex items-center gap-1 text-accent-fg"><Repeat className="h-3 w-3" /> {r.recurring}</span>}
        </div>
      </div>
      <span className="rounded-md bg-hover/[0.05] px-2 py-0.5 text-[11px] text-faint">{r.list}</span>
    </div>
  )

  return (
    <div className="flex flex-1 flex-col overflow-y-auto">
      <PageHeader
        title="Reminders"
        subtitle={`${active.length} active · ${done.length} completed`}
        actions={<AccentButton onClick={() => addReminder()}><Plus className="h-4 w-4" /> New Reminder</AccentButton>}
      />
      <div className="mx-auto w-full max-w-[760px] px-10 pb-12">
        <div className="card overflow-hidden p-2 shadow-card">
          <div className="section-label px-4 py-2">Scheduled</div>
          <div className="divide-y divide-line/[0.03]">{active.map((r) => <Row key={r.id} r={r} />)}</div>
        </div>

        {done.length > 0 && (
          <div className="card mt-5 overflow-hidden p-2 shadow-card">
            <div className="section-label px-4 py-2">Completed</div>
            <div className="divide-y divide-line/[0.03]">{done.map((r) => <Row key={r.id} r={r} />)}</div>
          </div>
        )}
      </div>
    </div>
  )
}
