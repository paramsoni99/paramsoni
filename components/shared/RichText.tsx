import type { ReactNode } from 'react'
import type { PortableTextBlock } from '@/lib/types'

function isSafeHref(href: string): boolean {
  if (href.startsWith('/')) return true
  try {
    const parsed = new URL(href)
    return ['http:', 'https:', 'mailto:'].includes(parsed.protocol)
  } catch {
    return false
  }
}

function renderSpan(
  span: NonNullable<PortableTextBlock['children']>[number],
  markDefs: PortableTextBlock['markDefs'],
  key: string
): ReactNode {
  let content: ReactNode = span.text
  const marks = span.marks ?? []

  for (const mark of marks) {
    if (mark === 'strong') {
      content = <strong className="font-semibold text-[var(--fg)]">{content}</strong>
    } else if (mark === 'em') {
      content = <em className="italic">{content}</em>
    } else if (mark === 'code') {
      content = (
        <code className="font-mono text-[0.875em] px-1.5 py-0.5 rounded-[2px] bg-[var(--surface)] border border-[var(--rule)] text-[var(--fg)]">
          {content}
        </code>
      )
    } else {
      const def = markDefs?.find((d) => d._key === mark)
      if (def?.href && isSafeHref(def.href)) {
        const external = /^https?:/i.test(def.href)
        content = (
          <a
            href={def.href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            className="editorial-link text-[var(--fg)]"
          >
            {content}
          </a>
        )
      }
    }
  }

  return <span key={key}>{content}</span>
}

export function RichText({ blocks }: { blocks?: PortableTextBlock[] | null }) {
  if (!blocks || blocks.length === 0) return null

  return (
    <div className="space-y-5 text-base leading-[1.7] text-[var(--fg-secondary)] max-w-[66ch]">
      {blocks.map((block, index) => {
        if (block._type !== 'block') return null
        const key = block._key || `block-${index}`
        const children = (block.children ?? []).map((span, sIdx) =>
          renderSpan(span, block.markDefs, span._key || `${key}-s-${sIdx}`)
        )

        switch (block.style) {
          case 'h2':
            return (
              <h3
                key={key}
                className="font-display text-2xl font-semibold tracking-tight text-[var(--fg)] pt-4"
              >
                {children}
              </h3>
            )
          case 'h3':
            return (
              <h4
                key={key}
                className="font-display text-xl font-semibold tracking-tight text-[var(--fg)] pt-3"
              >
                {children}
              </h4>
            )
          case 'blockquote':
            return (
              <blockquote
                key={key}
                className="border-l-2 border-[var(--accent)] pl-5 py-1 text-[var(--fg)] italic"
              >
                {children}
              </blockquote>
            )
          default:
            return <p key={key}>{children}</p>
        }
      })}
    </div>
  )
}
