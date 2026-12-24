const CATEGORY_LABELS: Record<string, string> = {
  'full-stack': 'Cloud / Full-Stack',
  'web-app': 'Web Applications',
  frontend: 'Frontend',
  backend: 'Backend',
  'ai-ml': 'AI / ML',
  'quantum-ml': 'Research / Quantum',
  systems: 'Systems / Engineering',
  mobile: 'Mobile',
  tooling: 'Tooling',
  'open-source': 'Open Source',
  academic: 'Academic / Hackathon',
  other: 'Other',
}

const STATUS_LABELS: Record<string, string> = {
  completed: 'Completed',
  prototype: 'Prototype',
  research: 'Research',
  academic: 'Academic',
  'in-progress': 'In Progress',
  archived: 'Archived',
  concept: 'Concept',
}

export function formatProjectCategory(category?: string | null): string {
  if (!category) return ''
  return CATEGORY_LABELS[category] || category
}

export function formatProjectStatus(status?: string | null): string {
  if (!status) return ''
  return STATUS_LABELS[status] || status
}
