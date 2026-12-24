import type { SchemaTypeDefinition } from 'sanity'
import { projectSchema } from './schemas/project'
import { skillSchema, experienceSchema } from './schemas/profile'
import { educationSchema, certificateSchema, achievementSchema } from './schemas/credentials'
import { siteSettingsSchema, socialLinkSchema } from './schemas/settings'

export const schemaTypes: SchemaTypeDefinition[] = [
  projectSchema,
  skillSchema,
  experienceSchema,
  educationSchema,
  certificateSchema,
  achievementSchema,
  socialLinkSchema,
  siteSettingsSchema,
]
