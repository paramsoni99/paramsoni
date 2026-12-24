import { ArrowUpRight } from 'lucide-react'
import type { ExploringItem } from '@/lib/types'
import { EditorialContainer } from '@/components/shared/EditorialPrimitives'
import { Reveal } from '@/components/shared/Reveal'

export function CurrentlyExploring({ items }: { items?: ExploringItem[] | null }) {
  if (!items || items.length === 0) return null

  return (
    <section
      aria-labelledby="exploring-heading"
      className="border-t border-[var(--rule)] bg-[var(--surface)] py-14 md:py-16"
    >
      <EditorialContainer>
        <Reveal>
          <div className="editorial-grid gap-y-6 items-start">
            <div className="col-span-4 md:col-span-3 lg:col-span-3 flex items-center gap-2.5 pt-1">
              <span className="editorial-label tabular-nums text-[var(--accent)]">06</span>
              <span className="h-px w-5 bg-[var(--rule-strong)]" aria-hidden="true" />
              <h2 id="exploring-heading" className="editorial-label text-[var(--fg-muted)]">
                Currently Exploring
              </h2>
            </div>

            <ul className="col-span-4 md:col-span-5 lg:col-span-9 divide-y divide-[var(--rule)] border-t border-b border-[var(--rule)]">
              {items.map((item, idx) => (
                <li
                  key={item._key || item.topic}
                  className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="editorial-label tabular-nums text-[var(--fg-muted)]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <span className="font-medium text-[var(--fg)]">{item.topic}</span>
                      {item.note && (
                        <p className="text-sm text-[var(--fg-secondary)] mt-0.5">{item.note}</p>
                      )}
                    </div>
                  </div>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link editorial-label text-[var(--fg-muted)] shrink-0 ml-8 sm:ml-0"
                    >
                      Reference
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </EditorialContainer>
    </section>
  )
}
