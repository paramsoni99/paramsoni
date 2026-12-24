import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import {
  client,
  projectsArchiveMetaQuery,
  buildProjectsArchiveQuery,
} from '@/lib/sanity'
import type { Project, SiteSettings, SocialLink } from '@/lib/types'
import { Navigation } from '@/components/Navigation'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { EditorialContainer } from '@/components/shared/EditorialPrimitives'
import { ArchiveFilters } from '@/components/projects/ArchiveFilters'
import { ArchiveProjectCard } from '@/components/projects/ArchiveProjectCard'

export const metadata: Metadata = {
  title: 'Projects — Param Soni',
  description:
    'Selected archive of web applications, software engineering builds, and technical case studies.',
  alternates: { canonical: '/projects' },
  openGraph: {
    title: 'Projects — Param Soni',
    description:
      'Selected archive of web applications, software engineering builds, and technical case studies.',
    type: 'website',
  },
}

const PROJECTS_PER_PAGE = 9

interface ArchiveMeta {
  settings: Pick<SiteSettings, 'name' | 'email' | 'resumeUrl' | 'githubUrl' | 'linkedinUrl'> | null
  socialLinks: SocialLink[]
  totalArchiveCount: number
  categories: string[]
}

interface ArchiveResults {
  items: Project[]
  filteredCount: number
}

interface ProjectsPageProps {
  searchParams: Promise<{
    q?: string
    category?: string
    sort?: string
    page?: string
  }>
}

function buildPageHref(
  page: number,
  q: string,
  category: string,
  sort: string
): string {
  const params = new URLSearchParams()
  if (q) params.set('q', q)
  if (category) params.set('category', category)
  if (sort && sort !== 'order') params.set('sort', sort)
  if (page > 1) params.set('page', String(page))
  const qs = params.toString()
  return qs ? `/projects?${qs}` : '/projects'
}

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const resolved = await searchParams
  const q = (resolved.q ?? '').trim()
  const category = (resolved.category ?? '').trim()
  const sort =
    resolved.sort === 'newest' || resolved.sort === 'title' ? resolved.sort : 'order'
  const rawPage = Number.parseInt(resolved.page ?? '1', 10)
  const currentPage = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1
  const start = (currentPage - 1) * PROJECTS_PER_PAGE
  const end = start + PROJECTS_PER_PAGE

  const query = buildProjectsArchiveQuery(sort)

  let meta: ArchiveMeta = {
    settings: null,
    socialLinks: [],
    totalArchiveCount: 0,
    categories: [],
  }
  let results: ArchiveResults = { items: [], filteredCount: 0 }

  try {
    const [fetchedMeta, fetchedResults] = await Promise.all([
      client.fetch<ArchiveMeta>(projectsArchiveMetaQuery),
      client.fetch<ArchiveResults>(query, {
        q,
        qPattern: `*${q}*`,
        category,
        start,
        end,
      }),
    ])
    meta = {
      settings: fetchedMeta?.settings ?? null,
      socialLinks: fetchedMeta?.socialLinks ?? [],
      totalArchiveCount: fetchedMeta?.totalArchiveCount ?? 0,
      categories: (fetchedMeta?.categories ?? []).filter(Boolean).sort(),
    }
    results = {
      items: fetchedResults?.items ?? [],
      filteredCount: fetchedResults?.filteredCount ?? 0,
    }
  } catch (error) {
    console.error('Error fetching projects archive:', error)
  }

  const ownerName = meta.settings?.name || 'Param Soni'
  const totalPages = Math.max(1, Math.ceil(results.filteredCount / PROJECTS_PER_PAGE))
  const hasActiveFilters = Boolean(q || category || sort !== 'order')
  const isSolo = results.items.length === 1 && results.filteredCount === 1

  return (
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--fg)] flex flex-col">
      <Navigation
        brandName={ownerName}
        resumeUrl={meta.settings?.resumeUrl}
        email={meta.settings?.email}
      />

      <main id="main-content" className="flex-1 pt-28 md:pt-36 pb-20 md:pb-28">
        <EditorialContainer>
          {/* Editorial Archive Masthead */}
          <header className="mb-10 md:mb-14 editorial-grid gap-y-6 items-end">
            <div className="col-span-4 md:col-span-5 lg:col-span-8">
              <div className="flex items-center gap-2.5 mb-5">
                <span className="editorial-label tabular-nums text-[var(--accent)]">
                  01 / Archive
                </span>
                <span className="h-px w-6 bg-[var(--rule-strong)]" aria-hidden="true" />
                <span className="editorial-label text-[var(--fg-muted)] tabular-nums">
                  {results.filteredCount}{' '}
                  {results.filteredCount === 1 ? 'Project' : 'Projects'}
                </span>
              </div>
              <h1 className="editorial-page-title text-[var(--fg)]">
                Projects
              </h1>
            </div>

            <div className="col-span-4 md:col-span-3 lg:col-span-4 lg:pb-1">
              <p className="text-sm sm:text-base leading-relaxed text-[var(--fg-secondary)] max-w-[40ch]">
                An index of published applications, engineering builds, and technical
                experiments fetched directly from Sanity.
              </p>
            </div>
          </header>

          {/* Data-driven Filters (search + optional categories + optional sort) */}
          <ArchiveFilters
            initialQuery={q}
            initialCategory={category}
            initialSort={sort}
            categories={meta.categories}
            totalArchiveCount={meta.totalArchiveCount}
            hasActiveFilters={hasActiveFilters}
          />

          {/* Results */}
          {results.items.length === 0 ? (
            <div className="border-t border-b border-[var(--rule)] py-16 md:py-24 text-center">
              <p className="font-display text-2xl font-medium text-[var(--fg)] mb-3">
                {hasActiveFilters
                  ? 'No projects match your current filters.'
                  : 'No projects have been published yet.'}
              </p>
              <p className="text-sm text-[var(--fg-muted)] mb-6">
                {hasActiveFilters
                  ? 'Try adjusting your search query or clearing active filters.'
                  : 'Check back soon as new builds are published in Sanity Studio.'}
              </p>
              {hasActiveFilters && (
                <Link
                  href="/projects"
                  className="inline-flex items-center px-5 py-2.5 rounded-[2px] border border-[var(--rule-strong)] editorial-label text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  Reset Filters
                </Link>
              )}
            </div>
          ) : isSolo ? (
            <ArchiveProjectCard
              project={results.items[0]}
              index={0}
              variant="solo"
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 lg:gap-x-8 gap-y-12">
              {results.items.map((project, index) => (
                <ArchiveProjectCard
                  key={project._id}
                  project={project}
                  index={start + index}
                  variant="grid"
                />
              ))}
            </div>
          )}

          {/* Server-side Pagination */}
          {totalPages > 1 && (
            <nav
              aria-label="Archive pagination"
              className="mt-16 pt-8 border-t border-[var(--rule)] flex flex-wrap items-center justify-between gap-4"
            >
              {currentPage > 1 ? (
                <Link
                  href={buildPageHref(currentPage - 1, q, category, sort)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[2px] border border-[var(--rule-strong)] editorial-label text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  Previous
                </Link>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[2px] border border-[var(--rule)] editorial-label text-[var(--fg-muted)] opacity-50">
                  <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  Previous
                </span>
              )}

              <p className="editorial-label tabular-nums text-[var(--fg-muted)]">
                Page {currentPage} of {totalPages}
              </p>

              {currentPage < totalPages ? (
                <Link
                  href={buildPageHref(currentPage + 1, q, category, sort)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[2px] border border-[var(--rule-strong)] editorial-label text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  Next
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[2px] border border-[var(--rule)] editorial-label text-[var(--fg-muted)] opacity-50">
                  Next
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              )}
            </nav>
          )}
        </EditorialContainer>
      </main>

      <SiteFooter
        name={ownerName}
        email={meta.settings?.email}
        githubUrl={meta.settings?.githubUrl}
        linkedinUrl={meta.settings?.linkedinUrl}
        socialLinks={meta.socialLinks}
      />
    </div>
  )
}
