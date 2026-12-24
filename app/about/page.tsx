import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { client, aboutPageQuery } from '@/lib/sanity'
import type {
  SiteSettings,
  Education,
  Experience,
  SocialLink,
} from '@/lib/types'
import { Navigation } from '@/components/Navigation'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { BinaryPortrait } from '@/components/home/BinaryPortrait'
import {
  EditorialContainer,
  EditorialLinkButton,
  SectionIndexHeader,
} from '@/components/shared/EditorialPrimitives'
import { RichText } from '@/components/shared/RichText'
import { Reveal } from '@/components/shared/Reveal'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'About — Param Soni',
  description:
    'Background, education, experience, and technical areas of exploration for Param Soni.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About — Param Soni',
    description:
      'Background, education, experience, and technical areas of exploration for Param Soni.',
    type: 'profile',
  },
}

interface AboutPageData {
  settings: SiteSettings | null
  education: Education[]
  experience: Experience[]
  socialLinks: SocialLink[]
}

function formatDate(dateStr?: string): string {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return dateStr
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
}

export default async function AboutPage() {
  let data: AboutPageData = {
    settings: null,
    education: [],
    experience: [],
    socialLinks: [],
  }

  try {
    const fetched = await client.fetch<Partial<AboutPageData>>(aboutPageQuery)
    data = {
      settings: fetched?.settings ?? null,
      education: fetched?.education ?? [],
      experience: fetched?.experience ?? [],
      socialLinks: fetched?.socialLinks ?? [],
    }
  } catch (error) {
    console.error('Error fetching about page data:', error)
  }

  const { settings, education, experience, socialLinks } = data
  const ownerName = settings?.name || 'Param Soni'
  const ownerTitle = settings?.title || 'Full-Stack Developer'
  const introText = settings?.introduction || settings?.bio || null
  const exploring = settings?.currentlyExploring ?? []

  // Deduplicate verified social links
  const profiles: Array<{ label: string; url: string }> = []
  const seen = new Set<string>()
  const addProfile = (label: string, url?: string | null) => {
    if (!url || seen.has(url)) return
    seen.add(url)
    profiles.push({ label, url })
  }
  for (const s of socialLinks) addProfile(s.label || s.platform, s.url)
  addProfile('GitHub', settings?.githubUrl)
  addProfile('LinkedIn', settings?.linkedinUrl)
  if (settings?.otherSocialUrls) {
    for (const s of settings.otherSocialUrls) addProfile(s.label, s.url)
  }

  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--fg)] flex flex-col">
      <Navigation
        brandName={ownerName}
        resumeUrl={settings?.resumeUrl}
        email={settings?.email}
      />

      <main id="main-content" className="flex-1 pt-28 md:pt-36 pb-20 md:pb-28">
        {/* Intro & Portrait Masthead */}
        <section className="pb-16 md:pb-24">
          <EditorialContainer>
            <div className="editorial-grid gap-y-12 items-end">
              <div className="col-span-4 md:col-span-5 lg:col-span-8 lg:pr-8">
                <div className="flex flex-wrap items-center gap-2.5 mb-6">
                  <span className="editorial-label tabular-nums text-[var(--accent)]">
                    02 / About
                  </span>
                  {settings?.location && (
                    <>
                      <span className="h-px w-5 bg-[var(--rule-strong)]" aria-hidden="true" />
                      <span className="editorial-label text-[var(--fg-muted)]">
                        {settings.location}
                      </span>
                    </>
                  )}
                </div>

                <h1 className="editorial-page-title text-[var(--fg)] mb-5">
                  {ownerName}
                </h1>

                <p className="font-sans text-lg sm:text-xl text-[var(--fg-secondary)] max-w-[46ch] mb-6">
                  {ownerTitle}
                </p>

                {introText && (
                  <p className="editorial-lead text-[var(--fg-muted)] max-w-[56ch] mb-8">
                    {introText}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <EditorialLinkButton href="/projects" variant="primary">
                    View Projects
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </EditorialLinkButton>
                  <EditorialLinkButton href="/credentials" variant="secondary">
                    Credentials
                  </EditorialLinkButton>
                  {settings?.resumeUrl && (
                    <EditorialLinkButton href={settings.resumeUrl} variant="secondary" external>
                      Resume PDF
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </EditorialLinkButton>
                  )}
                </div>
              </div>

              <div className="col-span-4 md:col-span-3 lg:col-span-4 max-w-[300px] md:max-w-none w-full">
                <BinaryPortrait
                  image={settings?.profileImage}
                  alt={settings?.profileImage?.alt || `Portrait of ${ownerName}`}
                  name={ownerName}
                />
              </div>
            </div>
          </EditorialContainer>
        </section>

        {/* Rich Biography / Technical Journey */}
        {settings?.about && settings.about.length > 0 && (
          <section className="border-t border-[var(--rule)] py-16 md:py-24">
            <EditorialContainer>
              <SectionIndexHeader index="01" label="Background" title="Journey & Focus" />
              <Reveal>
                <div className="editorial-grid">
                  <div className="col-span-4 md:col-span-8 lg:col-start-4 lg:col-span-8">
                    <RichText blocks={settings.about} />
                  </div>
                </div>
              </Reveal>
            </EditorialContainer>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section className="border-t border-[var(--rule)] py-16 md:py-24">
            <EditorialContainer>
              <SectionIndexHeader index="02" label="Education" title="Academic Background" />
              <Reveal>
                <ol className="border-t border-b border-[var(--rule)] divide-y divide-[var(--rule)]">
                  {education.map((edu) => (
                    <li
                      key={edu._id}
                      className="py-8 editorial-grid gap-y-4 items-baseline"
                    >
                      <div className="col-span-4 md:col-span-2 lg:col-span-3">
                        <p className="editorial-label tabular-nums text-[var(--fg-muted)]">
                          <time dateTime={edu.startDate}>{formatDate(edu.startDate)}</time>
                          {' — '}
                          {edu.current ? (
                            <span className="text-[var(--accent)]">Present</span>
                          ) : edu.endDate ? (
                            <time dateTime={edu.endDate}>{formatDate(edu.endDate)}</time>
                          ) : (
                            '—'
                          )}
                        </p>
                      </div>
                      <div className="col-span-4 md:col-span-6 lg:col-span-9">
                        <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--fg)]">
                          {edu.degree}
                          {edu.field ? ` in ${edu.field}` : ''}
                        </h3>
                        <p className="text-base text-[var(--fg-secondary)] mt-1">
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
                          <p className="text-sm sm:text-base text-[var(--fg-muted)] mt-3 max-w-[64ch] leading-relaxed">
                            {edu.description}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </Reveal>
            </EditorialContainer>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section className="border-t border-[var(--rule)] py-16 md:py-24">
            <EditorialContainer>
              <SectionIndexHeader index="03" label="Experience" title="Roles & Leadership" />
              <Reveal>
                <ol className="border-t border-b border-[var(--rule)] divide-y divide-[var(--rule)]">
                  {experience.map((exp) => (
                    <li
                      key={exp._id}
                      className="py-8 md:py-10 editorial-grid gap-y-4 items-baseline"
                    >
                      <div className="col-span-4 md:col-span-2 lg:col-span-3">
                        <p className="editorial-label tabular-nums text-[var(--fg-muted)]">
                          <time dateTime={exp.startDate}>{formatDate(exp.startDate)}</time>
                          {' — '}
                          {exp.current ? (
                            <span className="text-[var(--accent)]">Present</span>
                          ) : exp.endDate ? (
                            <time dateTime={exp.endDate}>{formatDate(exp.endDate)}</time>
                          ) : (
                            '—'
                          )}
                        </p>
                        {exp.type && (
                          <p className="editorial-label text-[var(--fg-muted)] opacity-75 mt-1.5">
                            {exp.type}
                          </p>
                        )}
                      </div>

                      <div className="col-span-4 md:col-span-3 lg:col-span-4">
                        <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--fg)]">
                          {exp.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[var(--fg-secondary)] mt-1">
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
                        {exp.location && (
                          <p className="editorial-label text-[var(--fg-muted)] mt-2">
                            {exp.location}
                          </p>
                        )}
                      </div>

                      <div className="col-span-4 md:col-span-3 lg:col-span-5 space-y-3">
                        {exp.description && (
                          <p className="text-sm sm:text-base leading-relaxed text-[var(--fg-secondary)]">
                            {exp.description}
                          </p>
                        )}
                        {exp.responsibilities && exp.responsibilities.length > 0 && (
                          <ul className="space-y-1.5 pt-1">
                            {exp.responsibilities.map((item, idx) => (
                              <li
                                key={`${item}-${idx}`}
                                className="flex items-baseline gap-2.5 text-sm text-[var(--fg-muted)]"
                              >
                                <span
                                  className="w-1 h-1 rounded-full bg-[var(--accent)] shrink-0 translate-y-[-2px]"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </Reveal>
            </EditorialContainer>
          </section>
        )}

        {/* Currently Exploring & Interests */}
        {exploring.length > 0 && (
          <section className="border-t border-[var(--rule)] bg-[var(--surface)] py-16 md:py-20">
            <EditorialContainer>
              <SectionIndexHeader
                index="04"
                label="Interests & Learning"
                title="Currently Exploring"
              />
              <Reveal>
                <div className="editorial-grid">
                  <ul className="col-span-4 md:col-span-8 lg:col-start-4 lg:col-span-9 border-t border-b border-[var(--rule)] divide-y divide-[var(--rule)]">
                    {exploring.map((item, idx) => (
                      <li
                        key={item._key || item.topic}
                        className="py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="editorial-label tabular-nums text-[var(--fg-muted)]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <div>
                            <h3 className="font-medium text-base text-[var(--fg)]">
                              {item.topic}
                            </h3>
                            {item.note && (
                              <p className="text-sm text-[var(--fg-secondary)] mt-1">
                                {item.note}
                              </p>
                            )}
                          </div>
                        </div>
                        {item.url && (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-link editorial-label text-[var(--fg-muted)] shrink-0"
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
        )}

        {/* Social Profiles / Next Steps */}
        <section className="border-t border-[var(--rule)] py-16 md:py-20">
          <EditorialContainer>
            <div className="editorial-grid gap-y-6 items-center">
              <div className="col-span-4 md:col-span-4 lg:col-span-6">
                <p className="editorial-label text-[var(--fg-muted)] mb-2">Connect</p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--fg)]">
                  Explore credentials or get in touch.
                </h2>
              </div>
              <div className="col-span-4 md:col-span-4 lg:col-span-6 flex flex-wrap md:justify-end gap-4 items-center">
                {profiles.map((p) => (
                  <a
                    key={p.url}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link editorial-label text-[var(--fg-secondary)]"
                  >
                    {p.label}
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ))}
                <Link
                  href="/contact"
                  className="editorial-link editorial-label text-[var(--fg)]"
                >
                  Contact Page
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </EditorialContainer>
        </section>
      </main>

      <SiteFooter
        name={ownerName}
        email={settings?.email}
        githubUrl={settings?.githubUrl}
        linkedinUrl={settings?.linkedinUrl}
        socialLinks={socialLinks}
      />
    </div>
  )
}
