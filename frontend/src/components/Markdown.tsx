import { Copy, Check } from 'lucide-react'
import { useState } from 'react'

function CodeBlock({ lang, code }: { lang: string; code: string }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1400)
  }
  return (
    <div className="my-5 overflow-hidden rounded-xl border border-line/[0.06] bg-[#0d0d0f]">
      <div className="flex items-center justify-between border-b border-line/[0.06] px-4 py-2">
        <span className="font-mono text-[12px] text-faint">{lang || 'code'}</span>
        <button onClick={copy} className="text-faint transition-colors hover:text-ink">
          {copied ? <Check className="h-3.5 w-3.5 text-accent-fg" /> : <Copy className="h-3.5 w-3.5" />}
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-3.5">
        <code className="font-mono text-[13px] leading-[1.6] text-[#c9d1d9]">{code}</code>
      </pre>
    </div>
  )
}

// Lightweight markdown renderer — headings, lists, code fences, bold, inline code.
export default function Markdown({ source }: { source: string }) {
  const blocks: React.ReactNode[] = []
  const lines = source.split('\n')
  let i = 0
  let key = 0

  const inline = (text: string) => {
    const parts: React.ReactNode[] = []
    const regex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g
    let last = 0
    let m: RegExpExecArray | null
    while ((m = regex.exec(text))) {
      if (m.index > last) parts.push(text.slice(last, m.index))
      const t = m[0]
      if (t.startsWith('**')) parts.push(<strong key={key++} className="font-semibold text-ink">{t.slice(2, -2)}</strong>)
      else if (t.startsWith('`')) parts.push(<code key={key++} className="rounded bg-hover/[0.06] px-1.5 py-0.5 font-mono text-[0.85em] text-accent-fg">{t.slice(1, -1)}</code>)
      else parts.push(<em key={key++} className="italic">{t.slice(1, -1)}</em>)
      last = m.index + t.length
    }
    if (last < text.length) parts.push(text.slice(last))
    return parts
  }

  while (i < lines.length) {
    const line = lines[i]
    if (line.startsWith('```')) {
      const lang = line.slice(3).trim()
      const buf: string[] = []
      i++
      while (i < lines.length && !lines[i].startsWith('```')) { buf.push(lines[i]); i++ }
      i++
      blocks.push(<CodeBlock key={key++} lang={lang} code={buf.join('\n')} />)
      continue
    }
    if (line.startsWith('# ')) blocks.push(<h1 key={key++} className="mb-4 mt-1 text-[34px] font-bold tracking-[-0.02em] text-ink">{inline(line.slice(2))}</h1>)
    else if (line.startsWith('## ')) blocks.push(<h2 key={key++} className="mb-3 mt-7 text-[20px] font-semibold text-ink">{inline(line.slice(3))}</h2>)
    else if (line.startsWith('### ')) blocks.push(<h3 key={key++} className="mb-2 mt-5 text-[16px] font-semibold text-ink">{inline(line.slice(4))}</h3>)
    else if (/^[-*] \[[ x]\] /.test(line)) {
      const checked = line.includes('[x]')
      blocks.push(
        <div key={key++} className="my-1.5 flex items-center gap-2.5 text-[15px] text-muted">
          <span className={`flex h-[18px] w-[18px] items-center justify-center rounded-[5px] border ${checked ? 'border-accent bg-accent text-[#06120d]' : 'border-line/[0.15]'}`}>
            {checked && <Check className="h-3 w-3" strokeWidth={3} />}
          </span>
          <span className={checked ? 'line-through opacity-60' : ''}>{inline(line.replace(/^[-*] \[[ x]\] /, ''))}</span>
        </div>,
      )
    }
    else if (/^[-*] /.test(line)) blocks.push(<li key={key++} className="my-1 ml-5 list-disc text-[15px] leading-[1.7] text-muted marker:text-accent">{inline(line.slice(2))}</li>)
    else if (line.trim() === '') blocks.push(<div key={key++} className="h-3" />)
    else blocks.push(<p key={key++} className="my-2 text-[15px] leading-[1.75] text-muted">{inline(line)}</p>)
    i++
  }

  return <div className="prose-hub">{blocks}</div>
}
