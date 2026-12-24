import { ArrowUpRight } from 'lucide-react'
import type { Skill } from '@/lib/types'
import { urlFor } from '@/lib/sanity'
import {
  EditorialContainer,
  SectionIndexHeader,
} from '@/components/shared/EditorialPrimitives'
import { Reveal } from '@/components/shared/Reveal'

const CATEGORY_LABELS: Record<string, string> = {
  frontend: 'Frontend',
  'web-development': 'Web Development',
  backend: 'Backend & Databases',
  languages: 'Programming Languages',
  'cloud-ai': 'Cloud & AI',
  tools: 'Tools & Platforms',
  design: 'Design & Creative Tools',
}

export function CapabilitiesLedger({ skills }: { skills: Skill[] }) {
  if (!skills || skills.length === 0) return null

  const grouped = skills.reduce<Record<string, Skill[]>>((acc, skill) => {
    const key = skill.category || 'tools'
    if (!acc[key]) acc[key] = []
    acc[key].push(skill)
    return acc
  }, {})

  const orderedCategories = Object.keys(grouped).sort((a, b) => {
    const order = [
      'languages',
      'web-development',
      'frontend',
      'backend',
      'cloud-ai',
      'tools',
      'design',
    ]
    const ia = order.indexOf(a)
    const ib = order.indexOf(b)
    if (ia === -1 && ib === -1) return a.localeCompare(b)
    if (ia === -1) return 1
    if (ib === -1) return -1
    return ia - ib
  })

  return (
    <section
      id="skills"
      aria-labelledby="capabilities-heading"
      className="border-t border-[var(--rule)] py-20 md:py-28 lg:py-32"
    >
      <EditorialContainer>
        <SectionIndexHeader
          index="02"
          label="Capabilities"
          title="Technical Stack"
        />
        <span id="capabilities-heading" className="sr-only">
          Technical Capabilities
        </span>

        <Reveal>
          <div className="editorial-grid">
            <div className="col-span-4 md:col-span-8 lg:col-start-4 lg:col-span-9 border-t border-[var(--rule)] divide-y divide-[var(--rule)]">
              {orderedCategories.map((category) => (
                <div
                  key={category}
                  className="py-6 md:py-7 grid grid-cols-1 md:grid-cols-12 gap-y-3 md:gap-x-6 items-baseline"
                >
                  <h3 className="md:col-span-4 editorial-label text-[var(--fg-muted)]">
                    {CATEGORY_LABELS[category] || category}
                  </h3>
                  <ul className="md:col-span-8 flex flex-wrap gap-x-5 gap-y-3">
                    {grouped[category].map((skill) => {
                      const logoUrl = skill.logo
                        ? urlFor(skill.logo).width(40).height(40).fit('max').url()
                        : null

                      const content = (
                        <span className="inline-flex items-center gap-2 text-base text-[var(--fg)]">
                          {logoUrl && (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={logoUrl}
                              alt=""
                              aria-hidden="true"
                              className="w-4 h-4 object-contain opacity-85"
                            />
                          )}
                          <span>{skill.name}</span>
                        </span>
                      )

                      return (
                        <li key={skill._id}>
                          {skill.officialUrl ? (
                            <a
                              href={skill.officialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 hover:text-[var(--accent)] transition-colors"
                            >
                              {content}
                              <ArrowUpRight className="w-3 h-3 text-[var(--fg-muted)]" aria-hidden="true" />
                            </a>
                          ) : (
                            content
                          )}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </EditorialContainer>
    </section>
  )
}
