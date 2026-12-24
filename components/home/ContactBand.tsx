import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { OtherSocialUrl, SocialLink } from '@/lib/types'
import {
  EditorialContainer,
  EditorialLinkButton,
} from '@/components/shared/EditorialPrimitives'
import { CopyEmailButton } from '@/components/shared/CopyEmailButton'
import { Reveal } from '@/components/shared/Reveal'

interface ContactBandProps {
  email?: string | null
  availability?: string | null
  availabilityNote?: string | null
  githubUrl?: string | null
  linkedinUrl?: string | null
  otherSocialUrls?: OtherSocialUrl[] | null
  socialLinks?: SocialLink[]
}

const AVAILABILITY_LABELS: Record<string, string> = {
  open: 'Open to opportunities',
  freelance: 'Available for freelance',
  unavailable: 'Currently unavailable',
}

export function ContactBand({
  email,
  availability,
  availabilityNote,
  githubUrl,
  linkedinUrl,
  otherSocialUrls = [],
  socialLinks = [],
}: ContactBandProps) {
  const links: Array<{ label: string; url: string }> = []
  const seen = new Set<string>()
  const add = (label: string, url?: string | null) => {
    if (!url || seen.has(url)) return
    seen.add(url)
    links.push({ label, url })
  }

  for (const s of socialLinks) add(s.label || s.platform, s.url)
  add('GitHub', githubUrl)
  add('LinkedIn', linkedinUrl)
  if (otherSocialUrls) {
    for (const s of otherSocialUrls) add(s.label, s.url)
  }

  const showAvailability =
    availability && availability !== 'hidden' && AVAILABILITY_LABELS[availability]

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[var(--rule-strong)] py-20 md:py-28 lg:py-32"
    >
      <EditorialContainer>
        <Reveal>
          <div className="editorial-grid gap-y-10 items-end">
            <div className="col-span-4 md:col-span-5 lg:col-span-8">
              <div className="flex items-center gap-2.5 mb-6">
                <span className="editorial-label tabular-nums text-[var(--accent)]">07</span>
                <span className="h-px w-5 bg-[var(--rule-strong)]" aria-hidden="true" />
                <span className="editorial-label text-[var(--fg-muted)]">Contact</span>
              </div>

              <h2
                id="contact-heading"
                className="editorial-page-title text-[var(--fg)] mb-5"
              >
                Let&apos;s work together.
              </h2>

              {showAvailability && (
                <p className="inline-flex items-center gap-2 editorial-label text-[var(--fg-secondary)] mb-4">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{AVAILABILITY_LABELS[availability]}</span>
                  {availabilityNote && (
                    <span className="text-[var(--fg-muted)]">— {availabilityNote}</span>
                  )}
                </p>
              )}

              {email && (
                <p className="font-mono text-base sm:text-lg text-[var(--fg-secondary)] mt-2">
                  {email}
                </p>
              )}
            </div>

            <div className="col-span-4 md:col-span-3 lg:col-span-4 flex flex-col items-start md:items-end gap-4">
              <div className="flex flex-wrap items-center gap-3">
                {email ? (
                  <>
                    <EditorialLinkButton href={`mailto:${email}`} variant="primary" external>
                      Send Email
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </EditorialLinkButton>
                    <CopyEmailButton email={email} />
                  </>
                ) : (
                  <EditorialLinkButton href="/contact" variant="primary">
                    Contact Details
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </EditorialLinkButton>
                )}
              </div>

              {links.length > 0 && (
                <div className="flex flex-wrap items-center md:justify-end gap-x-5 gap-y-2 pt-2">
                  {links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link editorial-label text-[var(--fg-muted)]"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}

              {!email && links.length === 0 && (
                <Link
                  href="/projects"
                  className="editorial-link editorial-label text-[var(--fg-muted)]"
                >
                  Browse Projects
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </Reveal>
      </EditorialContainer>
    </section>
  )
}
