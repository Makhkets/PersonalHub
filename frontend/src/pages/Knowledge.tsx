import { useEffect, useRef, useState } from 'react'
import { Search, Network, List } from 'lucide-react'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'

interface GNode { id: string; x: number; y: number; vx: number; vy: number; r: number; title: string; cat: string }

const catColor: Record<string, string> = {
  Engineering: '#5b8a7a',
  Planning: '#5b8acb',
  Design: '#9b8acb',
}

function Graph({ articles, onSelect, selected }: { articles: any[]; onSelect: (id: string) => void; selected: string | null }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const nodesRef = useRef<GNode[]>([])
  const rafRef = useRef<number>(0)
  const sizeRef = useRef({ w: 0, h: 0 })
  const hoverRef = useRef<string | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    const parent = canvas.parentElement!

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      const w = parent.clientWidth, h = parent.clientHeight
      sizeRef.current = { w, h }
      canvas.width = w * dpr; canvas.height = h * dpr
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    // init nodes
    const { w, h } = sizeRef.current
    nodesRef.current = articles.map((a, i) => ({
      id: a.id, title: a.title, cat: a.category,
      x: w / 2 + Math.cos((i / articles.length) * Math.PI * 2) * 260 + (Math.random() - 0.5) * 40,
      y: h / 2 + Math.sin((i / articles.length) * Math.PI * 2) * 200 + (Math.random() - 0.5) * 40,
      vx: 0, vy: 0, r: 6 + a.links.length * 1.6,
    }))

    const edges: [string, string][] = []
    articles.forEach((a) => a.links.forEach((l: string) => {
      if (!edges.some(([x, y]) => (x === l && y === a.id))) edges.push([a.id, l])
    }))

    let particles: { e: [string, string]; t: number; speed: number }[] = edges.map((e) => ({ e, t: Math.random(), speed: 0.002 + Math.random() * 0.003 }))

    const step = () => {
      const nodes = nodesRef.current
      const { w, h } = sizeRef.current
      // forces
      for (const n of nodes) {
        for (const m of nodes) {
          if (n === m) continue
          const dx = n.x - m.x, dy = n.y - m.y
          const d2 = dx * dx + dy * dy || 1
          const f = 5200 / d2
          n.vx += (dx / Math.sqrt(d2)) * f * 0.02
          n.vy += (dy / Math.sqrt(d2)) * f * 0.02
        }
        // center gravity
        n.vx += (w / 2 - n.x) * 0.0010
        n.vy += (h / 2 - n.y) * 0.0010
      }
      for (const [a, b] of edges) {
        const na = nodes.find((n) => n.id === a)!, nb = nodes.find((n) => n.id === b)!
        const dx = nb.x - na.x, dy = nb.y - na.y
        const d = Math.sqrt(dx * dx + dy * dy) || 1
        const f = (d - 190) * 0.006
        na.vx += (dx / d) * f; na.vy += (dy / d) * f
        nb.vx -= (dx / d) * f; nb.vy -= (dy / d) * f
      }
      for (const n of nodes) {
        n.vx *= 0.86; n.vy *= 0.86
        n.x += n.vx; n.y += n.vy
        n.x = Math.max(40, Math.min(w - 40, n.x))
        n.y = Math.max(40, Math.min(h - 40, n.y))
      }

      // draw
      ctx.clearRect(0, 0, w, h)
      // edges
      for (const [a, b] of edges) {
        const na = nodes.find((n) => n.id === a)!, nb = nodes.find((n) => n.id === b)!
        const hot = hoverRef.current === a || hoverRef.current === b || selected === a || selected === b
        const grad = ctx.createLinearGradient(na.x, na.y, nb.x, nb.y)
        grad.addColorStop(0, hot ? 'rgba(91,138,122,0.5)' : 'rgba(91,138,122,0.12)')
        grad.addColorStop(1, hot ? 'rgba(91,138,122,0.5)' : 'rgba(91,138,122,0.12)')
        ctx.strokeStyle = grad
        ctx.lineWidth = hot ? 1.4 : 0.8
        ctx.beginPath(); ctx.moveTo(na.x, na.y); ctx.lineTo(nb.x, nb.y); ctx.stroke()
      }
      // particles
      for (const p of particles) {
        const na = nodes.find((n) => n.id === p.e[0])!, nb = nodes.find((n) => n.id === p.e[1])!
        p.t += p.speed; if (p.t > 1) p.t = 0
        const px = na.x + (nb.x - na.x) * p.t, py = na.y + (nb.y - na.y) * p.t
        ctx.fillStyle = 'rgba(143,201,180,0.8)'
        ctx.beginPath(); ctx.arc(px, py, 1.4, 0, Math.PI * 2); ctx.fill()
      }
      // nodes
      for (const n of nodes) {
        const color = catColor[n.cat] || '#5b8a7a'
        const hot = hoverRef.current === n.id || selected === n.id
        // glow
        ctx.shadowBlur = hot ? 24 : 12
        ctx.shadowColor = color
        ctx.fillStyle = color
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill()
        ctx.shadowBlur = 0
        // ring
        ctx.strokeStyle = 'rgba(255,255,255,0.25)'
        ctx.lineWidth = 1
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.stroke()
        // label
        if (hot || n.r > 9) {
          ctx.fillStyle = hot ? 'rgba(232,232,234,0.95)' : 'rgba(232,232,234,0.5)'
          ctx.font = '11px Inter, sans-serif'
          ctx.textAlign = 'center'
          ctx.fillText(n.title, n.x, n.y + n.r + 14)
        }
      }
      rafRef.current = requestAnimationFrame(step)
    }
    step()

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      const mx = e.clientX - rect.left, my = e.clientY - rect.top
      hoverRef.current = nodesRef.current.find((n) => Math.hypot(n.x - mx, n.y - my) < n.r + 6)?.id ?? null
      canvas.style.cursor = hoverRef.current ? 'pointer' : 'default'
    }
    const onClick = () => { if (hoverRef.current) onSelect(hoverRef.current) }
    canvas.addEventListener('mousemove', onMove)
    canvas.addEventListener('click', onClick)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', onMove)
      canvas.removeEventListener('click', onClick)
    }
  }, [articles, onSelect, selected])

  return <canvas ref={canvasRef} className="absolute inset-0" />
}

export default function Knowledge() {
  const { kb } = useStore()
  const [view, setView] = useState<'graph' | 'list'>('graph')
  const [selected, setSelected] = useState<string | null>(null)
  const selectedArticle = kb.find((a) => a.id === selected)

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div className="flex items-center justify-between px-8 pb-5 pt-8">
        <div>
          <h1 className="text-[28px] font-bold leading-none tracking-[-0.02em] text-ink">Knowledge Base</h1>
          <p className="mt-2 text-[14px] text-muted">{kb.length} articles · {kb.reduce((a, k) => a + k.links.length, 0)} connections</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="input-base flex items-center gap-2 px-3 py-2">
            <Search className="h-3.5 w-3.5 text-faint" />
            <input placeholder="Search graph..." className="w-40 bg-transparent text-[13px] text-ink outline-none placeholder:text-faint" />
          </div>
          <div className="flex rounded-[10px] border border-line/[0.06] bg-hover/[0.02] p-0.5">
            <button onClick={() => setView('graph')} className={cn('rounded-[8px] p-1.5', view === 'graph' ? 'bg-hover/[0.06] text-ink' : 'text-faint')}><Network className="h-4 w-4" /></button>
            <button onClick={() => setView('list')} className={cn('rounded-[8px] p-1.5', view === 'list' ? 'bg-hover/[0.06] text-ink' : 'text-faint')}><List className="h-4 w-4" /></button>
          </div>
        </div>
      </div>

      {view === 'graph' ? (
        <div className="relative mx-8 mb-8 flex-1 overflow-hidden rounded-2xl border border-line/[0.06] bg-[#060607]">
          <Graph articles={kb} onSelect={setSelected} selected={selected} />
          {/* Legend */}
          <div className="absolute left-4 top-4 flex flex-col gap-2 rounded-xl border border-line/[0.06] bg-panel/60 p-3 backdrop-blur">
            {Object.entries(catColor).map(([cat, color]) => (
              <div key={cat} className="flex items-center gap-2 text-[12px] text-muted">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: color, boxShadow: `0 0 8px ${color}` }} />
                {cat}
              </div>
            ))}
          </div>
          {selectedArticle && (
            <div className="absolute bottom-4 right-4 w-72 animate-pop-in rounded-xl border border-line/[0.08] bg-panel/90 p-4 backdrop-blur-xl">
              <div className="mb-1 text-[11px] uppercase tracking-wide" style={{ color: catColor[selectedArticle.category] }}>{selectedArticle.category}</div>
              <div className="text-[15px] font-semibold text-ink">{selectedArticle.title}</div>
              <div className="mt-1 text-[13px] text-muted">{selectedArticle.excerpt}</div>
              <div className="mt-2.5 text-[12px] text-faint">{selectedArticle.links.length} linked references</div>
            </div>
          )}
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto px-8 pb-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
            {kb.map((a) => (
              <div key={a.id} className="card cursor-pointer p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-glow" onClick={() => { setSelected(a.id); setView('graph') }}>
                <div className="mb-2 text-[11px] uppercase tracking-wide" style={{ color: catColor[a.category] }}>{a.category}</div>
                <h3 className="text-[16px] font-semibold text-ink">{a.title}</h3>
                <p className="mt-1.5 text-[13.5px] text-muted">{a.excerpt}</p>
                <div className="mt-3 text-[12px] text-faint">{a.links.length} linked references</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
