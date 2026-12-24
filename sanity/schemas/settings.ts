import type { SchemaTypeDefinition } from 'sanity'

export const siteSettingsSchema: SchemaTypeDefinition = {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  groups: [
    { name: 'identity', title: 'Identity', default: true },
    { name: 'contact', title: 'Contact & Socials' },
    { name: 'media', title: 'Media & Resume' },
    { name: 'exploring', title: 'Currently Exploring' },
    { name: 'seo', title: 'SEO Defaults' },
  ],
  fields: [
    // ── Existing fields (preserved) ──
    {
      name: 'name',
      title: 'Full Name',
      type: 'string',
      group: 'identity',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'title',
      title: 'Professional Headline',
      type: 'string',
      group: 'identity',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
      group: 'identity',
      description: 'Short uppercase eyebrow label, e.g., Full-Stack Engineering',
    },
    {
      name: 'introduction',
      title: 'Hero Introduction',
      type: 'text',
      rows: 3,
      group: 'identity',
      description: 'Concise 1-2 sentence introduction shown in the hero.',
    },
    {
      name: 'bio',
      title: 'Biography',
      type: 'text',
      rows: 5,
      group: 'identity',
      description: 'Plain-text bio (preserved for backwards compatibility).',
    },
    {
      name: 'about',
      title: 'About Text (Rich Text)',
      type: 'array',
      group: 'identity',
      description: 'Full editorial biography rendered on the /about page.',
      of: [{ type: 'block' }],
    },

    // ── Media & Resume ──
    {
      name: 'profileImage',
      title: 'Profile Image (Portrait)',
      type: 'image',
      group: 'media',
      description: 'Used for the monochrome binary/halftone portrait plate.',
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
      name: 'resumePdf',
      title: 'Resume PDF',
      type: 'file',
      group: 'media',
      options: {
        accept: '.pdf',
      },
    },

    // ── Contact & Socials ──
    {
      name: 'email',
      title: 'Email Address',
      type: 'email',
      group: 'contact',
    },
    {
      name: 'location',
      title: 'Location',
      type: 'string',
      group: 'contact',
      description: 'e.g., Gujarat, India',
    },
    {
      name: 'availability',
      title: 'Availability Status',
      type: 'string',
      group: 'contact',
      options: {
        list: [
          { title: 'Open to opportunities', value: 'open' },
          { title: 'Available for freelance', value: 'freelance' },
          { title: 'Currently unavailable', value: 'unavailable' },
          { title: 'Hidden', value: 'hidden' },
        ],
      },
      initialValue: 'hidden',
    },
    {
      name: 'availabilityNote',
      title: 'Availability Note',
      type: 'string',
      group: 'contact',
      description: 'Optional short note accompanying availability status.',
    },
    {
      name: 'githubUrl',
      title: 'GitHub URL',
      type: 'url',
      group: 'contact',
    },
    {
      name: 'linkedinUrl',
      title: 'LinkedIn URL',
      type: 'url',
      group: 'contact',
    },
    {
      name: 'otherSocialUrls',
      title: 'Other Social URLs',
      type: 'array',
      group: 'contact',
      of: [
        {
          type: 'object',
          name: 'otherSocialUrl',
          fields: [
            {
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'url',
              title: 'URL',
              type: 'url',
              validation: (Rule) => Rule.required(),
            },
          ],
          preview: {
            select: { title: 'label', subtitle: 'url' },
          },
        },
      ],
    },

    // ── Currently Exploring ──
    {
      name: 'currentlyExploring',
      title: 'Currently Exploring',
      type: 'array',
      group: 'exploring',
      description: 'Topics, technologies, or ideas you are actively learning.',
      of: [
        {
          type: 'object',
          name: 'exploringItem',
          fields: [
            {
              name: 'topic',
              title: 'Topic',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'note',
              title: 'Short Note',
              type: 'string',
            },
            {
              name: 'url',
              title: 'Reference URL',
              type: 'url',
            },
          ],
          preview: {
            select: { title: 'topic', subtitle: 'note' },
          },
        },
      ],
    },

    // ── SEO Defaults ──
    {
      name: 'seoTitle',
      title: 'Default SEO Title',
      type: 'string',
      group: 'seo',
      validation: (Rule) => Rule.max(70),
    },
    {
      name: 'seoDescription',
      title: 'Default SEO Description',
      type: 'text',
      rows: 2,
      group: 'seo',
      validation: (Rule) => Rule.max(160),
    },
    {
      name: 'ogImage',
      title: 'Default Social Sharing Image (OG)',
      type: 'image',
      group: 'seo',
      options: { hotspot: true },
    },
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'title',
      media: 'profileImage',
    },
    prepare({ title, subtitle, media }) {
      return {
        title: title || 'Site Settings',
        subtitle: subtitle || 'Global portfolio configuration',
        media,
      }
    },
  },
}

export const socialLinkSchema: SchemaTypeDefinition = {
  name: 'socialLink',
  title: 'Social Links',
  type: 'document',
  fields: [
    // ── Existing fields (preserved) ──
    {
      name: 'platform',
      title: 'Platform',
      type: 'string',
      options: {
        list: [
          { title: 'GitHub', value: 'github' },
          { title: 'LinkedIn', value: 'linkedin' },
          { title: 'Twitter / X', value: 'twitter' },
          { title: 'Email', value: 'email' },
          { title: 'Portfolio', value: 'portfolio' },
          { title: 'Other', value: 'other' },
        ],
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'url',
      title: 'URL',
      type: 'url',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'icon',
      title: 'Icon Name (lucide-react)',
      type: 'string',
      description: 'e.g., Github, Linkedin, Mail, etc.',
    },

    // ── New optional fields ──
    {
      name: 'label',
      title: 'Display Label',
      type: 'string',
      description: 'Optional custom label shown on the site (e.g., @paramsoni99).',
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 0,
    },
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      label: 'label',
      platform: 'platform',
      url: 'url',
    },
    prepare({ label, platform, url }) {
      return {
        title: label || platform || 'Social Link',
        subtitle: url || '',
      }
    },
  },
}
