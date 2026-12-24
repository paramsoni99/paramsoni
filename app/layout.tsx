import type { Metadata } from 'next'
import { Bricolage_Grotesque, IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { MotionProvider } from '@/components/motion-provider'
import { client, urlFor, siteSettingsQuery } from '@/lib/sanity'
import { getSiteUrl, isPreviewDeployment } from '@/lib/site-url'
import type { SiteSettings } from '@/lib/types'
import './globals.css'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-bricolage',
})

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-sans',
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
})

async function fetchSeoSettings(): Promise<SiteSettings | null> {
  try {
    return await client.fetch<SiteSettings | null>(siteSettingsQuery)
  } catch {
    return null
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await fetchSeoSettings()
  const siteUrl = getSiteUrl()
  const isPreview = isPreviewDeployment()

  const ownerName = settings?.name || 'Param Soni'
  const defaultTitle =
    settings?.seoTitle ||
    `${ownerName} — ${settings?.title || 'Full-Stack Developer'}`
  const defaultDescription =
    settings?.seoDescription ||
    settings?.introduction ||
    settings?.bio ||
    'B.Tech Information Technology student and aspiring software engineer crafting web applications and digital systems.'

  const ogImageUrl = settings?.ogImage
    ? urlFor(settings.ogImage).width(1200).height(630).fit('crop').url()
    : undefined

  return {
    ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
    title: {
      default: defaultTitle,
      template: `%s`,
    },
    description: defaultDescription,
    icons: {
      icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    },
    openGraph: {
      type: 'website',
      siteName: ownerName,
      title: defaultTitle,
      description: defaultDescription,
      ...(ogImageUrl ? { images: [{ url: ogImageUrl, alt: ownerName }] } : {}),
    },
    twitter: {
      card: ogImageUrl ? 'summary_large_image' : 'summary',
      title: defaultTitle,
      description: defaultDescription,
      ...(ogImageUrl ? { images: [ogImageUrl] } : {}),
    },
    robots: isPreview
      ? { index: false, follow: false }
      : { index: true, follow: true },
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const settings = await fetchSeoSettings()
  const siteUrl = getSiteUrl()
  const sameAs = [settings?.githubUrl, settings?.linkedinUrl].filter(
    (u): u is string => Boolean(u)
  )

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: settings?.name || 'Param Soni',
    ...(settings?.title ? { jobTitle: settings.title } : {}),
    ...(siteUrl ? { url: siteUrl } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  }

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="font-sans antialiased bg-[var(--bg)] text-[var(--fg)] overflow-x-hidden">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-[2px] focus:bg-[var(--accent-surface)] focus:text-[var(--accent-fg)] editorial-label"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replaceAll('<', '\\u003c'),
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
