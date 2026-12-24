import type { Metadata } from 'next'
import { ArrowUpRight, Download, FileText } from 'lucide-react'
import { client, contactPageQuery } from '@/lib/sanity'
import type { SiteSettings, SocialLink } from '@/lib/types'
import { Navigation } from '@/components/Navigation'
import { SiteFooter } from '@/components/layout/SiteFooter'
import {
  EditorialContainer,
  EditorialLinkButton,
} from '@/components/shared/EditorialPrimitives'
import { CopyEmailButton } from '@/components/shared/CopyEmailButton'
import { ContactForm } from '@/components/contact/ContactForm'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Contact — Param Soni',
  description:
    'Get in touch with Param Soni via email, LinkedIn, GitHub, or download the latest resume.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact — Param Soni',
    description:
      'Get in touch with Param Soni via email, LinkedIn, GitHub, or download the latest resume.',
    type: 'website',
  },
}

const DEFAULT_EMAIL = 'paramsoni.me@gmail.com'

const AVAILABILITY_LABELS: Record<string, string> = {
  open: 'Open to opportunities',
  freelance: 'Available for freelance',
  unavailable: 'Currently unavailable',
}

interface ContactPageData {
  settings: SiteSettings | null
  socialLinks: SocialLink[]
}

export default async function ContactPage() {
  let data: ContactPageData = { settings: null, socialLinks: [] }

  try {
    const fetched = await client.fetch<Partial<ContactPageData>>(contactPageQuery)
    data = {
      settings: fetched?.settings ?? null,
      socialLinks: fetched?.socialLinks ?? [],
    }
  } catch (error) {
    console.error('Error fetching contact page data:', error)
  }

  const { settings, socialLinks } = data
  const ownerName = settings?.name || 'Param Soni'
  const email = settings?.email || DEFAULT_EMAIL
  const resumeUrl = settings?.resumeUrl || null
  const resumeFilename = settings?.resumeFilename || undefined

  // Deduplicate verified social profiles from Sanity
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

  const showAvailability =
    settings?.availability &&
    settings.availability !== 'hidden' &&
    AVAILABILITY_LABELS[settings.availability]

  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--fg)] flex flex-col">
      <Navigation
        brandName={ownerName}
        resumeUrl={resumeUrl}
        email={email}
      />

      <main id="main-content" className="flex-1 pt-28 md:pt-36 pb-20 md:pb-28">
        <EditorialContainer>
          {/* Masthead */}
          <header className="mb-12 md:mb-16 editorial-grid gap-y-6 items-end">
            <div className="col-span-4 md:col-span-5 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5 mb-5">
                <span className="editorial-label tabular-nums text-[var(--accent)]">
                  04 / Contact
                </span>
                {settings?.location && (
                  <>
                    <span className="h-px w-6 bg-[var(--rule-strong)]" aria-hidden="true" />
                    <span className="editorial-label text-[var(--fg-muted)]">
                      {settings.location}
                    </span>
                  </>
                )}
              </div>
              <h1 className="editorial-page-title text-[var(--fg)]">
                Get in Touch
              </h1>
            </div>

            <div className="col-span-4 md:col-span-3 lg:col-span-4 lg:pb-1">
              {showAvailability ? (
                <p className="inline-flex items-center gap-2 editorial-label text-[var(--fg-secondary)]">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{AVAILABILITY_LABELS[settings.availability!]}</span>
                </p>
              ) : (
                <p className="text-sm sm:text-base leading-relaxed text-[var(--fg-secondary)]">
                  Reach out about software engineering roles, collaborations, or
                  technical projects.
                </p>
              )}
              {settings?.availabilityNote && (
                <p className="text-xs text-[var(--fg-muted)] mt-1.5">
                  {settings.availabilityNote}
                </p>
              )}
            </div>
          </header>

          {/* Prominent Direct Email Band */}
          <section
            aria-labelledby="direct-email-heading"
            className="border-t border-b border-[var(--rule-strong)] py-8 md:py-10 mb-12 md:mb-16 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div>
              <h2 id="direct-email-heading" className="editorial-label text-[var(--fg-muted)] mb-2">
                Direct Email
              </h2>
              <p className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-[var(--fg)] break-all">
                {email}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <EditorialLinkButton href={`mailto:${email}`} variant="primary" external>
                Send Me an Email
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </EditorialLinkButton>
              <CopyEmailButton email={email} />
            </div>
          </section>

          {/* Main Asymmetric 2-Column Layout */}
          <div className="editorial-grid gap-y-14">
            {/* Left Info Rail */}
            <aside className="col-span-4 md:col-span-3 lg:col-span-4 space-y-10 lg:pr-8">
              {/* Resume Download */}
              <div className="border-b border-[var(--rule)] pb-8 space-y-3">
                <h2 className="editorial-label text-[var(--fg-muted)]">Resume</h2>
                {resumeUrl ? (
                  <div className="space-y-3">
                    {resumeFilename && (
                      <p className="inline-flex items-center gap-2 text-sm text-[var(--fg-secondary)]">
                        <FileText className="w-4 h-4 text-[var(--fg-muted)]" aria-hidden="true" />
                        <span className="truncate">{resumeFilename}</span>
                      </p>
                    )}
                    <div>
                      <a
                        href={resumeUrl}
                        download={resumeFilename}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-3 rounded-[2px] border border-[var(--rule-strong)] editorial-label text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors min-h-[44px]"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        Download Resume PDF
                      </a>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-[var(--fg-muted)]">
                    No resume PDF is uploaded in Sanity Site Settings yet.
                  </p>
                )}
              </div>

              {/* Verified Social Profiles */}
              {profiles.length > 0 && (
                <div className="space-y-3">
                  <h2 className="editorial-label text-[var(--fg-muted)]">Profiles</h2>
                  <ul className="divide-y divide-[var(--rule)] border-t border-b border-[var(--rule)]">
                    {profiles.map((p) => (
                      <li key={p.url}>
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-3.5 flex items-center justify-between text-sm text-[var(--fg)] hover:text-[var(--accent)] transition-colors"
                        >
                          <span>{p.label}</span>
                          <ArrowUpRight className="w-4 h-4 text-[var(--fg-muted)]" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>

            {/* Right Prefilled Mailto Composer */}
            <section
              aria-labelledby="contact-form-heading"
              className="col-span-4 md:col-span-5 lg:col-span-8"
            >
              <h2 id="contact-form-heading" className="editorial-label text-[var(--fg-muted)] mb-6">
                Draft an Email
              </h2>
              <ContactForm recipientEmail={email} />
            </section>
          </div>
        </EditorialContainer>
      </main>

      <SiteFooter
        name={ownerName}
        email={email}
        githubUrl={settings?.githubUrl}
        linkedinUrl={settings?.linkedinUrl}
        socialLinks={socialLinks}
      />
    </div>
  )
}
