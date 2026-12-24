import type { SchemaTypeDefinition } from 'sanity'

const richTextField = (name: string, title: string, description: string, group?: string) => ({
  name,
  title,
  type: 'array',
  ...(group ? { group } : {}),
  description,
  of: [
    {
      type: 'block',
      styles: [
        { title: 'Normal', value: 'normal' },
        { title: 'Heading 2', value: 'h2' },
        { title: 'Heading 3', value: 'h3' },
        { title: 'Quote', value: 'blockquote' },
      ],
      marks: {
        decorators: [
          { title: 'Strong', value: 'strong' },
          { title: 'Emphasis', value: 'em' },
          { title: 'Code', value: 'code' },
        ],
        annotations: [
          {
            name: 'link',
            type: 'object',
            title: 'Link',
            fields: [
              {
                name: 'href',
                type: 'url',
                title: 'URL',
                validation: (Rule: { uri: (opts: { allowRelative: boolean; scheme: string[] }) => unknown }) =>
                  Rule.uri({ allowRelative: true, scheme: ['http', 'https', 'mailto'] }),
              },
            ],
          },
        ],
      },
    },
  ],
})

export const projectSchema: SchemaTypeDefinition = {
  name: 'project',
  title: 'Projects',
  type: 'document',
  groups: [
    { name: 'core', title: 'Core', default: true },
    { name: 'meta', title: 'Metadata & Timeline' },
    { name: 'caseStudy', title: 'Case Study' },
    { name: 'media', title: 'Media' },
    { name: 'links', title: 'Links & Visibility' },
  ],
  fields: [
    // ── Existing fields (preserved for compatibility) ──
    {
      name: 'title',
      title: 'Project Title',
      type: 'string',
      group: 'core',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'core',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'shortSummary',
      title: 'Short Summary',
      type: 'string',
      group: 'core',
      description: 'Concise 1-2 line editorial summary for project lists and cards.',
      validation: (Rule) => Rule.max(220),
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
      group: 'core',
      description: 'Full overview used on cards and as fallback case-study intro.',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'mainImage',
      title: 'Main Image',
      type: 'image',
      group: 'media',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          description: 'Describe the screenshot or visual for accessibility.',
        },
      ],
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'technologies',
      title: 'Technologies Used',
      type: 'array',
      group: 'meta',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags',
      },
    },
    {
      name: 'liveUrl',
      title: 'Live Demo URL',
      type: 'url',
      group: 'links',
    },
    {
      name: 'githubUrl',
      title: 'GitHub Repository URL',
      type: 'url',
      group: 'links',
    },
    {
      name: 'featured',
      title: 'Featured Project',
      type: 'boolean',
      group: 'links',
      description: 'Feature this project prominently on the homepage.',
      initialValue: false,
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      group: 'links',
      description: 'Lower numbers appear first.',
      initialValue: 0,
    },

    // ── New optional metadata fields ──
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      group: 'meta',
      options: {
        list: [
          { title: 'Cloud / Full-Stack', value: 'full-stack' },
          { title: 'Web Applications', value: 'web-app' },
          { title: 'Frontend', value: 'frontend' },
          { title: 'Backend', value: 'backend' },
          { title: 'AI / Machine Learning', value: 'ai-ml' },
          { title: 'Research / Quantum Computing', value: 'quantum-ml' },
          { title: 'Systems / Engineering', value: 'systems' },
          { title: 'Mobile', value: 'mobile' },
          { title: 'Tooling', value: 'tooling' },
          { title: 'Open Source', value: 'open-source' },
          { title: 'Academic / Hackathon', value: 'academic' },
          { title: 'Other', value: 'other' },
        ],
      },
    },
    {
      name: 'status',
      title: 'Project Status',
      type: 'string',
      group: 'meta',
      options: {
        list: [
          { title: 'Completed', value: 'completed' },
          { title: 'Prototype', value: 'prototype' },
          { title: 'Research', value: 'research' },
          { title: 'Academic', value: 'academic' },
          { title: 'In Progress', value: 'in-progress' },
          { title: 'Archived', value: 'archived' },
          { title: 'Concept', value: 'concept' },
        ],
      },
    },
    {
      name: 'role',
      title: 'Your Role',
      type: 'string',
      group: 'meta',
      description: 'e.g., Lead Full-Stack Developer, Solo Builder',
    },
    {
      name: 'teamInfo',
      title: 'Team Information',
      type: 'string',
      group: 'meta',
      description: 'e.g., Solo project or Team of 3',
    },
    {
      name: 'startDate',
      title: 'Start Date',
      type: 'date',
      group: 'meta',
    },
    {
      name: 'endDate',
      title: 'End Date',
      type: 'date',
      group: 'meta',
    },

    // ── New optional case-study fields ──
    richTextField('problem', 'Problem Statement', 'What problem or user need prompted this project?', 'caseStudy'),
    richTextField('solution', 'Solution', 'How does the project solve the problem?', 'caseStudy'),
    {
      name: 'features',
      title: 'Key Features',
      type: 'array',
      group: 'caseStudy',
      of: [{ type: 'string' }],
      description: 'Notable capabilities delivered in this project.',
    },
    richTextField('technicalApproach', 'Technical Approach', 'Implementation strategy and key engineering details.', 'caseStudy'),
    richTextField('architecture', 'Architecture', 'High-level system design, data flow, or infrastructure.', 'caseStudy'),
    {
      name: 'technicalDecisions',
      title: 'Technical Decisions',
      type: 'array',
      group: 'caseStudy',
      of: [
        {
          type: 'object',
          name: 'technicalDecision',
          fields: [
            {
              name: 'decision',
              title: 'Decision',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'rationale',
              title: 'Rationale & Trade-offs',
              type: 'text',
              rows: 3,
            },
          ],
          preview: {
            select: { title: 'decision', subtitle: 'rationale' },
          },
        },
      ],
    },
    richTextField('challenges', 'Challenges & Learnings', 'Key obstacles encountered and how they were resolved.', 'caseStudy'),
    {
      name: 'outcomes',
      title: 'Outcomes',
      type: 'array',
      group: 'caseStudy',
      of: [{ type: 'string' }],
      description: 'Factual outcomes, deliverables, or lessons learned.',
    },

    // ── New optional media fields ──
    {
      name: 'gallery',
      title: 'Project Gallery',
      type: 'array',
      group: 'media',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
            },
            {
              name: 'caption',
              title: 'Caption',
              type: 'string',
            },
          ],
        },
      ],
    },
    {
      name: 'demoVideoUrl',
      title: 'Demo Video URL',
      type: 'url',
      group: 'media',
      description: 'Optional URL to a walkthrough video (YouTube, Vimeo, Loom, etc.).',
    },
    {
      name: 'caseStudyVisible',
      title: 'Case Study Page Visible',
      type: 'boolean',
      group: 'links',
      description: 'When enabled, renders the dedicated /projects/[slug] case study page.',
      initialValue: true,
    },
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
    {
      title: 'Newest First',
      name: 'startDateDesc',
      by: [{ field: 'startDate', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      category: 'category',
      featured: 'featured',
      order: 'order',
      media: 'mainImage',
    },
    prepare({ title, category, featured, order, media }) {
      const parts = [
        featured ? 'Featured' : null,
        category || null,
        typeof order === 'number' ? `#${order}` : null,
      ].filter(Boolean)
      return {
        title: title || 'Untitled Project',
        subtitle: parts.join(' · ') || 'Project',
        media,
      }
    },
  },
}
