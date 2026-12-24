import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { Education, Certificate, Achievement } from '@/lib/types'
import { EditorialContainer } from '@/components/shared/EditorialPrimitives'
import { Reveal } from '@/components/shared/Reveal'

interface CredentialsPreviewProps {
  education: Education[]
  certificates: Certificate[]
  achievements: Achievement[]
}

function yearOnly(dateStr?: string): string {
  if (!dateStr) return ''
  return String(dateStr).slice(0, 4)
}

export function CredentialsPreview({
  education,
  certificates,
  achievements,
}: CredentialsPreviewProps) {
  const hasEdu = education.length > 0
  const hasCerts = certificates.length > 0
  const hasAch = achievements.length > 0

  if (!hasEdu && !hasCerts && !hasAch) return null

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="border-t border-[var(--rule)] py-20 md:py-28 lg:py-32"
    >
      <EditorialContainer>
        <div className="editorial-grid gap-y-4 mb-10 md:mb-14">
          <div className="col-span-4 md:col-span-3 lg:col-span-3 flex items-center gap-2.5 self-start pt-1.5">
            <span className="editorial-label tabular-nums text-[var(--accent)]">05</span>
            <span className="h-px w-5 bg-[var(--rule-strong)]" aria-hidden="true" />
            <span className="editorial-label text-[var(--fg-muted)]">Credentials</span>
          </div>
          <div className="col-span-4 md:col-span-5 lg:col-span-9 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2
              id="credentials-heading"
              className="editorial-section-title text-[var(--fg)]"
            >
              Education & Recognition
            </h2>
            <Link
              href="/credentials"
              className="editorial-link editorial-label text-[var(--fg-muted)] shrink-0"
            >
              All Credentials
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <Reveal>
          <div className="editorial-grid gap-y-12">
            {hasEdu && (
              <div className="col-span-4 md:col-span-4 lg:col-start-4 lg:col-span-5">
                <h3 className="editorial-label text-[var(--fg-muted)] pb-3 border-b border-[var(--rule)] mb-4">
                  Education
                </h3>
                <ul className="divide-y divide-[var(--rule)]">
                  {education.slice(0, 3).map((edu) => (
                    <li key={edu._id} className="py-4">
                      <p className="font-display text-lg font-semibold text-[var(--fg)]">
                        {edu.degree}
                        {edu.field ? `, ${edu.field}` : ''}
                      </p>
                      <p className="text-sm text-[var(--fg-secondary)] mt-0.5">
                        {edu.institution}
                      </p>
                      <p className="editorial-label tabular-nums text-[var(--fg-muted)] mt-1.5">
                        {yearOnly(edu.startDate)} —{' '}
                        {edu.current ? 'Present' : yearOnly(edu.endDate) || '—'}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(hasCerts || hasAch) && (
              <div className="col-span-4 md:col-span-4 lg:col-span-4">
                <h3 className="editorial-label text-[var(--fg-muted)] pb-3 border-b border-[var(--rule)] mb-4">
                  Certifications & Achievements
                </h3>
                <ul className="divide-y divide-[var(--rule)]">
                  {certificates.slice(0, 3).map((cert) => (
                    <li key={cert._id} className="py-4">
                      <p className="font-medium text-[var(--fg)] flex items-start justify-between gap-2">
                        <span>{cert.name}</span>
                        {cert.credentialUrl && (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Verify ${cert.name}`}
                            className="text-[var(--fg-muted)] hover:text-[var(--accent)] shrink-0"
                          >
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        )}
                      </p>
                      <p className="editorial-label text-[var(--fg-muted)] mt-1 tabular-nums">
                        {cert.issuer} · {yearOnly(cert.issueDate)}
                      </p>
                    </li>
                  ))}
                  {achievements.slice(0, 3).map((ach) => (
                    <li key={ach._id} className="py-4">
                      <p className="font-medium text-[var(--fg)] flex items-start justify-between gap-2">
                        <span>{ach.title}</span>
                        {ach.proofUrl && (
                          <a
                            href={ach.proofUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View proof for ${ach.title}`}
                            className="text-[var(--fg-muted)] hover:text-[var(--accent)] shrink-0"
                          >
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        )}
                      </p>
                      <p className="editorial-label text-[var(--fg-muted)] mt-1 tabular-nums">
                        {ach.organization} · {yearOnly(ach.date)}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Reveal>
      </EditorialContainer>
    </section>
  )
}
