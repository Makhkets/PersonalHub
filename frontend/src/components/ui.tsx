import { type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

// Staggered container + item for grid/list entrances.
export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04, delayChildren: 0.02 } },
}
export const fadeUp = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.32, ease: [0.16, 1, 0.3, 1] as const } },
}

// Drop-in animated wrappers.
export function MotionGrid({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <motion.div variants={stagger} initial="hidden" animate="show" className={className}>
      {children}
    </motion.div>
  )
}
export function MotionItem({ className, children, onClick }: { className?: string; children: ReactNode; onClick?: () => void }) {
  return (
    <motion.div variants={fadeUp} onClick={onClick} className={className}>
      {children}
    </motion.div>
  )
}

export function PageHeader({
  title, subtitle, actions,
}: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 px-10 pb-6 pt-8">
      <div>
        <h1 className="text-[28px] font-bold leading-none tracking-[-0.02em] text-ink">{title}</h1>
        {subtitle && <p className="mt-2 text-[14px] text-muted">{subtitle}</p>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  )
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn('card p-5 shadow-card transition-colors', className)}>{children}</div>
  )
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn('chip', className)}>{children}</span>
}

export function Tag({ label }: { label: string }) {
  return <span className="chip">#{label}</span>
}

export function IconButton({
  children, onClick, title, active,
}: { children: ReactNode; onClick?: () => void; title?: string; active?: boolean }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={cn(
        'flex h-9 w-9 items-center justify-center rounded-[10px] border border-line/[0.06] text-muted transition-colors hover:bg-hover/[0.06] hover:text-ink',
        active && 'bg-accent-soft text-accent-fg',
      )}
    >
      {children}
    </button>
  )
}

export function AccentButton({
  children, onClick,
}: { children: ReactNode; onClick?: () => void }) {
  return (
    <button onClick={onClick} className="btn-accent flex items-center gap-1.5 px-3.5 py-2 text-[13px]">
      {children}
    </button>
  )
}

export function GhostButton({
  children, onClick,
}: { children: ReactNode; onClick?: () => void }) {
  return (
    <button onClick={onClick} className="btn-ghost px-3.5 py-2 text-[13px]">
      {children}
    </button>
  )
}

export function ScrollArea({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('h-full overflow-y-auto', className)}>{children}</div>
}

export function EmptyState({ icon, title, hint }: { icon?: ReactNode; title: string; hint?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      {icon && <div className="mb-3 text-faint">{icon}</div>}
      <div className="text-[15px] font-medium text-muted">{title}</div>
      {hint && <div className="mt-1 text-[13px] text-faint">{hint}</div>}
    </div>
  )
}
