import { ArrowUpRight } from 'lucide-react'
import type { Experience } from '@/lib/types'
import {
  EditorialContainer,
  SectionIndexHeader,
} from '@/components/shared/EditorialPrimitives'
import { Reveal } from '@/components/shared/Reveal'

function formatPeriod(dateStr: string): string {
  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return dateStr
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
}

export function ExperienceLedger({ experiences }: { experiences: Experience[] }) {
  if (!experiences || experiences.length === 0) return null

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-[var(--rule)] py-20 md:py-28 lg:py-32"
    >
      <EditorialContainer>
        <SectionIndexHeader
          index="04"
          label="Experience"
          title="Work History"
        />
        <span id="experience-heading" className="sr-only">
          Work Experience
        </span>

        <Reveal>
          <ol className="border-t border-b border-[var(--rule)] divide-y divide-[var(--rule)]">
            {experiences.map((exp) => {
              const range = `${formatPeriod(exp.startDate)} — ${
                exp.current ? 'Present' : exp.endDate ? formatPeriod(exp.endDate) : '—'
              }`

              return (
                <li
                  key={exp._id}
                  className="py-8 md:py-10 editorial-grid gap-y-4 items-baseline"
                >
                  <div className="col-span-4 md:col-span-2 lg:col-span-3">
                    <p className="editorial-label tabular-nums text-[var(--fg-muted)]">
                      <time dateTime={exp.startDate}>{formatPeriod(exp.startDate)}</time>
                      {' — '}
                      {exp.current ? (
                        <span className="text-[var(--accent)]">Present</span>
                      ) : exp.endDate ? (
                        <time dateTime={exp.endDate}>{formatPeriod(exp.endDate)}</time>
                      ) : (
                        '—'
                      )}
                    </p>
                    <span className="sr-only">{range}</span>
                    {exp.type && (
                      <p className="editorial-label text-[var(--fg-muted)] opacity-75 mt-1.5">
                        {exp.type}
                      </p>
                    )}
                  </div>

                  <div className="col-span-4 md:col-span-3 lg:col-span-4">
                    <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[var(--fg)]">
                      {exp.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[var(--fg-secondary)] mt-1 inline-flex items-center gap-1.5">
                      {exp.externalUrl ? (
                        <a
                          href={exp.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link"
                        >
                          {exp.company}
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        exp.company
                      )}
                    </p>
                  </div>

                  <div className="col-span-4 md:col-span-3 lg:col-span-5">
                    {exp.location && (
                      <p className="editorial-label text-[var(--fg-muted)] mb-2">
                        {exp.location}
                      </p>
                    )}
                    {exp.description && (
                      <p className="text-sm sm:text-base leading-relaxed text-[var(--fg-secondary)]">
                        {exp.description}
                      </p>
                    )}
                  </div>
                </li>
              )
            })}
          </ol>
        </Reveal>
      </EditorialContainer>
    </section>
  )
}
