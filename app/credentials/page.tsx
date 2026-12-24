import type { Metadata } from 'next'
import { client, credentialsPageQuery } from '@/lib/sanity'
import type {
  SiteSettings,
  SocialLink,
  Education,
  Certificate,
  Achievement,
} from '@/lib/types'
import { Navigation } from '@/components/Navigation'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { EditorialContainer } from '@/components/shared/EditorialPrimitives'
import { CredentialsLedger } from '@/components/credentials/CredentialsLedger'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Credentials — Param Soni',
  description:
    'Verified education, certifications, achievements, and competition records.',
  alternates: { canonical: '/credentials' },
  openGraph: {
    title: 'Credentials — Param Soni',
    description:
      'Verified education, certifications, achievements, and competition records.',
    type: 'website',
  },
}

interface CredentialsPageData {
  settings: Pick<
    SiteSettings,
    'name' | 'email' | 'resumeUrl' | 'githubUrl' | 'linkedinUrl'
  > | null
  socialLinks: SocialLink[]
  education: Education[]
  certificates: Certificate[]
  achievements: Achievement[]
}

export default async function CredentialsPage() {
  let data: CredentialsPageData = {
    settings: null,
    socialLinks: [],
    education: [],
    certificates: [],
    achievements: [],
  }

  try {
    const fetched =
      await client.fetch<Partial<CredentialsPageData>>(credentialsPageQuery)
    data = {
      settings: fetched?.settings ?? null,
      socialLinks: fetched?.socialLinks ?? [],
      education: fetched?.education ?? [],
      certificates: fetched?.certificates ?? [],
      achievements: fetched?.achievements ?? [],
    }
  } catch (error) {
    console.error('Error fetching credentials page data:', error)
  }

  const ownerName = data.settings?.name || 'Param Soni'
  const totalRecords =
    data.education.length + data.certificates.length + data.achievements.length

  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--fg)] flex flex-col">
      <Navigation
        brandName={ownerName}
        resumeUrl={data.settings?.resumeUrl}
        email={data.settings?.email}
      />

      <main id="main-content" className="flex-1 pt-28 md:pt-36 pb-20 md:pb-28">
        <EditorialContainer>
          <header className="mb-12 md:mb-16 editorial-grid gap-y-6 items-end">
            <div className="col-span-4 md:col-span-5 lg:col-span-8">
              <div className="flex items-center gap-2.5 mb-5">
                <span className="editorial-label tabular-nums text-[var(--accent)]">
                  03 / Credentials
                </span>
                {totalRecords > 0 && (
                  <>
                    <span className="h-px w-6 bg-[var(--rule-strong)]" aria-hidden="true" />
                    <span className="editorial-label tabular-nums text-[var(--fg-muted)]">
                      {totalRecords} {totalRecords === 1 ? 'Record' : 'Records'}
                    </span>
                  </>
                )}
              </div>
              <h1 className="editorial-page-title text-[var(--fg)]">
                Education &amp; Credentials
              </h1>
            </div>

            <div className="col-span-4 md:col-span-3 lg:col-span-4 lg:pb-1">
              <p className="text-sm sm:text-base leading-relaxed text-[var(--fg-secondary)] max-w-[40ch]">
                Academic background, completed certifications, recognitions, and
                competition records sourced from Sanity.
              </p>
            </div>
          </header>

          <CredentialsLedger
            education={data.education}
            certificates={data.certificates}
            achievements={data.achievements}
          />
        </EditorialContainer>
      </main>

      <SiteFooter
        name={ownerName}
        email={data.settings?.email}
        githubUrl={data.settings?.githubUrl}
        linkedinUrl={data.settings?.linkedinUrl}
        socialLinks={data.socialLinks}
      />
    </div>
  )
}
