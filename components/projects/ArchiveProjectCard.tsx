import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react'
import type { Project } from '@/lib/types'
import { urlFor } from '@/lib/sanity'
import { formatProjectCategory, formatProjectStatus } from '@/lib/project-labels'
import { EditorialTag } from '@/components/shared/EditorialPrimitives'
import { ProjectPlaceholderPlate } from '@/components/projects/ProjectPlaceholderPlate'
import { Reveal } from '@/components/shared/Reveal'

interface ArchiveProjectCardProps {
  project: Project
  index: number
  variant: 'solo' | 'grid'
}

export function ArchiveProjectCard({
  project,
  index,
  variant,
}: ArchiveProjectCardProps) {
  const imageUrl = project.mainImage
    ? urlFor(project.mainImage).width(1200).height(750).fit('crop').auto('format').url()
    : null
  const summary = project.shortSummary || project.description
  const slug = project.slug?.current
  const showCaseStudy = Boolean(slug && project.caseStudyVisible !== false)
  const technologies = project.technologies ?? []
  const indexLabel = String(index + 1).padStart(2, '0')

  if (variant === 'solo') {
    return (
      <Reveal>
        <article className="border-t border-b border-[var(--rule)] py-12 md:py-16 lg:py-20 editorial-grid gap-y-8 items-start group">
          {/* Index */}
          <div className="col-span-4 lg:col-span-1 flex items-center justify-between lg:flex-col lg:items-start gap-2">
            <span className="editorial-label tabular-nums text-[var(--accent)]">
              {indexLabel}
            </span>
            {project.featured && (
              <span className="editorial-label text-[var(--fg-muted)]">Featured</span>
            )}
          </div>

          {/* Large 16:10 Cover */}
          <div className="col-span-4 md:col-span-4 lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[var(--rule)] bg-[var(--surface)]">
              {imageUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={imageUrl}
                  alt={project.mainImage?.alt || project.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <ProjectPlaceholderPlate
                  title={project.title}
                  category={project.category}
                  index={index}
                />
              )}
            </div>
          </div>

          {/* Editorial Narrative */}
          <div className="col-span-4 md:col-span-4 lg:col-span-5 lg:pl-6 flex flex-col gap-6">
            <div>
              {(project.category || project.role || project.status) && (
                <p className="editorial-label text-[var(--fg-muted)] mb-3">
                  {[
                    formatProjectCategory(project.category),
                    project.role,
                    formatProjectStatus(project.status),
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              )}
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--fg)] mb-4">
                {showCaseStudy ? (
                  <Link
                    href={`/projects/${slug}`}
                    className="hover:text-[var(--accent)] transition-colors"
                  >
                    {project.title}
                  </Link>
                ) : (
                  project.title
                )}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[var(--fg-secondary)]">
                {summary}
              </p>
            </div>

            {technologies.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {technologies.map((tech) => (
                  <EditorialTag key={tech}>{tech}</EditorialTag>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 border-t border-[var(--rule)]">
              {showCaseStudy && (
                <Link
                  href={`/projects/${slug}`}
                  className="editorial-link editorial-label text-[var(--fg)]"
                >
                  Case Study
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link editorial-label text-[var(--fg-muted)]"
                >
                  Live Demo
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link editorial-label text-[var(--fg-muted)]"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  Code
                </a>
              )}
            </div>
          </div>
        </article>
      </Reveal>
    )
  }

  return (
    <Reveal delay={(index % 3) * 0.04} className="h-full">
      <article className="h-full flex flex-col border-t border-[var(--rule)] pt-6 pb-8 group">
        {/* Top Meta Row */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="editorial-label tabular-nums text-[var(--fg-muted)]">
            {indexLabel}
            {project.category ? ` / ${formatProjectCategory(project.category)}` : ''}
          </span>
          {project.featured ? (
            <span className="editorial-label text-[var(--accent)]">Featured</span>
          ) : project.status && project.status !== 'completed' ? (
            <span className="editorial-label text-[var(--fg-muted)]">
              {formatProjectStatus(project.status)}
            </span>
          ) : null}
        </div>

        {/* Cover Image */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[var(--rule)] bg-[var(--surface)] mb-5">
          {imageUrl ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={imageUrl}
              alt={project.mainImage?.alt || project.title}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <ProjectPlaceholderPlate
              title={project.title}
              category={project.category}
              index={index}
            />
          )}
        </div>

        {/* Title & Summary */}
        <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[var(--fg)] mb-2.5">
          {showCaseStudy ? (
            <Link
              href={`/projects/${slug}`}
              className="hover:text-[var(--accent)] transition-colors"
            >
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h2>
        <p className="text-sm leading-relaxed text-[var(--fg-secondary)] line-clamp-3 mb-5">
          {summary}
        </p>

        {/* Technologies */}
        {technologies.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {technologies.slice(0, 5).map((tech) => (
              <EditorialTag key={tech}>{tech}</EditorialTag>
            ))}
            {technologies.length > 5 && (
              <EditorialTag className="text-[var(--fg-muted)]">
                +{technologies.length - 5}
              </EditorialTag>
            )}
          </div>
        )}

        {/* Links */}
        <div className="mt-auto pt-4 border-t border-[var(--rule)] flex flex-wrap items-center gap-x-5 gap-y-2">
          {showCaseStudy && (
            <Link
              href={`/projects/${slug}`}
              className="editorial-link editorial-label text-[var(--fg)]"
            >
              Case Study
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link editorial-label text-[var(--fg-muted)]"
            >
              Live
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link editorial-label text-[var(--fg-muted)]"
            >
              <Github className="w-3.5 h-3.5" aria-hidden="true" />
              Code
            </a>
          )}
        </div>
      </article>
    </Reveal>
  )
}
