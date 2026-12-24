import type { MetadataRoute } from 'next'
import { client, projectSlugsQuery } from '@/lib/sanity'
import { getSiteUrl } from '@/lib/site-url'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl()
  if (!baseUrl) {
    // Avoid inventing an unverified production domain when neither NEXT_PUBLIC_SITE_URL nor VERCEL_URL is set
    return []
  }

  const now = new Date()
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/projects`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/credentials`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
  ]

  try {
    const slugs = await client.fetch<Array<{ slug: string }>>(projectSlugsQuery)
    const projectRoutes: MetadataRoute.Sitemap = slugs
      .filter((item) => Boolean(item.slug))
      .map((item) => ({
        url: `${baseUrl}/projects/${item.slug}`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.8,
      }))
    return [...staticRoutes, ...projectRoutes]
  } catch {
    return staticRoutes
  }
}
