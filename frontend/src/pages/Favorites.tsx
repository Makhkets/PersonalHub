import { useNavigate } from 'react-router-dom'
import { Star, FileText } from 'lucide-react'
import { useStore } from '@/lib/store'
import { PageHeader } from '@/components/ui'
import { timeAgo } from '@/lib/utils'

export default function Favorites() {
  const navigate = useNavigate()
  const { notes } = useStore()
  const favs = notes.filter((n) => n.favorite && !n.trashed)

  return (
    <div className="flex flex-1 flex-col overflow-y-auto">
      <PageHeader title="Favorites" subtitle={`${favs.length} starred items`} />
      <div className="grid grid-cols-1 gap-4 px-10 pb-12 md:grid-cols-2 2xl:grid-cols-3">
        {favs.map((n) => (
          <div key={n.id} onClick={() => navigate('/notes/' + n.id)} className="card group cursor-pointer p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-glow">
            <div className="mb-3 flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-hover/[0.05]"><FileText className="h-4 w-4 text-muted" /></span>
              <Star className="h-4 w-4 fill-[#e0b341] text-[#e0b341]" />
            </div>
            <h3 className="text-[15px] font-semibold text-ink">{n.title}</h3>
            <p className="mt-1 line-clamp-2 text-[13px] text-muted">{n.excerpt}</p>
            <div className="mt-3 flex items-center justify-between border-t border-line/[0.04] pt-3 text-[12px] text-faint">
              <span>{n.folder}</span><span>{timeAgo(n.updatedAt)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
