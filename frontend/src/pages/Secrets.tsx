import { useState } from 'react'
import { Search, Plus, Eye, EyeOff, Copy, Check, ShieldCheck, ShieldAlert, Shield, Globe } from 'lucide-react'
import { useStore } from '@/lib/store'
import { PageHeader, AccentButton } from '@/components/ui'
import { cn, timeAgo } from '@/lib/utils'

const strengthMeta = {
  strong: { label: 'Strong', color: '#5bb88a', Icon: ShieldCheck },
  medium: { label: 'Medium', color: '#e0b341', Icon: Shield },
  weak: { label: 'Weak', color: '#cb5b5b', Icon: ShieldAlert },
}

function SecretRow({ s }: { s: any }) {
  const [reveal, setReveal] = useState(false)
  const [copied, setCopied] = useState<'user' | 'pass' | null>(null)
  const meta = strengthMeta[s.strength as keyof typeof strengthMeta]
  const copy = (text: string, which: 'user' | 'pass') => {
    navigator.clipboard.writeText(text); setCopied(which); setTimeout(() => setCopied(null), 1400)
  }
  return (
    <div className="card flex items-center gap-5 p-5 shadow-card transition-colors hover:border-line/[0.1]">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-hover/[0.05]">
        <Globe className="h-5 w-5 text-muted" strokeWidth={1.75} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2.5">
          <span className="truncate text-[15px] font-semibold text-ink">{s.name}</span>
          <span className="flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px]" style={{ background: meta.color + '1f', color: meta.color }}>
            <meta.Icon className="h-3 w-3" /> {meta.label}
          </span>
        </div>
        <div className="mt-1 flex items-center gap-4 text-[13px] text-faint">
          <span className="truncate">{s.url}</span>
          <span>·</span>
          <span>{s.category}</span>
        </div>
      </div>

      <div className="hidden flex-col items-end gap-1.5 md:flex">
        <button onClick={() => copy(s.username, 'user')} className="group flex items-center gap-2 text-[13px] text-muted hover:text-ink">
          <span className="font-mono">{s.username}</span>
          {copied === 'user' ? <Check className="h-3.5 w-3.5 text-accent-fg" /> : <Copy className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100" />}
        </button>
        <div className="flex items-center gap-2 text-[13px] text-muted">
          <span className="font-mono tracking-wide">{reveal ? s.password : '••••••••••••'}</span>
          <button onClick={() => setReveal((r) => !r)} className="text-faint hover:text-ink">{reveal ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}</button>
          <button onClick={() => copy(s.password, 'pass')} className="text-faint hover:text-ink">{copied === 'pass' ? <Check className="h-3.5 w-3.5 text-accent-fg" /> : <Copy className="h-3.5 w-3.5" />}</button>
        </div>
      </div>
      <span className="hidden w-24 shrink-0 text-right text-[12px] text-faint lg:block">{timeAgo(s.updatedAt)}</span>
    </div>
  )
}

export default function Secrets() {
  const { secrets, addSecret } = useStore()
  return (
    <div className="flex flex-1 flex-col overflow-y-auto">
      <PageHeader
        title="Secrets"
        subtitle={`${secrets.length} credentials · End-to-end encrypted`}
        actions={<AccentButton onClick={() => addSecret()}><Plus className="h-4 w-4" /> New Secret</AccentButton>}
      />
      <div className="mx-2 mb-4 flex max-w-[760px] items-center gap-2 px-10">
        <div className="input-base flex flex-1 items-center gap-2 px-3 py-2.5">
          <Search className="h-4 w-4 text-faint" />
          <input placeholder="Search vault..." className="flex-1 bg-transparent text-[14px] text-ink outline-none placeholder:text-faint" />
        </div>
      </div>
      <div className="space-y-3 px-10 pb-12">
        {secrets.map((s) => <SecretRow key={s.id} s={s} />)}
      </div>
    </div>
  )
}
