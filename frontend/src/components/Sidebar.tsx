import { NavLink, useNavigate } from 'react-router-dom'
import { Search, LogOut } from 'lucide-react'
import { navGroups } from '@/lib/nav'
import { cn } from '@/lib/utils'
import { useAuth } from '@/lib/auth'

export default function Sidebar({ onSearch }: { onSearch: () => void }) {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const initials = (user?.name || 'U')
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <aside className="glass flex h-full w-[280px] shrink-0 flex-col border-r border-line/[0.06]">
      {/* Header */}
      <div className="flex items-center gap-2.5 px-4 pb-3 pt-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-gradient-to-br from-[#6b9a8a] to-[#5b8a7a] text-[15px] font-bold text-[#06120d] shadow-sm">
          P
        </div>
        <span className="text-[15px] font-semibold tracking-tight text-ink">Personal Hub</span>
      </div>

      {/* Search */}
      <div className="px-3 pb-2">
        <button
          onClick={onSearch}
          className="input-base flex w-full items-center gap-2 px-3 py-2 text-left"
        >
          <Search className="h-3.5 w-3.5 text-faint" />
          <span className="flex-1 text-[13px] text-faint">Search...</span>
          <kbd className="rounded bg-hover/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-faint">⌘K</kbd>
        </button>
      </div>

      {/* Nav */}
      <nav className="no-scrollbar flex-1 overflow-y-auto px-2 py-1">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-1">
            {group.label && <div className="section-label px-3 pb-1 pt-3">{group.label}</div>}
            {group.items.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={(e) => { e.preventDefault(); navigate(item.path) }}
                className={({ isActive }) => cn('nav-item', isActive && 'active')}
              >
                <item.icon className="h-[16px] w-[16px] shrink-0" strokeWidth={1.75} />
                <span className="flex-1">{item.label}</span>
                {item.shortcut && (
                  <span className="font-mono text-[11px] text-faint">{item.shortcut}</span>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      {/* User */}
      <div className="group mt-auto flex items-center gap-3 border-t border-line/[0.06] px-3 py-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#4a6f62] to-[#5b8a7a] text-[12px] font-semibold text-[#06120d]">
          {initials}
        </div>
        <div className="min-w-0 flex-1 leading-tight">
          <div className="truncate text-[13px] font-medium text-ink">{user?.name}</div>
          <div className="truncate text-[11px] text-faint">{user?.email}</div>
        </div>
        <button
          onClick={logout}
          title="Sign out"
          className="rounded-md p-1.5 text-faint opacity-0 transition-all hover:bg-hover/[0.06] hover:text-ink group-hover:opacity-100"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </aside>
  )
}
