import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Play } from 'lucide-react'
import { urlFor, projectSlugsQuery, caseStudyPageQuery, client } from '@/lib/sanity'
import { formatProjectCategory, formatProjectStatus } from '@/lib/project-labels'
import { ProjectPlaceholderPlate } from '@/components/projects/ProjectPlaceholderPlate'
import type { Project, SiteSettings, SocialLink } from '@/lib/types'
import { Navigation } from '@/components/Navigation'
import { SiteFooter } from '@/components/layout/SiteFooter'
import {
  EditorialContainer,
  EditorialTag,
  EditorialLinkButton,
} from '@/components/shared/EditorialPrimitives'
import { RichText } from '@/components/shared/RichText'
import {
  ProjectGallery,
  type GalleryImageItem,
} from '@/components/projects/ProjectGallery'

export const revalidate = 3600

interface CaseStudyData {
  settings: Pick<
    SiteSettings,
    'name' | 'email' | 'resumeUrl' | 'githubUrl' | 'linkedinUrl'
  > | null
  socialLinks: SocialLink[]
  project: Project | null
  relatedProjects: Project[]
}

function formatDate(dateStr?: string): string {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return dateStr
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
}

export async function generateStaticParams() {
  try {
    const slugs = await client.fetch<Array<{ slug: string }>>(projectSlugsQuery)
    return slugs.filter((s) => Boolean(s.slug)).map((s) => ({ slug: s.slug }))
  } catch (error) {
    console.error('Error fetching project slugs:', error)
    return []
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  try {
    const data = await client.fetch<CaseStudyData>(caseStudyPageQuery, { slug })
    const project = data?.project
    if (!project || project.caseStudyVisible === false) {
      return { title: 'Project Not Found — Param Soni' }
    }

    const description =
      project.shortSummary || project.description.slice(0, 160).trim()
    const ogImage = project.mainImage
      ? urlFor(project.mainImage).width(1200).height(630).fit('crop').url()
      : undefined

    return {
      title: `${project.title} — Param Soni`,
      description,
      alternates: {
        canonical: `/projects/${slug}`,
      },
      openGraph: {
        title: `${project.title} — Case Study`,
        description,
        type: 'article',
        images: ogImage ? [{ url: ogImage, alt: project.mainImage?.alt || project.title }] : undefined,
      },
    }
  } catch {
    return { title: 'Project — Param Soni' }
  }
}

function CaseStudySection({
  index,
  label,
  children,
}: {
  index: string
  label: string
  children: React.ReactNode
}) {
  return (
    <section className="border-t border-[var(--rule)] py-12 md:py-16 editorial-grid gap-y-6">
      <div className="col-span-4 md:col-span-3 lg:col-span-3 flex items-center gap-2.5 self-start pt-1">
        <span className="editorial-label tabular-nums text-[var(--accent)]">
          {index}
        </span>
        <span className="h-px w-5 bg-[var(--rule-strong)]" aria-hidden="true" />
        <h2 className="editorial-label text-[var(--fg-muted)]">{label}</h2>
      </div>
      <div className="col-span-4 md:col-span-5 lg:col-span-9">{children}</div>
    </section>
  )
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  let data: CaseStudyData | null = null

  try {
    data = await client.fetch<CaseStudyData>(caseStudyPageQuery, { slug })
  } catch (error) {
    console.error('Error fetching project case study:', error)
  }

  const project = data?.project
  if (!project || project.caseStudyVisible === false) {
    notFound()
  }

  const ownerName = data?.settings?.name || 'Param Soni'
  const mainImageUrl = project.mainImage
    ? urlFor(project.mainImage).width(1600).height(1000).fit('max').auto('format').url()
    : null

  const galleryItems: GalleryImageItem[] = (project.gallery ?? [])
    .map((img, i) => ({
      url: urlFor(img).width(1400).height(875).fit('max').auto('format').url(),
      alt: img.alt || `${project.title} screenshot ${i + 1}`,
      caption: img.caption,
    }))
    .filter((item) => Boolean(item.url))

  const timeline =
    project.startDate || project.endDate
      ? `${formatDate(project.startDate)}${
          project.endDate ? ` — ${formatDate(project.endDate)}` : ''
        }`
      : null

  const metadataItems: Array<{ label: string; value: string }> = []
  if (project.role) metadataItems.push({ label: 'Role', value: project.role })
  if (project.category)
    metadataItems.push({ label: 'Category', value: formatProjectCategory(project.category) })
  if (project.status)
    metadataItems.push({ label: 'Status', value: formatProjectStatus(project.status) })
  if (project.teamInfo) metadataItems.push({ label: 'Collaborators', value: project.teamInfo })
  if (timeline) metadataItems.push({ label: 'Timeline', value: timeline })

  const related = (data?.relatedProjects ?? []).filter(
    (p) => Boolean(p.slug?.current) && p.caseStudyVisible !== false
  )

  const sections: Array<{ label: string; content: React.ReactNode }> = []

  if (project.description) {
    sections.push({
      label: 'Overview',
      content: (
        <p className="text-base sm:text-lg leading-[1.7] text-[var(--fg-secondary)] max-w-[66ch] whitespace-pre-line">
          {project.description}
        </p>
      ),
    })
  }

  if (project.problem && project.problem.length > 0) {
    sections.push({
      label: 'Problem',
      content: <RichText blocks={project.problem} />,
    })
  }

  if (project.solution && project.solution.length > 0) {
    sections.push({
      label: 'Solution',
      content: <RichText blocks={project.solution} />,
    })
  }

  if (project.features && project.features.length > 0) {
    sections.push({
      label: 'Features',
      content: (
        <ul className="divide-y divide-[var(--rule)] border-t border-b border-[var(--rule)]">
          {project.features.map((feature, idx) => (
            <li key={`${feature}-${idx}`} className="py-4 flex items-baseline gap-4">
              <span className="editorial-label tabular-nums text-[var(--fg-muted)]">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="text-base text-[var(--fg)]">{feature}</span>
            </li>
          ))}
        </ul>
      ),
    })
  }

  if (project.technologies && project.technologies.length > 0) {
    sections.push({
      label: 'Stack',
      content: (
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <EditorialTag key={tech} className="text-[var(--fg)]">
              {tech}
            </EditorialTag>
          ))}
        </div>
      ),
    })
  }

  if (project.architecture && project.architecture.length > 0) {
    sections.push({
      label: 'Architecture',
      content: <RichText blocks={project.architecture} />,
    })
  }

  if (project.technicalDecisions && project.technicalDecisions.length > 0) {
    sections.push({
      label: 'Decisions',
      content: (
        <dl className="divide-y divide-[var(--rule)] border-t border-b border-[var(--rule)]">
          {project.technicalDecisions.map((item, idx) => (
            <div key={item._key || `${item.decision}-${idx}`} className="py-5">
              <dt className="font-display text-lg font-semibold text-[var(--fg)] mb-1.5">
                {item.decision}
              </dt>
              {item.rationale && (
                <dd className="text-sm sm:text-base leading-relaxed text-[var(--fg-secondary)] max-w-[66ch]">
                  {item.rationale}
                </dd>
              )}
            </div>
          ))}
        </dl>
      ),
    })
  }

  if (project.technicalApproach && project.technicalApproach.length > 0) {
    sections.push({
      label: 'Implementation',
      content: <RichText blocks={project.technicalApproach} />,
    })
  }

  if (project.challenges && project.challenges.length > 0) {
    sections.push({
      label: 'Challenges',
      content: <RichText blocks={project.challenges} />,
    })
  }

  if (project.outcomes && project.outcomes.length > 0) {
    sections.push({
      label: 'Outcomes',
      content: (
        <ul className="space-y-3">
          {project.outcomes.map((outcome, idx) => (
            <li
              key={`${outcome}-${idx}`}
              className="flex items-baseline gap-3 text-base text-[var(--fg)]"
            >
              <span
                className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0 translate-y-[-2px]"
                aria-hidden="true"
              />
              <span>{outcome}</span>
            </li>
          ))}
        </ul>
      ),
    })
  }

  if (galleryItems.length > 0) {
    sections.push({
      label: 'Gallery',
      content: <ProjectGallery images={galleryItems} />,
    })
  }

  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--fg)] flex flex-col">
      <Navigation
        brandName={ownerName}
        resumeUrl={data?.settings?.resumeUrl}
        email={data?.settings?.email}
      />

      <main id="main-content" className="flex-1 pt-28 md:pt-36 pb-20 md:pb-28">
        <EditorialContainer>
          {/* Back Breadcrumb */}
          <div className="mb-10">
            <Link
              href="/projects"
              className="editorial-link editorial-label text-[var(--fg-muted)]"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Back to Projects
            </Link>
          </div>

          {/* 00 — Project Identity & Introduction */}
          <header className="mb-12 md:mb-16 editorial-grid gap-y-8 items-end">
            <div className="col-span-4 md:col-span-5 lg:col-span-8">
              {(project.category || project.featured) && (
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <span className="editorial-label text-[var(--accent)]">
                    {project.featured ? 'Featured Case Study' : 'Case Study'}
                  </span>
                  {project.category && (
                    <>
                      <span className="h-px w-5 bg-[var(--rule-strong)]" aria-hidden="true" />
                      <span className="editorial-label text-[var(--fg-muted)]">
                        {formatProjectCategory(project.category)}
                      </span>
                    </>
                  )}
                </div>
              )}

              <h1 className="editorial-page-title text-[var(--fg)] mb-5">
                {project.title}
              </h1>

              <p className="editorial-lead text-[var(--fg-secondary)] max-w-[60ch]">
                {project.shortSummary || project.description}
              </p>
            </div>

            {/* Primary Actions */}
            {(project.liveUrl || project.githubUrl || project.demoVideoUrl) && (
              <div className="col-span-4 md:col-span-3 lg:col-span-4 flex flex-wrap md:justify-end gap-3">
                {project.liveUrl && (
                  <EditorialLinkButton href={project.liveUrl} variant="primary" external>
                    Live Demo
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </EditorialLinkButton>
                )}
                {project.githubUrl && (
                  <EditorialLinkButton href={project.githubUrl} variant="secondary" external>
                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    Code
                  </EditorialLinkButton>
                )}
                {project.demoVideoUrl && (
                  <EditorialLinkButton
                    href={project.demoVideoUrl}
                    variant="secondary"
                    external
                  >
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    Demo Video
                  </EditorialLinkButton>
                )}
              </div>
            )}
          </header>

          {/* Metadata Strip (only shown when metadata exists) */}
          {metadataItems.length > 0 && (
            <dl className="border-t border-b border-[var(--rule)] py-6 mb-12 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {metadataItems.map((item) => (
                <div key={item.label}>
                  <dt className="editorial-label text-[var(--fg-muted)] mb-1.5">
                    {item.label}
                  </dt>
                  <dd className="text-sm sm:text-base font-medium text-[var(--fg)] capitalize">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {/* Main Project Visual */}
          <figure className="mb-14 md:mb-20">
            <div className="w-full overflow-hidden rounded-[2px] border border-[var(--rule)] bg-[var(--surface)] aspect-[16/10] flex items-center justify-center">
              {mainImageUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={mainImageUrl}
                  alt={project.mainImage?.alt || project.title}
                  className="w-full h-full object-contain"
                />
              ) : (
                <ProjectPlaceholderPlate
                  title={project.title}
                  category={project.category}
                />
              )}
            </div>
            {project.mainImage?.alt && (
              <figcaption className="mt-2.5 editorial-label text-[var(--fg-muted)]">
                FIG. 00 — {project.mainImage.alt}
              </figcaption>
            )}
          </figure>

          {/* Dynamic Case-Study Sections (pure indexed render) */}
          {sections.map((section, idx) => (
            <CaseStudySection
              key={section.label}
              index={String(idx + 1).padStart(2, '0')}
              label={section.label}
            >
              {section.content}
            </CaseStudySection>
          ))}

          {/* Related Projects (shown only when real sibling projects exist) */}
          {related.length > 0 && (
            <section className="border-t border-[var(--rule-strong)] pt-14 mt-4">
              <div className="flex items-center justify-between gap-4 mb-10">
                <h2 className="editorial-label text-[var(--fg-muted)]">
                  Related Projects
                </h2>
                <Link
                  href="/projects"
                  className="editorial-link editorial-label text-[var(--fg-muted)]"
                >
                  Full Archive
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {related.map((rel) => {
                  const relImg = rel.mainImage
                    ? urlFor(rel.mainImage).width(960).height(600).fit('crop').auto('format').url()
                    : null
                  return (
                    <Link
                      key={rel._id}
                      href={`/projects/${rel.slug.current}`}
                      className="group block border-t border-[var(--rule)] pt-5"
                    >
                      {relImg && (
                        <div className="aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[var(--rule)] bg-[var(--surface)] mb-4">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={relImg}
                            alt={rel.mainImage?.alt || rel.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                      )}
                      <h3 className="font-display text-xl font-semibold text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
                        {rel.title}
                      </h3>
                      <p className="text-sm text-[var(--fg-secondary)] mt-1 line-clamp-2">
                        {rel.shortSummary || rel.description}
                      </p>
                    </Link>
                  )
                })}
              </div>
            </section>
          )}
        </EditorialContainer>
      </main>

      <SiteFooter
        name={ownerName}
        email={data?.settings?.email}
        githubUrl={data?.settings?.githubUrl}
        linkedinUrl={data?.settings?.linkedinUrl}
        socialLinks={data?.socialLinks}
      />
    </div>
  )
}
