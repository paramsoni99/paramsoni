import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'
import type { SanityImageSource } from '@sanity/image-url/lib/types/types'

export const sanityProjectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'defmz74r'
export const sanityDataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
export const sanityApiVersion = '2024-01-01'

// Public read client: strictly published perspective so drafts never leak publicly.
// useCdn: false ensures webhook-triggered revalidation immediately reads fresh published data.
export const client = createClient({
  projectId: sanityProjectId,
  dataset: sanityDataset,
  apiVersion: sanityApiVersion,
  useCdn: false,
  perspective: 'published',
})

const builder = imageUrlBuilder(client)

export function urlFor(source: SanityImageSource) {
  return builder.image(source)
}

export {
  projectsQuery,
  featuredProjectsQuery,
  projectBySlugQuery,
  projectByIdQuery,
  projectSlugsQuery,
  skillsQuery,
  experienceQuery,
  educationQuery,
  certificatesQuery,
  achievementsQuery,
  socialLinksQuery,
  siteSettingsQuery,
  homepageQuery,
  projectsArchiveMetaQuery,
  buildProjectsArchiveQuery,
  caseStudyPageQuery,
  aboutPageQuery,
  credentialsPageQuery,
  contactPageQuery,
} from './queries'
