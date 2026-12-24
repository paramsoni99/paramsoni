'use client'

import { useState, useEffect, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface NavigationProps {
  brandName?: string
  resumeUrl?: string | null
  email?: string | null
}

const navItems = [
  { href: '/', label: 'Home', index: '00' },
  { href: '/projects', label: 'Projects', index: '01' },
  { href: '/about', label: 'About', index: '02' },
  { href: '/credentials', label: 'Credentials', index: '03' },
  { href: '/contact', label: 'Contact', index: '04' },
]

export function Navigation({
  brandName = 'Param Soni',
  resumeUrl,
  email,
}: NavigationProps) {
  const pathname = usePathname()
  const { setTheme, resolvedTheme } = useTheme()
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null)
  const isMobileOpen = mobileMenuPath === pathname
  const setIsMobileOpen = (open: boolean) => setMobileMenuPath(open ? pathname : null)

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!isMobileOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuPath(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isMobileOpen])

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
  }

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 h-16 transition-colors duration-200',
          isScrolled
            ? 'bg-[var(--bg)] border-b border-[var(--rule)]'
            : 'bg-transparent border-b border-transparent'
        )}
      >
        <div className="editorial-container h-full flex items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 font-display text-sm sm:text-[15px] font-semibold uppercase tracking-[0.06em] text-[var(--fg)] hover:opacity-80 transition-opacity whitespace-nowrap"
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]"
              aria-hidden="true"
            />
            <span>{brandName}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-7"
          >
            {navItems.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative py-2 editorial-label transition-colors duration-150 whitespace-nowrap',
                    active
                      ? 'text-[var(--fg)]'
                      : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                  )}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 bottom-0 h-px bg-[var(--accent)]"
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </Link>
              )
            })}

            {resumeUrl && (
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 py-2 editorial-label text-[var(--fg-muted)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
              >
                Resume
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
            )}

            {mounted && (
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} theme`}
                className="ml-1 inline-flex items-center justify-center w-9 h-9 rounded-[2px] border border-[var(--rule)] text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:border-[var(--accent)] transition-colors cursor-pointer"
              >
                {resolvedTheme === 'dark' ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>
            )}
          </nav>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            {mounted && (
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} theme`}
                className="inline-flex items-center justify-center w-10 h-10 rounded-[2px] border border-[var(--rule)] text-[var(--fg-secondary)] hover:text-[var(--fg)] transition-colors cursor-pointer"
              >
                {resolvedTheme === 'dark' ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-navigation"
              aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center gap-1.5 h-10 px-3 rounded-[2px] border border-[var(--rule-strong)] editorial-label text-[var(--fg)] cursor-pointer"
            >
              {isMobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span>{isMobileOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-viewport Editorial Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[var(--bg)] pt-20 pb-8 flex flex-col md:hidden"
          >
            <div className="editorial-container flex flex-col flex-1 justify-between">
              <nav aria-label="Mobile navigation" className="divide-y divide-[var(--rule)] border-t border-b border-[var(--rule)]">
                {navItems.map((item) => {
                  const active = isActive(item.href)
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className="flex items-baseline justify-between py-5 group"
                    >
                      <span
                        className={cn(
                          'font-display text-3xl font-semibold tracking-tight transition-colors',
                          active ? 'text-[var(--accent)]' : 'text-[var(--fg)] group-hover:text-[var(--accent)]'
                        )}
                      >
                        {item.label}
                      </span>
                      <span className="editorial-label tabular-nums text-[var(--fg-muted)]">
                        {item.index}
                      </span>
                    </Link>
                  )
                })}
                {resumeUrl && (
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsMobileOpen(false)}
                    className="flex items-baseline justify-between py-5 group"
                  >
                    <span className="font-display text-3xl font-semibold tracking-tight text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
                      Resume
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-[var(--fg-muted)]" aria-hidden="true" />
                  </a>
                )}
              </nav>

              {email && (
                <div className="pt-6">
                  <p className="editorial-label text-[var(--fg-muted)] mb-1.5">Direct Email</p>
                  <a
                    href={`mailto:${email}`}
                    className="editorial-link font-mono text-sm text-[var(--fg)]"
                  >
                    {email}
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
