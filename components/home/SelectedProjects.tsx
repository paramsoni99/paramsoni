import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react'
import type { Project } from '@/lib/types'
import { urlFor } from '@/lib/sanity'
import { formatProjectCategory } from '@/lib/project-labels'
import { ProjectPlaceholderPlate } from '@/components/projects/ProjectPlaceholderPlate'
import {
  EditorialContainer,
  EditorialTag,
  SectionIndexHeader,
  EditorialLinkButton,
} from '@/components/shared/EditorialPrimitives'
import { Reveal } from '@/components/shared/Reveal'
import { cn } from '@/lib/utils'

interface SelectedProjectsProps {
  projects: Project[]
  totalProjects: number
}

export function SelectedProjects({
  projects,
  totalProjects,
}: SelectedProjectsProps) {
  return (
    <section
      id="projects"
      aria-labelledby="selected-work-heading"
      className="border-t border-[var(--rule)] py-20 md:py-28 lg:py-32"
    >
      <EditorialContainer>
        <div className="editorial-grid gap-y-4 mb-10 md:mb-14">
          <div className="col-span-4 md:col-span-3 lg:col-span-3 flex items-center gap-2.5 self-start pt-1.5">
            <span className="editorial-label tabular-nums text-[var(--accent)]">01</span>
            <span className="h-px w-5 bg-[var(--rule-strong)]" aria-hidden="true" />
            <span className="editorial-label text-[var(--fg-muted)]">Selected Work</span>
          </div>
          <div className="col-span-4 md:col-span-5 lg:col-span-9 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2
              id="selected-work-heading"
              className="editorial-section-title text-[var(--fg)]"
            >
              Featured Projects
            </h2>
            {totalProjects > 0 && (
              <Link
                href="/projects"
                className="editorial-link editorial-label text-[var(--fg-muted)] shrink-0"
              >
                Full Archive ({totalProjects})
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>

        {projects.length === 0 ? (
          <Reveal>
            <div className="border-t border-b border-[var(--rule)] py-12 md:py-16 editorial-grid gap-y-6 items-center">
              <div className="col-span-4 md:col-span-5 lg:col-span-8">
                <p className="font-display text-xl sm:text-2xl font-medium text-[var(--fg)] mb-2">
                  {totalProjects > 0
                    ? `${totalProjects} ${totalProjects === 1 ? 'project is' : 'projects are'} published in the archive.`
                    : 'Selected work is currently being curated.'}
                </p>
                <p className="text-sm sm:text-base text-[var(--fg-muted)] max-w-[54ch]">
                  {totalProjects > 0
                    ? 'No projects are pinned as featured on the homepage yet. Explore the full project archive to inspect published work.'
                    : 'Published projects from Sanity Studio will appear here automatically.'}
                </p>
              </div>
              {totalProjects > 0 && (
                <div className="col-span-4 md:col-span-3 lg:col-span-4 flex md:justify-end">
                  <EditorialLinkButton href="/projects" variant="secondary">
                    Explore Archive
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </EditorialLinkButton>
                </div>
              )}
            </div>
          </Reveal>
        ) : (
          <div className="divide-y divide-[var(--rule)] border-t border-b border-[var(--rule)]">
            {projects.map((project, index) => {
              const reversed = projects.length >= 2 && index % 2 === 1
              const imageUrl = project.mainImage
                ? urlFor(project.mainImage).width(1200).height(750).fit('crop').auto('format').url()
                : null
              const summary = project.shortSummary || project.description
              const slug = project.slug?.current
              const showCaseStudy = Boolean(slug && project.caseStudyVisible !== false)

              return (
                <Reveal key={project._id} delay={index * 0.05}>
                  <article className="py-12 md:py-16 lg:py-20 editorial-grid gap-y-8 items-start group">
                    {/* Index Column */}
                    <div className="col-span-4 lg:col-span-1 flex items-center justify-between lg:block">
                      <span className="editorial-label tabular-nums text-[var(--fg-muted)]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {project.category && (
                        <span className="editorial-label text-[var(--fg-muted)] lg:hidden">
                          {formatProjectCategory(project.category)}
                        </span>
                      )}
                    </div>

                    {/* Visual Column */}
                    <div
                      className={cn(
                        'col-span-4 md:col-span-4 lg:col-span-6',
                        reversed && 'lg:order-3'
                      )}
                    >
                      {showCaseStudy ? (
                        <Link
                          href={`/projects/${slug}`}
                          aria-label={`Read case study for ${project.title}`}
                          className="block relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[var(--rule)] bg-[var(--surface)]"
                        >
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
                        </Link>
                      ) : (
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-[var(--rule)] bg-[var(--surface)]">
                          {imageUrl ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={imageUrl}
                              alt={project.mainImage?.alt || project.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <ProjectPlaceholderPlate
                              title={project.title}
                              category={project.category}
                              index={index}
                            />
                          )}
                        </div>
                      )}
                    </div>

                    {/* Editorial Content Column */}
                    <div
                      className={cn(
                        'col-span-4 md:col-span-4 lg:col-span-5 flex flex-col justify-between gap-6',
                        reversed ? 'lg:order-2 lg:pr-6' : 'lg:pl-6'
                      )}
                    >
                      <div>
                        {(project.category || project.role) && (
                          <p className="editorial-label text-[var(--accent)] mb-3 hidden lg:block">
                            {[formatProjectCategory(project.category), project.role]
                              .filter(Boolean)
                              .join(' · ')}
                          </p>
                        )}
                        <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--fg)] mb-3">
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
                        </h3>
                        <p className="text-sm sm:text-base leading-relaxed text-[var(--fg-secondary)] line-clamp-4">
                          {summary}
                        </p>
                      </div>

                      {project.technologies && project.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 6).map((tech) => (
                            <EditorialTag key={tech}>{tech}</EditorialTag>
                          ))}
                          {project.technologies.length > 6 && (
                            <EditorialTag className="text-[var(--fg-muted)]">
                              +{project.technologies.length - 6}
                            </EditorialTag>
                          )}
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2 border-t border-[var(--rule)]">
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
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        )}
      </EditorialContainer>
    </section>
  )
}

export { SectionIndexHeader }
