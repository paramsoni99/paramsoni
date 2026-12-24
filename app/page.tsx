import { client, homepageQuery } from '@/lib/sanity'
import type {
  SiteSettings,
  Project,
  Skill,
  Experience,
  Education,
  Certificate,
  Achievement,
  SocialLink,
} from '@/lib/types'
import { Navigation } from '@/components/Navigation'
import { HeroSection } from '@/components/HeroSection'
import { SelectedProjects } from '@/components/home/SelectedProjects'
import { CapabilitiesLedger } from '@/components/home/CapabilitiesLedger'
import { AboutIntro } from '@/components/home/AboutIntro'
import { ExperienceLedger } from '@/components/home/ExperienceLedger'
import { CredentialsPreview } from '@/components/home/CredentialsPreview'
import { CurrentlyExploring } from '@/components/home/CurrentlyExploring'
import { ContactBand } from '@/components/home/ContactBand'
import { SiteFooter } from '@/components/layout/SiteFooter'

export const revalidate = 3600

interface HomepageData {
  settings: SiteSettings | null
  featuredProjects: Project[]
  totalProjects: number
  skills: Skill[]
  experience: Experience[]
  education: Education[]
  certificates: Certificate[]
  achievements: Achievement[]
  socialLinks: SocialLink[]
}

const EMPTY_DATA: HomepageData = {
  settings: null,
  featuredProjects: [],
  totalProjects: 0,
  skills: [],
  experience: [],
  education: [],
  certificates: [],
  achievements: [],
  socialLinks: [],
}

async function getHomepageData(): Promise<HomepageData> {
  try {
    const data = await client.fetch<Partial<HomepageData>>(homepageQuery)
    return {
      settings: data?.settings ?? null,
      featuredProjects: data?.featuredProjects ?? [],
      totalProjects: data?.totalProjects ?? 0,
      skills: data?.skills ?? [],
      experience: data?.experience ?? [],
      education: data?.education ?? [],
      certificates: data?.certificates ?? [],
      achievements: data?.achievements ?? [],
      socialLinks: data?.socialLinks ?? [],
    }
  } catch (error) {
    console.error('Error fetching homepage data:', error)
    return EMPTY_DATA
  }
}

export default async function Home() {
  const {
    settings,
    featuredProjects,
    totalProjects,
    skills,
    experience,
    education,
    certificates,
    achievements,
    socialLinks,
  } = await getHomepageData()

  const ownerName = settings?.name || 'Param Soni'
  const ownerTitle = settings?.title || 'Full-Stack Developer'
  const ownerIntro = settings?.introduction || settings?.bio || null
  const aboutStatement = settings?.bio || settings?.introduction || null
  const contactEmail = settings?.email || 'paramsoni.me@gmail.com'

  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <Navigation
        brandName={ownerName}
        resumeUrl={settings?.resumeUrl}
        email={settings?.email}
      />

      <main id="main-content">
        {/* 00 — Hero */}
        <HeroSection
          name={ownerName}
          title={ownerTitle}
          introduction={ownerIntro}
          tagline={settings?.tagline}
          profileImage={settings?.profileImage}
          profileImageAlt={settings?.profileImage?.alt}
          socialLinks={socialLinks}
          resumeUrl={settings?.resumeUrl}
        />

        {/* 01 — Selected Projects */}
        <SelectedProjects
          projects={featuredProjects}
          totalProjects={totalProjects}
        />

        {/* 02 — Capabilities (hidden when empty) */}
        <CapabilitiesLedger skills={skills} />

        {/* 03 — About Introduction */}
        <AboutIntro
          name={ownerName}
          title={ownerTitle}
          statement={aboutStatement}
          location={settings?.location}
        />

        {/* 04 — Experience (hidden when empty) */}
        <ExperienceLedger experiences={experience} />

        {/* 05 — Education & Credentials (hidden when empty) */}
        <CredentialsPreview
          education={education}
          certificates={certificates}
          achievements={achievements}
        />

        {/* 06 — Currently Exploring (hidden when empty) */}
        <CurrentlyExploring items={settings?.currentlyExploring} />

        {/* 07 — Contact */}
        <ContactBand
          email={contactEmail}
          availability={settings?.availability}
          availabilityNote={settings?.availabilityNote}
          githubUrl={settings?.githubUrl}
          linkedinUrl={settings?.linkedinUrl}
          otherSocialUrls={settings?.otherSocialUrls}
          socialLinks={socialLinks}
        />
      </main>

      {/* Footer */}
      <SiteFooter
        name={ownerName}
        email={contactEmail}
        githubUrl={settings?.githubUrl}
        linkedinUrl={settings?.linkedinUrl}
        socialLinks={socialLinks}
      />
    </div>
  )
}
