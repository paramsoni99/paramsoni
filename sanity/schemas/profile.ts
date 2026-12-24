import type { SchemaTypeDefinition } from 'sanity'

export const skillSchema: SchemaTypeDefinition = {
  name: 'skill',
  title: 'Skills',
  type: 'document',
  fields: [
    // ── Existing fields (preserved) ──
    {
      name: 'name',
      title: 'Skill Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Frontend', value: 'frontend' },
          { title: 'Web Development', value: 'web-development' },
          { title: 'Backend & Databases', value: 'backend' },
          { title: 'Programming Languages', value: 'languages' },
          { title: 'Cloud & AI', value: 'cloud-ai' },
          { title: 'Tools & Platforms', value: 'tools' },
          { title: 'Design & Creative Tools', value: 'design' },
        ],
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'proficiency',
      title: 'Proficiency Level',
      type: 'string',
      options: {
        list: [
          { title: 'Beginner', value: 'beginner' },
          { title: 'Intermediate', value: 'intermediate' },
          { title: 'Advanced', value: 'advanced' },
          { title: 'Expert', value: 'expert' },
        ],
      },
      initialValue: 'intermediate',
    },

    // ── New optional fields ──
    {
      name: 'logo',
      title: 'Logo / Icon',
      type: 'image',
      options: { hotspot: true },
      fields: [
        {
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
        },
      ],
    },
    {
      name: 'officialUrl',
      title: 'Official URL',
      type: 'url',
      description: 'Link to official documentation or website.',
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 2,
      description: 'Optional brief note on how you use this technology.',
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 0,
    },
    {
      name: 'relatedProjects',
      title: 'Related Projects',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'project' }] }],
      description: 'Projects built with this skill.',
    },
    {
      name: 'featured',
      title: 'Featured Skill',
      type: 'boolean',
      initialValue: false,
    },
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [
        { field: 'order', direction: 'asc' },
        { field: 'name', direction: 'asc' },
      ],
    },
  ],
  preview: {
    select: {
      title: 'name',
      category: 'category',
      featured: 'featured',
      media: 'logo',
    },
    prepare({ title, category, featured, media }) {
      const subtitle = [category, featured ? 'Featured' : null].filter(Boolean).join(' · ')
      return {
        title: title || 'Untitled Skill',
        subtitle,
        media,
      }
    },
  },
}

export const experienceSchema: SchemaTypeDefinition = {
  name: 'experience',
  title: 'Work Experience',
  type: 'document',
  fields: [
    // ── Existing fields (preserved) ──
    {
      name: 'title',
      title: 'Role / Job Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'company',
      title: 'Organization / Company Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'startDate',
      title: 'Start Date',
      type: 'date',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'endDate',
      title: 'End Date',
      type: 'date',
      hidden: ({ document }) => Boolean(document?.current),
    },
    {
      name: 'current',
      title: 'Currently Working Here',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'location',
      title: 'Location',
      type: 'string',
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    },

    // ── New optional fields ──
    {
      name: 'logo',
      title: 'Organization Logo',
      type: 'image',
      options: { hotspot: true },
      fields: [
        {
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
        },
      ],
    },
    {
      name: 'type',
      title: 'Employment Type',
      type: 'string',
      options: {
        list: [
          { title: 'Full-Time', value: 'full-time' },
          { title: 'Part-Time', value: 'part-time' },
          { title: 'Internship', value: 'internship' },
          { title: 'Freelance', value: 'freelance' },
          { title: 'Contract', value: 'contract' },
          { title: 'Volunteer', value: 'volunteer' },
          { title: 'Open Source', value: 'open-source' },
        ],
      },
    },
    {
      name: 'responsibilities',
      title: 'Responsibilities',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'achievements',
      title: 'Key Achievements',
      type: 'array',
      of: [{ type: 'string' }],
    },
    {
      name: 'externalUrl',
      title: 'External Link',
      type: 'url',
      description: 'Organization website or relevant public link.',
    },
  ],
  orderings: [
    {
      title: 'Start Date (Newest First)',
      name: 'startDateDesc',
      by: [{ field: 'startDate', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      company: 'company',
      startDate: 'startDate',
      current: 'current',
      media: 'logo',
    },
    prepare({ title, company, startDate, current, media }) {
      const year = startDate ? String(startDate).slice(0, 4) : ''
      const suffix = current ? `${year}–Present` : year
      return {
        title: title || 'Untitled Role',
        subtitle: [company, suffix].filter(Boolean).join(' · '),
        media,
      }
    },
  },
}
