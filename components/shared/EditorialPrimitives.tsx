import type { ReactNode } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export function EditorialContainer({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={cn('editorial-container', className)}>{children}</div>
}

export function HairlineRule({ className }: { className?: string }) {
  return <hr className={cn('border-0 border-t border-[var(--rule)]', className)} />
}

export function SectionIndexHeader({
  index,
  label,
  title,
  className,
}: {
  index: string
  label: string
  title?: string
  className?: string
}) {
  return (
    <div className={cn('editorial-grid gap-y-4 mb-10 md:mb-14', className)}>
      <div className="col-span-4 md:col-span-3 lg:col-span-3 flex items-center gap-2.5 self-start pt-1.5">
        <span className="editorial-label tabular-nums text-[var(--accent)]">{index}</span>
        <span className="h-px w-5 bg-[var(--rule-strong)]" aria-hidden="true" />
        <span className="editorial-label text-[var(--fg-muted)]">{label}</span>
      </div>
      {title && (
        <div className="col-span-4 md:col-span-5 lg:col-span-9">
          <h2 className="editorial-section-title text-[var(--fg)]">{title}</h2>
        </div>
      )}
    </div>
  )
}

export function EditorialTag({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-1 border border-[var(--rule)] rounded-[2px] editorial-label text-[var(--fg-secondary)]',
        className
      )}
    >
      {children}
    </span>
  )
}

interface EditorialButtonBaseProps {
  children: ReactNode
  variant?: 'primary' | 'secondary'
  className?: string
}

const buttonVariants = {
  primary:
    'bg-[var(--accent-surface)] text-[var(--accent-fg)] border border-[var(--accent-surface)] hover:opacity-90',
  secondary:
    'bg-transparent text-[var(--fg)] border border-[var(--rule-strong)] hover:bg-[var(--surface)] hover:border-[var(--accent)]',
}

export function EditorialLinkButton({
  href,
  children,
  variant = 'primary',
  external = false,
  className,
}: EditorialButtonBaseProps & { href: string; external?: boolean }) {
  const classes = cn(
    'group inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-[2px] editorial-label transition-colors duration-200 whitespace-nowrap min-h-[44px]',
    buttonVariants[variant],
    className
  )

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  )
}
