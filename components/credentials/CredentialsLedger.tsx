'use client'

import { useState } from 'react'
import { ArrowUpRight, FileText } from 'lucide-react'
import type { Education, Certificate, Achievement } from '@/lib/types'
import { urlFor } from '@/lib/sanity'
import { cn } from '@/lib/utils'

type FilterKey = 'all' | 'education' | 'certificates' | 'achievements' | 'hackathons'

interface CredentialsLedgerProps {
  education: Education[]
  certificates: Certificate[]
  achievements: Achievement[]
}

function formatDate(dateStr?: string): string {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return dateStr
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
}

export function CredentialsLedger({
  education,
  certificates,
  achievements,
}: CredentialsLedgerProps) {
  const [filter, setFilter] = useState<FilterKey>('all')

  const competitions = achievements.filter(
    (a) => a.category === 'hackathon' || a.category === 'competition'
  )
  const generalAchievements = achievements.filter(
    (a) => a.category !== 'hackathon' && a.category !== 'competition'
  )

  const totalCount = education.length + certificates.length + achievements.length

  const allGroups: Array<{ key: FilterKey; label: string; count: number }> = [
    { key: 'education', label: 'Education', count: education.length },
    { key: 'certificates', label: 'Certifications', count: certificates.length },
    { key: 'achievements', label: 'Achievements', count: generalAchievements.length },
    { key: 'hackathons', label: 'Hackathons & Competitions', count: competitions.length },
  ]
  const availableGroups = allGroups.filter((g) => g.count > 0)

  const showFilterBar = totalCount >= 4 && availableGroups.length >= 2

  if (totalCount === 0) {
    return (
      <div className="border-t border-b border-[var(--rule)] py-16 md:py-24">
        <p className="font-display text-2xl font-medium text-[var(--fg)] mb-3">
          Credentials are currently being curated.
        </p>
        <p className="text-sm sm:text-base text-[var(--fg-muted)] max-w-[56ch]">
          Published education, certifications, achievements, and competition records from
          Sanity Studio will appear here automatically.
        </p>
      </div>
    )
  }

  const showEdu = (filter === 'all' || filter === 'education') && education.length > 0
  const showCerts = (filter === 'all' || filter === 'certificates') && certificates.length > 0
  const showAch =
    (filter === 'all' || filter === 'achievements') && generalAchievements.length > 0
  const showComp = (filter === 'all' || filter === 'hackathons') && competitions.length > 0

  return (
    <div className="space-y-16 md:space-y-24">
      {showFilterBar && (
        <div
          role="group"
          aria-label="Filter credentials by category"
          className="border-t border-b border-[var(--rule)] py-4 flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => setFilter('all')}
            aria-pressed={filter === 'all'}
            className={cn(
              'px-3.5 py-2 rounded-[2px] border editorial-label transition-colors cursor-pointer',
              filter === 'all'
                ? 'border-[var(--accent)] bg-[var(--accent-surface)] text-[var(--accent-fg)]'
                : 'border-[var(--rule)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
            )}
          >
            All ({totalCount})
          </button>
          {availableGroups.map((group) => (
            <button
              key={group.key}
              type="button"
              onClick={() => setFilter(group.key)}
              aria-pressed={filter === group.key}
              className={cn(
                'px-3.5 py-2 rounded-[2px] border editorial-label transition-colors cursor-pointer',
                filter === group.key
                  ? 'border-[var(--accent)] bg-[var(--accent-surface)] text-[var(--accent-fg)]'
                  : 'border-[var(--rule)] text-[var(--fg-muted)] hover:text-[var(--fg)]'
              )}
            >
              {group.label} ({group.count})
            </button>
          ))}
        </div>
      )}

      {/* 1. Education */}
      {showEdu && (
        <section aria-labelledby="edu-heading">
          <div className="editorial-grid gap-y-4 mb-8">
            <div className="col-span-4 md:col-span-3 lg:col-span-3 flex items-center gap-2.5 pt-1">
              <span className="editorial-label tabular-nums text-[var(--accent)]">01</span>
              <span className="h-px w-5 bg-[var(--rule-strong)]" aria-hidden="true" />
              <h2 id="edu-heading" className="editorial-label text-[var(--fg-muted)]">
                Education
              </h2>
            </div>
            <div className="col-span-4 md:col-span-5 lg:col-span-9">
              <ol className="border-t border-b border-[var(--rule)] divide-y divide-[var(--rule)]">
                {education.map((edu) => (
                  <li key={edu._id} className="py-7 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--fg)]">
                        {edu.degree}
                        {edu.field ? ` — ${edu.field}` : ''}
                      </h3>
                      <span className="editorial-label tabular-nums text-[var(--fg-muted)] shrink-0">
                        {formatDate(edu.startDate)} —{' '}
                        {edu.current ? 'Present' : formatDate(edu.endDate) || '—'}
                      </span>
                    </div>
                    <p className="text-base text-[var(--fg-secondary)]">
                      {edu.institutionUrl ? (
                        <a
                          href={edu.institutionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link"
                        >
                          {edu.institution}
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        edu.institution
                      )}
                    </p>
                    {edu.description && (
                      <p className="text-sm text-[var(--fg-muted)] max-w-[64ch] pt-1 leading-relaxed">
                        {edu.description}
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}

      {/* 2. Certifications */}
      {showCerts && (
        <section aria-labelledby="cert-heading" className="border-t border-[var(--rule)] pt-14">
          <div className="editorial-grid gap-y-4">
            <div className="col-span-4 md:col-span-3 lg:col-span-3 flex items-center gap-2.5 self-start pt-1">
              <span className="editorial-label tabular-nums text-[var(--accent)]">02</span>
              <span className="h-px w-5 bg-[var(--rule-strong)]" aria-hidden="true" />
              <h2 id="cert-heading" className="editorial-label text-[var(--fg-muted)]">
                Certifications
              </h2>
            </div>
            <div className="col-span-4 md:col-span-5 lg:col-span-9">
              <ul className="border-t border-b border-[var(--rule)] divide-y divide-[var(--rule)]">
                {certificates.map((cert) => {
                  const previewUrl = cert.certificateImage
                    ? urlFor(cert.certificateImage).width(800).height(520).fit('max').auto('format').url()
                    : null

                  return (
                    <li key={cert._id} className="py-7">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                        <div className="space-y-2 flex-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="font-display text-xl font-semibold text-[var(--fg)]">
                              {cert.name}
                            </h3>
                            <span className="editorial-label tabular-nums text-[var(--fg-muted)]">
                              <time dateTime={cert.issueDate}>{formatDate(cert.issueDate)}</time>
                              {cert.expirationDate && ` · Exp ${formatDate(cert.expirationDate)}`}
                            </span>
                          </div>
                          <p className="text-sm sm:text-base text-[var(--fg-secondary)]">
                            {cert.issuer}
                          </p>
                          {cert.credentialId && (
                            <p className="editorial-label text-[var(--fg-muted)]">
                              Credential ID: {cert.credentialId}
                            </p>
                          )}
                          {cert.description && (
                            <p className="text-sm text-[var(--fg-muted)] max-w-[62ch] leading-relaxed pt-1">
                              {cert.description}
                            </p>
                          )}
                          {(cert.credentialUrl || cert.certificateFileUrl) && (
                            <div className="flex flex-wrap items-center gap-5 pt-2">
                              {cert.credentialUrl && (
                                <a
                                  href={cert.credentialUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="editorial-link editorial-label text-[var(--fg)]"
                                >
                                  Verify Credential
                                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </a>
                              )}
                              {cert.certificateFileUrl && (
                                <a
                                  href={cert.certificateFileUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="editorial-link editorial-label text-[var(--fg-muted)]"
                                >
                                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                                  Certificate File
                                </a>
                              )}
                            </div>
                          )}
                        </div>

                        {previewUrl && (
                          <div className="w-full md:w-48 shrink-0 border border-[var(--rule)] rounded-[2px] overflow-hidden bg-[var(--surface)] aspect-[16/10]">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={previewUrl}
                              alt={cert.certificateImage?.alt || `${cert.name} certificate`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* 3. Achievements & Recognition */}
      {showAch && (
        <section aria-labelledby="ach-heading" className="border-t border-[var(--rule)] pt-14">
          <div className="editorial-grid gap-y-4">
            <div className="col-span-4 md:col-span-3 lg:col-span-3 flex items-center gap-2.5 self-start pt-1">
              <span className="editorial-label tabular-nums text-[var(--accent)]">03</span>
              <span className="h-px w-5 bg-[var(--rule-strong)]" aria-hidden="true" />
              <h2 id="ach-heading" className="editorial-label text-[var(--fg-muted)]">
                Achievements
              </h2>
            </div>
            <div className="col-span-4 md:col-span-5 lg:col-span-9">
              <ol className="border-t border-b border-[var(--rule)] divide-y divide-[var(--rule)]">
                {generalAchievements.map((ach) => (
                  <li key={ach._id} className="py-7 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold text-[var(--fg)]">
                        {ach.title}
                      </h3>
                      <span className="editorial-label tabular-nums text-[var(--fg-muted)] shrink-0">
                        <time dateTime={ach.date}>{formatDate(ach.date)}</time>
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-[var(--fg-secondary)]">
                      {ach.organization}
                      {ach.category ? ` · ${ach.category}` : ''}
                    </p>
                    {ach.description && (
                      <p className="text-sm text-[var(--fg-muted)] max-w-[64ch] leading-relaxed pt-1">
                        {ach.description}
                      </p>
                    )}
                    {ach.proofUrl && (
                      <div className="pt-2">
                        <a
                          href={ach.proofUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link editorial-label text-[var(--fg)]"
                        >
                          Proof / Reference
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}

      {/* 4. Hackathons & Competitions */}
      {showComp && (
        <section aria-labelledby="comp-heading" className="border-t border-[var(--rule)] pt-14">
          <div className="editorial-grid gap-y-4">
            <div className="col-span-4 md:col-span-3 lg:col-span-3 flex items-center gap-2.5 self-start pt-1">
              <span className="editorial-label tabular-nums text-[var(--accent)]">04</span>
              <span className="h-px w-5 bg-[var(--rule-strong)]" aria-hidden="true" />
              <h2 id="comp-heading" className="editorial-label text-[var(--fg-muted)]">
                Competitions
              </h2>
            </div>
            <div className="col-span-4 md:col-span-5 lg:col-span-9">
              <ol className="border-t border-b border-[var(--rule)] divide-y divide-[var(--rule)]">
                {competitions.map((item) => (
                  <li key={item._id} className="py-7 space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold text-[var(--fg)]">
                        {item.title}
                      </h3>
                      <span className="editorial-label tabular-nums text-[var(--fg-muted)] shrink-0">
                        <time dateTime={item.date}>{formatDate(item.date)}</time>
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-[var(--fg-secondary)]">
                      {item.organization}
                    </p>
                    {item.description && (
                      <p className="text-sm text-[var(--fg-muted)] max-w-[64ch] leading-relaxed pt-1">
                        {item.description}
                      </p>
                    )}
                    {item.proofUrl && (
                      <div className="pt-2">
                        <a
                          href={item.proofUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link editorial-label text-[var(--fg)]"
                        >
                          Proof / Reference
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
