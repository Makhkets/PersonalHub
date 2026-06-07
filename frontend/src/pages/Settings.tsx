import { Moon, Sun, Monitor, Check, LogOut } from 'lucide-react'
import { useStore } from '@/lib/store'
import { useAuth } from '@/lib/auth'
import { PageHeader } from '@/components/ui'
import { cn } from '@/lib/utils'

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card p-5 shadow-card">
      <h3 className="mb-4 text-[15px] font-semibold text-ink">{title}</h3>
      <div className="space-y-1">{children}</div>
    </div>
  )
}

function Toggle({ on }: { on: boolean }) {
  return (
    <span className={cn('flex h-6 w-10 items-center rounded-full p-0.5 transition-colors', on ? 'bg-accent' : 'bg-hover/[0.1]')}>
      <span className={cn('h-5 w-5 rounded-full bg-white shadow transition-transform', on && 'translate-x-4')} />
    </span>
  )
}

function Row({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between rounded-lg px-2 py-2.5">
      <div>
        <div className="text-[14px] text-ink">{label}</div>
        {hint && <div className="text-[12.5px] text-faint">{hint}</div>}
      </div>
      {children}
    </div>
  )
}

export default function Settings() {
  const { theme, setTheme } = useStore()
  const { user, logout } = useAuth()
  const themes = [
    { id: 'dark', label: 'Dark', Icon: Moon },
    { id: 'light', label: 'Light', Icon: Sun },
    { id: 'system', label: 'System', Icon: Monitor },
  ] as const

  return (
    <div className="flex flex-1 flex-col overflow-y-auto">
      <PageHeader title="Settings" subtitle="Manage your workspace preferences" />
      <div className="mx-auto grid w-full max-w-[820px] grid-cols-1 gap-5 px-10 pb-12 lg:grid-cols-2">
        <div className="lg:col-span-2">
          <Group title="Appearance">
            <div className="grid grid-cols-3 gap-3">
              {themes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  className={cn(
                    'relative flex flex-col items-center gap-2 rounded-xl border p-4 transition-all',
                    theme === t.id ? 'border-accent-ring bg-accent-soft' : 'border-line/[0.06] bg-hover/[0.02] hover:bg-hover/[0.05]',
                  )}
                >
                  {theme === t.id && <Check className="absolute right-2 top-2 h-3.5 w-3.5 text-accent-fg" />}
                  <t.Icon className={cn('h-5 w-5', theme === t.id ? 'text-accent-fg' : 'text-muted')} />
                  <span className={cn('text-[13px]', theme === t.id ? 'text-ink' : 'text-muted')}>{t.label}</span>
                </button>
              ))}
            </div>
          </Group>
        </div>

        <Group title="Editor">
          <Row label="Markdown by default" hint="Open notes in markdown mode"><Toggle on={false} /></Row>
          <Row label="Spell check" hint="Highlight misspelled words"><Toggle on /></Row>
          <Row label="Line numbers" hint="Show in code blocks"><Toggle on /></Row>
        </Group>

        <Group title="General">
          <Row label="Keyboard-first mode" hint="Prioritize shortcuts"><Toggle on /></Row>
          <Row label="Optimistic updates" hint="Instant UI feedback"><Toggle on /></Row>
          <Row label="Reduce motion"><Toggle on={false} /></Row>
        </Group>

        <Group title="Sync & Backup">
          <Row label="Automatic backups" hint="Every 6 hours"><Toggle on /></Row>
          <Row label="End-to-end encryption" hint="Encrypt secrets vault"><Toggle on /></Row>
        </Group>

        <Group title="Account">
          <Row label="Name" hint={user?.name}><span className="text-[13px] text-faint">Active</span></Row>
          <Row label="Email" hint={user?.email}><span className="text-[13px] text-faint">Verified</span></Row>
          <button
            onClick={logout}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg border border-[#cb5b5b]/20 bg-[#cb5b5b]/10 px-3 py-2.5 text-[13px] font-medium text-[#e08a8a] transition-colors hover:bg-[#cb5b5b]/15"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </Group>
      </div>
    </div>
  )
}
