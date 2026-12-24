// Single source of truth for all GROQ queries.
// All new fields are optional so existing documents (such as Cloud Nest) remain fully compatible.

const projectCardProjection = `{
  _id,
  _createdAt,
  _updatedAt,
  title,
  slug,
  shortSummary,
  description,
  mainImage,
  technologies,
  liveUrl,
  githubUrl,
  featured,
  order,
  category,
  status,
  role,
  startDate,
  endDate,
  caseStudyVisible
}`

export const projectsQuery = `
  *[_type == "project"] | order(coalesce(order, 999) asc, _createdAt desc) ${projectCardProjection}
`

export const featuredProjectsQuery = `
  *[_type == "project" && featured == true] | order(coalesce(order, 999) asc, _createdAt desc) [0...3] ${projectCardProjection}
`

export const projectBySlugQuery = `
  *[_type == "project" && slug.current == $slug][0] {
    _id,
    _createdAt,
    _updatedAt,
    title,
    slug,
    shortSummary,
    description,
    mainImage,
    technologies,
    liveUrl,
    githubUrl,
    featured,
    order,
    category,
    status,
    role,
    teamInfo,
    startDate,
    endDate,
    problem,
    solution,
    features,
    technicalApproach,
    architecture,
    technicalDecisions,
    challenges,
    outcomes,
    gallery,
    demoVideoUrl,
    caseStudyVisible
  }
`

export const projectByIdQuery = `
  *[_type == "project" && _id == $id][0] ${projectCardProjection}
`

export const projectSlugsQuery = `
  *[_type == "project" && defined(slug.current)] {
    "slug": slug.current
  }
`

export const skillsQuery = `
  *[_type == "skill"] | order(coalesce(order, 999) asc, category asc, name asc) {
    _id,
    name,
    category,
    proficiency,
    logo,
    officialUrl,
    description,
    order,
    featured,
    "relatedProjects": relatedProjects[]->{
      _id,
      title,
      slug
    }
  }
`

export const experienceQuery = `
  *[_type == "experience"] | order(startDate desc) {
    _id,
    title,
    company,
    startDate,
    endDate,
    current,
    location,
    description,
    logo,
    type,
    responsibilities,
    achievements,
    externalUrl
  }
`

export const educationQuery = `
  *[_type == "education"] | order(coalesce(order, 999) asc, startDate desc) {
    _id,
    institution,
    degree,
    field,
    startDate,
    endDate,
    current,
    description,
    institutionUrl,
    order
  }
`

export const certificatesQuery = `
  *[_type == "certificate"] | order(coalesce(order, 999) asc, issueDate desc) {
    _id,
    name,
    issuer,
    issueDate,
    expirationDate,
    credentialUrl,
    credentialId,
    description,
    "certificateFileUrl": certificateFile.asset->url,
    certificateImage,
    order
  }
`

export const achievementsQuery = `
  *[_type == "achievement"] | order(coalesce(order, 999) asc, date desc) {
    _id,
    title,
    organization,
    date,
    category,
    description,
    proofUrl,
    image,
    order
  }
`

export const socialLinksQuery = `
  *[_type == "socialLink"] | order(coalesce(order, 999) asc, platform asc) {
    _id,
    platform,
    url,
    icon,
    label,
    order
  }
`

export const siteSettingsQuery = `
  *[_type == "siteSettings"][0] {
    name,
    title,
    tagline,
    introduction,
    bio,
    about,
    profileImage,
    email,
    location,
    "resumeUrl": resumePdf.asset->url,
    githubUrl,
    linkedinUrl,
    otherSocialUrls,
    availability,
    availabilityNote,
    seoTitle,
    seoDescription,
    ogImage,
    currentlyExploring
  }
`

// Single combined query for the homepage to avoid duplicate CMS round-trips
export const homepageQuery = `{
  "settings": *[_type == "siteSettings"][0] {
    name,
    title,
    tagline,
    introduction,
    bio,
    profileImage,
    email,
    location,
    "resumeUrl": resumePdf.asset->url,
    githubUrl,
    linkedinUrl,
    otherSocialUrls,
    availability,
    availabilityNote,
    currentlyExploring
  },
  "featuredProjects": *[_type == "project" && featured == true] | order(coalesce(order, 999) asc, _createdAt desc) [0...3] ${projectCardProjection},
  "totalProjects": count(*[_type == "project"]),
  "skills": *[_type == "skill"] | order(coalesce(order, 999) asc, category asc, name asc) {
    _id,
    name,
    category,
    logo,
    officialUrl,
    order
  },
  "experience": *[_type == "experience"] | order(startDate desc) {
    _id,
    title,
    company,
    startDate,
    endDate,
    current,
    location,
    description,
    type,
    externalUrl
  },
  "education": *[_type == "education"] | order(coalesce(order, 999) asc, startDate desc) {
    _id,
    institution,
    degree,
    field,
    startDate,
    endDate,
    current,
    order
  },
  "certificates": *[_type == "certificate"] | order(coalesce(order, 999) asc, issueDate desc) {
    _id,
    name,
    issuer,
    issueDate,
    credentialUrl,
    order
  },
  "achievements": *[_type == "achievement"] | order(coalesce(order, 999) asc, date desc) {
    _id,
    title,
    organization,
    date,
    proofUrl,
    order
  },
  "socialLinks": *[_type == "socialLink"] | order(coalesce(order, 999) asc, platform asc) {
    _id,
    platform,
    url,
    icon,
    label,
    order
  }
}`

// Server-side archive metadata (lightweight: categories, total count, site chrome)
export const projectsArchiveMetaQuery = `{
  "settings": *[_type == "siteSettings"][0] {
    name,
    email,
    "resumeUrl": resumePdf.asset->url,
    githubUrl,
    linkedinUrl
  },
  "socialLinks": *[_type == "socialLink"] | order(coalesce(order, 999) asc, platform asc) {
    _id,
    platform,
    url,
    icon,
    label,
    order
  },
  "totalArchiveCount": count(*[_type == "project"]),
  "categories": array::unique(*[_type == "project" && defined(category)].category)
}`

export function buildProjectsArchiveQuery(sort: string) {
  const orderClause =
    sort === 'newest'
      ? 'coalesce(startDate, _createdAt) desc'
      : sort === 'title'
        ? 'title asc'
        : 'coalesce(order, 999) asc, _createdAt desc'

  const filter = `*[_type == "project" && ($category == "" || category == $category) && ($q == "" || title match $qPattern || shortSummary match $qPattern || description match $qPattern || count(technologies[@ match $qPattern]) > 0)]`

  return `{
    "items": ${filter} | order(${orderClause}) [$start...$end] ${projectCardProjection},
    "filteredCount": count(${filter})
  }`
}

export const caseStudyPageQuery = `{
  "settings": *[_type == "siteSettings"][0] {
    name,
    email,
    "resumeUrl": resumePdf.asset->url,
    githubUrl,
    linkedinUrl
  },
  "socialLinks": *[_type == "socialLink"] | order(coalesce(order, 999) asc, platform asc) {
    _id,
    platform,
    url,
    icon,
    label,
    order
  },
  "project": *[_type == "project" && slug.current == $slug][0] {
    _id,
    _createdAt,
    _updatedAt,
    title,
    slug,
    shortSummary,
    description,
    mainImage,
    technologies,
    liveUrl,
    githubUrl,
    featured,
    order,
    category,
    status,
    role,
    teamInfo,
    startDate,
    endDate,
    problem,
    solution,
    features,
    technicalApproach,
    architecture,
    technicalDecisions,
    challenges,
    outcomes,
    gallery,
    demoVideoUrl,
    caseStudyVisible
  },
  "relatedProjects": *[_type == "project" && slug.current != $slug && defined(slug.current)] | order(coalesce(order, 999) asc, _createdAt desc) [0...2] ${projectCardProjection}
}`

export const aboutPageQuery = `{
  "settings": *[_type == "siteSettings"][0] {
    name,
    title,
    tagline,
    introduction,
    bio,
    about,
    profileImage,
    email,
    location,
    "resumeUrl": resumePdf.asset->url,
    githubUrl,
    linkedinUrl,
    otherSocialUrls,
    availability,
    availabilityNote,
    currentlyExploring
  },
  "education": *[_type == "education"] | order(coalesce(order, 999) asc, startDate desc) {
    _id,
    institution,
    degree,
    field,
    startDate,
    endDate,
    current,
    description,
    institutionUrl,
    order
  },
  "experience": *[_type == "experience"] | order(startDate desc) {
    _id,
    title,
    company,
    startDate,
    endDate,
    current,
    location,
    description,
    logo,
    type,
    responsibilities,
    achievements,
    externalUrl
  },
  "socialLinks": *[_type == "socialLink"] | order(coalesce(order, 999) asc, platform asc) {
    _id,
    platform,
    url,
    icon,
    label,
    order
  }
}`

export const credentialsPageQuery = `{
  "settings": *[_type == "siteSettings"][0] {
    name,
    email,
    "resumeUrl": resumePdf.asset->url,
    githubUrl,
    linkedinUrl
  },
  "socialLinks": *[_type == "socialLink"] | order(coalesce(order, 999) asc, platform asc) {
    _id,
    platform,
    url,
    icon,
    label,
    order
  },
  "education": *[_type == "education"] | order(coalesce(order, 999) asc, startDate desc) {
    _id,
    institution,
    degree,
    field,
    startDate,
    endDate,
    current,
    description,
    institutionUrl,
    order
  },
  "certificates": *[_type == "certificate"] | order(coalesce(order, 999) asc, issueDate desc) {
    _id,
    name,
    issuer,
    issueDate,
    expirationDate,
    credentialUrl,
    credentialId,
    description,
    "certificateFileUrl": certificateFile.asset->url,
    certificateImage,
    order
  },
  "achievements": *[_type == "achievement"] | order(coalesce(order, 999) asc, date desc) {
    _id,
    title,
    organization,
    date,
    category,
    description,
    proofUrl,
    image,
    order
  }
}`

export const contactPageQuery = `{
  "settings": *[_type == "siteSettings"][0] {
    name,
    title,
    email,
    location,
    "resumeUrl": resumePdf.asset->url,
    "resumeFilename": resumePdf.asset->originalFilename,
    githubUrl,
    linkedinUrl,
    otherSocialUrls,
    availability,
    availabilityNote
  },
  "socialLinks": *[_type == "socialLink"] | order(coalesce(order, 999) asc, platform asc) {
    _id,
    platform,
    url,
    icon,
    label,
    order
  }
}`
