import { formatProjectCategory } from '@/lib/project-labels'
import { cn } from '@/lib/utils'

interface ProjectPlaceholderPlateProps {
  title: string
  category?: string | null
  index?: number
  className?: string
}

export function ProjectPlaceholderPlate({
  title,
  category,
  index,
  className,
}: ProjectPlaceholderPlateProps) {
  const initials = title
    .split(/\s+/)
    .filter((w) => /[A-Za-z0-9]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')

  return (
    <div
      className={cn(
        'relative w-full h-full bg-[var(--surface)] flex flex-col justify-between p-5 select-none',
        className
      )}
    >
      {/* Corner register ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l border-[var(--accent)] opacity-60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t border-r border-[var(--accent)] opacity-60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-b border-l border-[var(--accent)] opacity-60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b border-r border-[var(--accent)] opacity-60"
      />

      <div className="flex items-center justify-between editorial-label text-[var(--fg-muted)]">
        <span className="tabular-nums">
          {typeof index === 'number' ? `FIG. ${String(index + 1).padStart(2, '0')}` : 'ARCHIVE'}
        </span>
        {category && <span>{formatProjectCategory(category)}</span>}
      </div>

      <div className="flex items-end justify-between gap-4">
        <span
          aria-hidden="true"
          className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[var(--fg)] opacity-15"
        >
          {initials || 'PS'}
        </span>
        <span className="editorial-label text-[var(--fg-muted)] opacity-80">
          Screenshot pending
        </span>
      </div>
    </div>
  )
}
