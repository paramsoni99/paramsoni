import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { EditorialContainer } from '@/components/shared/EditorialPrimitives'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--fg)] flex items-center">
      <EditorialContainer>
        <div className="max-w-xl py-24">
          <p className="editorial-label tabular-nums text-[var(--accent)] mb-4">
            404 / Not Found
          </p>
          <h1 className="editorial-page-title text-[var(--fg)] mb-5">
            Page not found.
          </h1>
          <p className="editorial-lead text-[var(--fg-secondary)] mb-8">
            The page or project case study you requested does not exist or is not
            currently published.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/"
              className="editorial-link editorial-label text-[var(--fg)]"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Back Home
            </Link>
            <Link
              href="/projects"
              className="editorial-link editorial-label text-[var(--fg-muted)]"
            >
              Browse Projects
            </Link>
          </div>
        </div>
      </EditorialContainer>
    </main>
  )
}
