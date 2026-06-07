import { useState } from 'react'
import { Search, Plus, Copy, Check } from 'lucide-react'
import { useStore } from '@/lib/store'
import { AccentButton } from '@/components/ui'
import { cn, timeAgo } from '@/lib/utils'

const langMeta: Record<string, { badge: string; color: string }> = {
  JavaScript: { badge: 'JS', color: '#e0b341' },
  TypeScript: { badge: 'TS', color: '#5b8acb' },
  Python: { badge: 'PY', color: '#5bb88a' },
  Shell: { badge: 'SH', color: '#9b8acb' },
  SQL: { badge: 'SQL', color: '#cb7a5b' },
}

function SnippetCard({ s }: { s: any }) {
  const [copied, setCopied] = useState(false)
  const meta = langMeta[s.language] || { badge: '<>', color: '#8b8b8e' }
  const lines = s.code.split('\n').length
  const copy = () => { navigator.clipboard.writeText(s.code); setCopied(true); setTimeout(() => setCopied(false), 1400) }
  return (
    <div className="card overflow-hidden p-0 shadow-card transition-all hover:-translate-y-0.5 hover:border-accent-ring/30 hover:shadow-glow">
      <div className="flex items-center justify-between border-b border-line/[0.06] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-6 items-center rounded-md px-1.5 font-mono text-[11px] font-bold" style={{ background: meta.color + '22', color: meta.color }}>{meta.badge}</span>
          <span className="font-mono text-[14px] font-medium text-ink">{s.title}</span>
        </div>
        <button onClick={copy} className="text-faint transition-colors hover:text-ink">
          {copied ? <Check className="h-4 w-4 text-accent-fg" /> : <Copy className="h-4 w-4" />}
        </button>
      </div>
      <pre className="overflow-x-auto bg-[#0d0d0f]/40 px-4 py-3.5"><code className="font-mono text-[13px] leading-[1.6] text-[#c9d1d9]">{s.code}</code></pre>
      <div className="border-t border-line/[0.06] px-4 py-2.5 text-[12px] text-faint">
        Updated {timeAgo(s.updatedAt)} · {lines} lines
      </div>
    </div>
  )
}

export default function Snippets() {
  const { snippets, addSnippet } = useStore()
  const [lang, setLang] = useState('All Snippets')
  const langs = [
    { name: 'All Snippets', count: snippets.length },
    ...Object.keys(langMeta).map((l) => ({ name: l, count: snippets.filter((s) => s.language === l).length })),
  ]
  const visible = lang === 'All Snippets' ? snippets : snippets.filter((s) => s.language === lang)

  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex w-[240px] shrink-0 flex-col border-r border-line/[0.06]">
        <div className="px-4 pb-3 pt-4">
          <div className="text-[15px] font-semibold text-ink">Snippets</div>
          <div className="input-base mt-3 flex items-center gap-2 px-3 py-2">
            <Search className="h-3.5 w-3.5 text-faint" />
            <input placeholder="Search snippets..." className="flex-1 bg-transparent text-[13px] text-ink outline-none placeholder:text-faint" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-2">
          <div className="section-label px-3 py-2">Languages</div>
          {langs.map((l) => (
            <button key={l.name} onClick={() => setLang(l.name)} className={cn('flex w-full items-center gap-2.5 rounded-[8px] px-3 py-2 text-[13.5px]', lang === l.name ? 'bg-accent-soft text-ink' : 'text-muted hover:bg-hover/[0.04] hover:text-ink')}>
              {l.name !== 'All Snippets' && <span className="font-mono text-[10px] font-bold" style={{ color: langMeta[l.name].color }}>{langMeta[l.name].badge}</span>}
              {l.name === 'All Snippets' && <span className="h-1.5 w-1.5 rounded-full bg-accent-fg" />}
              <span className="flex-1 text-left">{l.name}</span>
              <span className="text-[11px] text-faint">{l.count}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="flex items-start justify-between px-8 pb-6 pt-8">
          <div>
            <h1 className="text-[28px] font-bold leading-none tracking-[-0.02em] text-ink">Snippets</h1>
            <p className="mt-2 text-[14px] text-muted">{snippets.length} code snippets across {Object.keys(langMeta).length} languages</p>
          </div>
          <AccentButton onClick={addSnippet}><Plus className="h-4 w-4" /> New Snippet</AccentButton>
        </div>
        <div className="grid grid-cols-1 gap-5 px-8 pb-12 2xl:grid-cols-2">
          {visible.map((s) => <SnippetCard key={s.id} s={s} />)}
        </div>
      </div>
    </div>
  )
}
