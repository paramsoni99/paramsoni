'use client'

import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ArrowDown } from 'lucide-react'
import type { SanityImageSource } from '@sanity/image-url/lib/types/types'
import type { SocialLink } from '@/lib/types'
import { BinaryPortrait } from '@/components/home/BinaryPortrait'
import { EditorialLinkButton } from '@/components/shared/EditorialPrimitives'

interface HeroProps {
  name: string
  title: string
  introduction?: string | null
  tagline?: string | null
  profileImage?: SanityImageSource | null
  profileImageAlt?: string
  socialLinks?: SocialLink[]
  resumeUrl?: string | null
}

const EASE = [0.22, 1, 0.36, 1] as const

export function HeroSection({
  name,
  title,
  introduction,
  tagline,
  profileImage,
  profileImageAlt,
  socialLinks = [],
  resumeUrl,
}: HeroProps) {
  const nameParts = name.trim().split(/\s+/)
  const firstLine = nameParts.length > 1 ? nameParts.slice(0, -1).join(' ') : name
  const secondLine = nameParts.length > 1 ? nameParts[nameParts.length - 1] : null

  return (
    <section className="relative pt-24 md:pt-28 lg:pt-32 pb-12 md:pb-16 min-h-[100svh] flex flex-col justify-between">
      <div className="editorial-container flex-1 flex flex-col justify-center">
        <div className="editorial-grid gap-y-12 lg:gap-y-0 items-end">
          {/* Left Masthead Column */}
          <div className="col-span-4 md:col-span-5 lg:col-span-8 flex flex-col justify-end lg:pr-8">
            {/* Eyebrow Metadata */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="flex flex-wrap items-center gap-3 mb-6 md:mb-8"
            >
              <span className="editorial-label tabular-nums text-[var(--accent)]">
                00 / Portfolio
              </span>
              <span className="h-px w-6 bg-[var(--rule-strong)]" aria-hidden="true" />
              <span className="editorial-label text-[var(--fg-muted)]">
                {tagline || '01010000 01010011'}
              </span>
            </motion.div>

            {/* Primary Display Name */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EASE }}
              className="editorial-display text-[var(--fg)] mb-6 md:mb-8"
            >
              <span className="block">{firstLine}</span>
              {secondLine && (
                <span className="block text-[var(--fg)]">{secondLine}</span>
              )}
            </motion.h1>

            {/* CMS-configured Headline */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
              className="font-sans text-lg sm:text-xl md:text-[22px] font-normal leading-snug text-[var(--fg-secondary)] max-w-[44ch] mb-4"
            >
              {title}
            </motion.p>

            {/* Optional CMS Introduction / Bio */}
            {introduction && (
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
                className="editorial-lead text-[var(--fg-muted)] max-w-[54ch] mb-8 md:mb-10"
              >
                {introduction}
              </motion.p>
            )}

            {/* Selected CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: introduction ? 0.26 : 0.2, ease: EASE }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <EditorialLinkButton href="/projects" variant="primary">
                View Work
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </EditorialLinkButton>

              <EditorialLinkButton href="/#contact" variant="secondary">
                Contact
              </EditorialLinkButton>

              {resumeUrl && (
                <EditorialLinkButton href={resumeUrl} variant="secondary" external>
                  Resume
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </EditorialLinkButton>
              )}
            </motion.div>

            {/* CMS Social Links (rendered only when populated in Sanity) */}
            {socialLinks.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.32, ease: EASE }}
                className="mt-8 pt-6 border-t border-[var(--rule)] flex flex-wrap items-center gap-x-6 gap-y-2"
              >
                {socialLinks.map((link) => (
                  <a
                    key={link._id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link editorial-label text-[var(--fg-muted)]"
                  >
                    {link.label || link.platform}
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                ))}
              </motion.div>
            )}
          </div>

          {/* Right Binary Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
            className="col-span-4 md:col-span-3 lg:col-span-4 max-w-[300px] sm:max-w-[340px] md:max-w-none w-full"
          >
            <BinaryPortrait
              image={profileImage}
              alt={profileImageAlt || `Portrait of ${name}`}
              name={name}
            />
          </motion.div>
        </div>
      </div>

      {/* Bottom Hairline Metadata Strip */}
      <div className="editorial-container mt-14 md:mt-20">
        <div className="border-t border-[var(--rule)] pt-4 flex items-center justify-between gap-4">
          <span className="editorial-label text-[var(--fg-muted)] tabular-nums">
            © {new Date().getFullYear()} {name}
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:inline editorial-label text-[var(--fg-muted)] opacity-60 tracking-[0.18em]"
          >
            01000100 · 01000101 · 01010110
          </span>
          <a
            href="#projects"
            className="editorial-label text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors inline-flex items-center gap-1.5"
          >
            Scroll
            <ArrowDown className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
