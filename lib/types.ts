import type { SanityImageSource } from '@sanity/image-url/lib/types/types'

export interface SanitySlug {
  current: string
}

export interface SanityImageField {
  _type?: 'image'
  asset?: {
    _ref?: string
    _type?: 'reference'
    url?: string
  }
  hotspot?: {
    x: number
    y: number
    height: number
    width: number
  }
  alt?: string
  caption?: string
}

export interface SanityFileField {
  asset?: {
    _ref?: string
    url?: string
    originalFilename?: string
  }
}

export interface PortableTextBlock {
  _key?: string
  _type: 'block'
  style?: string
  children?: Array<{
    _key?: string
    _type: 'span'
    text: string
    marks?: string[]
  }>
  markDefs?: Array<{
    _key: string
    _type: string
    href?: string
  }>
}

export interface TechnicalDecision {
  _key?: string
  decision: string
  rationale?: string
}

export interface Project {
  _id: string
  _createdAt?: string
  _updatedAt?: string
  title: string
  slug: SanitySlug
  shortSummary?: string
  description: string
  mainImage?: SanityImageField & SanityImageSource
  technologies?: string[]
  liveUrl?: string
  githubUrl?: string
  featured?: boolean
  order?: number
  category?: string
  status?:
    | 'completed'
    | 'prototype'
    | 'research'
    | 'academic'
    | 'in-progress'
    | 'archived'
    | 'concept'
  role?: string
  teamInfo?: string
  startDate?: string
  endDate?: string
  problem?: PortableTextBlock[]
  solution?: PortableTextBlock[]
  features?: string[]
  technicalApproach?: PortableTextBlock[]
  architecture?: PortableTextBlock[]
  technicalDecisions?: TechnicalDecision[]
  challenges?: PortableTextBlock[]
  outcomes?: string[]
  gallery?: Array<SanityImageField & SanityImageSource>
  demoVideoUrl?: string
  caseStudyVisible?: boolean
}

export interface Skill {
  _id: string
  name: string
  category: 'frontend' | 'backend' | 'languages' | 'tools' | string
  proficiency?: 'beginner' | 'intermediate' | 'advanced' | 'expert' | string
  logo?: SanityImageField & SanityImageSource
  officialUrl?: string
  description?: string
  order?: number
  relatedProjects?: Array<{
    _id: string
    title: string
    slug: SanitySlug
  }>
  featured?: boolean
}

export interface Experience {
  _id: string
  title: string
  company: string
  startDate: string
  endDate?: string
  current?: boolean
  location?: string
  description?: string
  logo?: SanityImageField & SanityImageSource
  type?: string
  responsibilities?: string[]
  achievements?: string[]
  externalUrl?: string
}

export interface Education {
  _id: string
  institution: string
  degree: string
  field?: string
  startDate: string
  endDate?: string
  current?: boolean
  description?: string
  institutionUrl?: string
  order?: number
}

export interface Certificate {
  _id: string
  name: string
  issuer: string
  issueDate: string
  expirationDate?: string
  credentialUrl?: string
  credentialId?: string
  description?: string
  certificateFileUrl?: string
  certificateImage?: SanityImageField & SanityImageSource
  order?: number
}

export interface Achievement {
  _id: string
  title: string
  organization: string
  date: string
  category?: string
  description?: string
  proofUrl?: string
  image?: SanityImageField & SanityImageSource
  order?: number
}

export interface SocialLink {
  _id: string
  platform: string
  url: string
  icon?: string
  label?: string
  order?: number
}

export interface ExploringItem {
  _key?: string
  topic: string
  note?: string
  url?: string
}

export interface OtherSocialUrl {
  _key?: string
  label: string
  url: string
}

export interface SiteSettings {
  name: string
  title: string
  tagline?: string
  introduction?: string
  bio?: string
  about?: PortableTextBlock[]
  profileImage?: SanityImageField & SanityImageSource
  email?: string
  location?: string
  resumeUrl?: string
  resumeFilename?: string
  githubUrl?: string
  linkedinUrl?: string
  otherSocialUrls?: OtherSocialUrl[]
  availability?: 'open' | 'freelance' | 'unavailable' | 'hidden'
  availabilityNote?: string
  seoTitle?: string
  seoDescription?: string
  ogImage?: SanityImageField & SanityImageSource
  currentlyExploring?: ExploringItem[]
}
