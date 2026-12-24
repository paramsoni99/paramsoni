'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ArchiveFiltersProps {
  initialQuery: string
  initialCategory: string
  initialSort: string
  categories: string[]
  totalArchiveCount: number
  hasActiveFilters: boolean
}

function formatCategory(value: string): string {
  return value
    .split('-')
    .map((part) => (part.length > 0 ? part[0].toUpperCase() + part.slice(1) : part))
    .join(' ')
}

export function ArchiveFilters({
  initialQuery,
  initialCategory,
  initialSort,
  categories,
  totalArchiveCount,
  hasActiveFilters,
}: ArchiveFiltersProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [query, setQuery] = useState(initialQuery)

  const navigate = (next: { q?: string; category?: string; sort?: string }) => {
    const params = new URLSearchParams()
    const nextQ = (next.q ?? query).trim()
    const nextCat = next.category ?? initialCategory
    const nextSort = next.sort ?? initialSort

    if (nextQ) params.set('q', nextQ)
    if (nextCat) params.set('category', nextCat)
    if (nextSort && nextSort !== 'order') params.set('sort', nextSort)

    const qs = params.toString()
    startTransition(() => {
      router.push(qs ? `/projects?${qs}` : '/projects', { scroll: false })
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    navigate({ q: query })
  }

  const handleReset = () => {
    setQuery('')
    startTransition(() => {
      router.push('/projects', { scroll: false })
    })
  }

  const showCategories = categories.length > 1
  const showSort = totalArchiveCount > 1

  return (
    <div
      className={cn(
        'border-t border-b border-[var(--rule)] py-5 mb-12 md:mb-16 transition-opacity',
        isPending && 'opacity-70'
      )}
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Search Form */}
        <form
          onSubmit={handleSubmit}
          role="search"
          aria-label="Filter projects"
          className="flex items-center gap-2 w-full lg:max-w-md"
        >
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[var(--fg-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, summary, or tech..."
              aria-label="Search projects"
              className="w-full h-11 pl-10 pr-3 rounded-[2px] border border-[var(--rule-strong)] bg-[var(--bg)] text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)] focus:border-[var(--accent)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--focus-ring)]"
            />
          </div>
          <button
            type="submit"
            className="h-11 px-4 rounded-[2px] border border-[var(--rule-strong)] editorial-label text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer shrink-0"
          >
            Filter
          </button>
        </form>

        {/* Sort + Reset */}
        <div className="flex flex-wrap items-center gap-3">
          {showSort && (
            <label className="inline-flex items-center gap-2">
              <span className="editorial-label text-[var(--fg-muted)]">Sort</span>
              <select
                value={initialSort}
                onChange={(e) => navigate({ sort: e.target.value })}
                aria-label="Sort projects"
                className="h-11 px-3 rounded-[2px] border border-[var(--rule-strong)] bg-[var(--bg)] text-xs font-mono uppercase tracking-[0.06em] text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none cursor-pointer"
              >
                <option value="order">Curated</option>
                <option value="newest">Newest</option>
                <option value="title">Title A–Z</option>
              </select>
            </label>
          )}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 h-11 px-3.5 rounded-[2px] border border-[var(--rule)] editorial-label text-[var(--fg-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Category Filters (shown only when > 1 real CMS category exists) */}
      {showCategories && (
        <div
          role="group"
          aria-label="Filter by category"
          className="mt-4 pt-4 border-t border-[var(--rule)] flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => navigate({ category: '' })}
            aria-pressed={!initialCategory}
            className={cn(
              'px-3 py-1.5 rounded-[2px] border editorial-label transition-colors cursor-pointer',
              !initialCategory
                ? 'border-[var(--accent)] bg-[var(--accent-surface)] text-[var(--accent-fg)]'
                : 'border-[var(--rule)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--rule-strong)]'
            )}
          >
            All
          </button>
          {categories.map((cat) => {
            const active = initialCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => navigate({ category: active ? '' : cat })}
                aria-pressed={active}
                className={cn(
                  'px-3 py-1.5 rounded-[2px] border editorial-label transition-colors cursor-pointer',
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-surface)] text-[var(--accent-fg)]'
                    : 'border-[var(--rule)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--rule-strong)]'
                )}
              >
                {formatCategory(cat)}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
