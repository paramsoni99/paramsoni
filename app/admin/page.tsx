import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ExternalLink } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Admin | Param Soni',
  description: 'Content management is handled through Sanity Studio.',
  robots: {
    index: false,
    follow: false,
  },
}

const STUDIO_URL =
  process.env.NEXT_PUBLIC_SANITY_STUDIO_URL || 'https://param-dev.sanity.studio'
const MANAGE_URL = 'https://www.sanity.io/manage/project/defmz74r'

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-lg bg-card rounded-lg border border-border p-8">
        <h1 className="text-2xl font-bold text-foreground mb-2">
          Content Administration
        </h1>
        <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
          Legacy password-based login has been retired. Portfolio content is
          managed securely through Sanity Studio with your Sanity account.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <a
            href={STUDIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-accent-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Open Sanity Studio
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href={MANAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-border text-foreground text-sm font-medium hover:border-accent transition-colors"
          >
            Sanity Project Console
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to portfolio
        </Link>
      </div>
    </div>
  )
}
