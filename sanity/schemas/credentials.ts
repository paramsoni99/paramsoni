import type { SchemaTypeDefinition } from 'sanity'

export const educationSchema: SchemaTypeDefinition = {
  name: 'education',
  title: 'Education',
  type: 'document',
  fields: [
    {
      name: 'institution',
      title: 'Institution',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'degree',
      title: 'Degree / Qualification',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'field',
      title: 'Field of Study',
      type: 'string',
    },
    {
      name: 'startDate',
      title: 'Start Date',
      type: 'date',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'endDate',
      title: 'End Date (or Expected)',
      type: 'date',
      hidden: ({ document }) => Boolean(document?.current),
    },
    {
      name: 'current',
      title: 'Currently Enrolled',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    },
    {
      name: 'institutionUrl',
      title: 'Institution Website',
      type: 'url',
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
      title: 'Start Date (Newest First)',
      name: 'startDateDesc',
      by: [{ field: 'startDate', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      degree: 'degree',
      field: 'field',
      institution: 'institution',
      startDate: 'startDate',
    },
    prepare({ degree, field, institution, startDate }) {
      const year = startDate ? String(startDate).slice(0, 4) : ''
      return {
        title: [degree, field].filter(Boolean).join(' in ') || 'Education Entry',
        subtitle: [institution, year].filter(Boolean).join(' · '),
      }
    },
  },
}

export const certificateSchema: SchemaTypeDefinition = {
  name: 'certificate',
  title: 'Certifications',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Certification Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'issuer',
      title: 'Issuer / Organization',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'issueDate',
      title: 'Issue Date',
      type: 'date',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'expirationDate',
      title: 'Expiration Date',
      type: 'date',
    },
    {
      name: 'credentialUrl',
      title: 'Credential Verification URL',
      type: 'url',
    },
    {
      name: 'credentialId',
      title: 'Credential ID',
      type: 'string',
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 2,
      description: 'Optional concise context about the program or certification.',
    },
    {
      name: 'certificateFile',
      title: 'Certificate File (PDF)',
      type: 'file',
      options: {
        accept: '.pdf,image/*',
      },
    },
    {
      name: 'certificateImage',
      title: 'Certificate Image',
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
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 0,
    },
  ],
  orderings: [
    {
      title: 'Issue Date (Newest First)',
      name: 'issueDateDesc',
      by: [{ field: 'issueDate', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'name',
      issuer: 'issuer',
      issueDate: 'issueDate',
      media: 'certificateImage',
    },
    prepare({ title, issuer, issueDate, media }) {
      const year = issueDate ? String(issueDate).slice(0, 4) : ''
      return {
        title: title || 'Untitled Certificate',
        subtitle: [issuer, year].filter(Boolean).join(' · '),
        media,
      }
    },
  },
}

export const achievementSchema: SchemaTypeDefinition = {
  name: 'achievement',
  title: 'Achievements',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Achievement Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'organization',
      title: 'Organization / Event',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'date',
      title: 'Date',
      type: 'date',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Award Category',
      type: 'string',
      options: {
        list: [
          { title: 'Hackathon', value: 'hackathon' },
          { title: 'Award', value: 'award' },
          { title: 'Competition', value: 'competition' },
          { title: 'Recognition', value: 'recognition' },
          { title: 'Publication', value: 'publication' },
          { title: 'Speaking', value: 'speaking' },
          { title: 'Open Source', value: 'open-source' },
          { title: 'Other', value: 'other' },
        ],
      },
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    },
    {
      name: 'proofUrl',
      title: 'Proof / Reference URL',
      type: 'url',
    },
    {
      name: 'image',
      title: 'Image',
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
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 0,
    },
  ],
  orderings: [
    {
      title: 'Date (Newest First)',
      name: 'dateDesc',
      by: [{ field: 'date', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      organization: 'organization',
      category: 'category',
      media: 'image',
    },
    prepare({ title, organization, category, media }) {
      return {
        title: title || 'Untitled Achievement',
        subtitle: [organization, category].filter(Boolean).join(' · '),
        media,
      }
    },
  },
}
