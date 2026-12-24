import Link from 'next/link'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import type { SocialLink } from '@/lib/types'
import { EditorialContainer } from '@/components/shared/EditorialPrimitives'

interface SiteFooterProps {
  name: string
  email?: string | null
  githubUrl?: string | null
  linkedinUrl?: string | null
  socialLinks?: SocialLink[]
}

const footerNav = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/credentials', label: 'Credentials' },
  { href: '/contact', label: 'Contact' },
]

export function SiteFooter({
  name,
  email,
  githubUrl,
  linkedinUrl,
  socialLinks = [],
}: SiteFooterProps) {
  const year = new Date().getFullYear()

  // Deduplicate external links across socialLink docs + siteSettings URLs
  const externalLinks: Array<{ label: string; url: string }> = []
  const seenUrls = new Set<string>()

  const pushUnique = (label: string, url?: string | null) => {
    if (!url || seenUrls.has(url)) return
    seenUrls.add(url)
    externalLinks.push({ label, url })
  }

  for (const link of socialLinks) {
    pushUnique(link.label || link.platform, link.url)
  }
  pushUnique('GitHub', githubUrl)
  pushUnique('LinkedIn', linkedinUrl)

  return (
    <footer className="border-t border-[var(--rule)] py-10 md:py-12">
      <EditorialContainer>
        <div className="editorial-grid gap-y-6 items-center">
          {/* Copyright */}
          <div className="col-span-4 md:col-span-3 lg:col-span-4">
            <p className="editorial-label text-[var(--fg-muted)] tabular-nums">
              © {year} {name}
            </p>
          </div>

          {/* Route Index */}
          <nav
            aria-label="Footer navigation"
            className="col-span-4 md:col-span-5 lg:col-span-5 flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {footerNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="editorial-label text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Back to Top */}
          <div className="col-span-4 md:col-span-8 lg:col-span-3 flex lg:justify-end">
            <a
              href="#top"
              className="editorial-label text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors inline-flex items-center gap-1.5"
            >
              Back to top
              <ArrowUp className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </div>

        {(externalLinks.length > 0 || email) && (
          <div className="mt-6 pt-5 border-t border-[var(--rule)] flex flex-wrap items-center gap-x-6 gap-y-2">
            {email && (
              <a
                href={`mailto:${email}`}
                className="editorial-label text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors"
              >
                {email}
              </a>
            )}
            {externalLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-label text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors inline-flex items-center gap-1"
              >
                {link.label}
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </EditorialContainer>
    </footer>
  )
}
