import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { EditorialContainer } from '@/components/shared/EditorialPrimitives'
import { Reveal } from '@/components/shared/Reveal'

interface AboutIntroProps {
  name: string
  title: string
  statement?: string | null
  location?: string | null
}

export function AboutIntro({
  name,
  title,
  statement,
  location,
}: AboutIntroProps) {
  const lead = statement || `${name} — ${title}.`

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-[var(--rule)] py-20 md:py-28 lg:py-32"
    >
      <EditorialContainer>
        <div className="editorial-grid gap-y-8">
          <div className="col-span-4 md:col-span-3 lg:col-span-3 flex flex-col gap-3 pt-1.5">
            <div className="flex items-center gap-2.5">
              <span className="editorial-label tabular-nums text-[var(--accent)]">03</span>
              <span className="h-px w-5 bg-[var(--rule-strong)]" aria-hidden="true" />
              <h2 id="about-heading" className="editorial-label text-[var(--fg-muted)]">
                About
              </h2>
            </div>
            {location && (
              <p className="editorial-label text-[var(--fg-muted)] opacity-80">
                {location}
              </p>
            )}
          </div>

          <Reveal className="col-span-4 md:col-span-5 lg:col-span-8">
            <p className="font-display text-2xl sm:text-3xl lg:text-[34px] font-medium leading-[1.28] tracking-[-0.02em] text-[var(--fg)] max-w-[34ch] mb-8">
              {lead}
            </p>
            <Link
              href="/about"
              className="editorial-link editorial-label text-[var(--fg)]"
            >
              More about me
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </EditorialContainer>
    </section>
  )
}
