import { useState } from 'react'
import { Plus, SlidersHorizontal, User } from 'lucide-react'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'
import type { KanbanTask } from '@/lib/types'

const columns: { id: KanbanTask['column']; label: string; dot: string }[] = [
  { id: 'inbox', label: 'Inbox', dot: '#8b8b8e' },
  { id: 'todo', label: 'Todo', dot: '#5b8acb' },
  { id: 'progress', label: 'In Progress', dot: '#e0b341' },
  { id: 'waiting', label: 'Waiting', dot: '#cb7a5b' },
  { id: 'done', label: 'Done', dot: '#5bb88a' },
]

const projects = [
  { name: 'Product Dashboard', count: 12 },
  { name: 'Mobile App', count: 8 },
  { name: 'Design System', count: 6 },
  { name: 'API Gateway', count: 4 },
]

export default function Kanban() {
  const { kanban, updateKanban, addKanban } = useStore()
  const [project, setProject] = useState('Product Dashboard')
  const [dragId, setDragId] = useState<string | null>(null)

  const tasks = kanban.filter((t) => t.project === project)

  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex w-[240px] shrink-0 flex-col border-r border-line/[0.06] px-2 pt-4">
        <div className="px-2 text-[15px] font-semibold text-ink">Kanban</div>
        <div className="section-label px-3 pb-1 pt-4">Projects</div>
        {projects.map((p) => (
          <button key={p.name} onClick={() => setProject(p.name)} className={cn('flex w-full items-center gap-2.5 rounded-[8px] px-3 py-2 text-[13.5px]', project === p.name ? 'bg-accent-soft text-ink' : 'text-muted hover:bg-hover/[0.04] hover:text-ink')}>
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: project === p.name ? '#5b8a7a' : '#8b8b8e' }} />
            <span className="flex-1 text-left">{p.name}</span>
            <span className="text-[11px] text-faint">{p.count}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="flex items-center justify-between px-8 pb-5 pt-8">
          <div>
            <h1 className="text-[28px] font-bold leading-none tracking-[-0.02em] text-ink">{project}</h1>
            <p className="mt-2 text-[14px] text-muted">{tasks.length} tasks · Sprint 14</p>
          </div>
          <button className="btn-ghost flex items-center gap-1.5 px-3 py-2 text-[13px]"><SlidersHorizontal className="h-3.5 w-3.5" /> Filter</button>
        </div>

        <div className="flex flex-1 gap-4 overflow-x-auto px-8 pb-8">
          {columns.map((col) => {
            const colTasks = tasks.filter((t) => t.column === col.id)
            return (
              <div
                key={col.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => { if (dragId) { updateKanban(dragId, { column: col.id }); setDragId(null) } }}
                className="flex w-[280px] shrink-0 flex-col"
              >
                <div className="mb-3 flex items-center gap-2 px-1">
                  <span className="h-2 w-2 rounded-full" style={{ background: col.dot }} />
                  <span className="text-[13px] font-semibold text-ink">{col.label}</span>
                  <span className="ml-auto rounded-md bg-hover/[0.05] px-1.5 py-0.5 text-[11px] text-faint">{colTasks.length}</span>
                </div>
                <div className="flex flex-1 flex-col gap-2.5 rounded-xl">
                  {colTasks.map((t) => (
                    <div
                      key={t.id}
                      draggable
                      onDragStart={() => setDragId(t.id)}
                      onDragEnd={() => setDragId(null)}
                      className={cn(
                        'card cursor-grab p-3.5 shadow-card transition-all hover:border-accent-ring/30 active:cursor-grabbing active:scale-[0.98]',
                        dragId === t.id && 'opacity-40',
                        col.id === 'done' && 'opacity-70',
                      )}
                    >
                      <div className={cn('text-[14px] font-medium leading-snug text-ink', col.id === 'done' && 'line-through opacity-70')}>{t.title}</div>
                      {t.description && <div className="mt-1 text-[12.5px] leading-snug text-faint">{t.description}</div>}
                      {t.tag && <span className="chip mt-2.5 inline-block">{t.tag}</span>}
                      <div className="mt-3 flex items-center justify-between">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-hover/[0.06]"><User className="h-3 w-3 text-faint" /></span>
                        {t.due && <span className={cn('text-[11px]', t.due === 'Today' ? 'text-accent-fg' : 'text-faint')}>{t.due}</span>}
                      </div>
                    </div>
                  ))}
                  <button onClick={() => addKanban(col.id, project)} className="flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-line/[0.08] py-2 text-[12px] text-faint transition-colors hover:border-line/[0.16] hover:text-muted">
                    <Plus className="h-3.5 w-3.5" /> Add task
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
