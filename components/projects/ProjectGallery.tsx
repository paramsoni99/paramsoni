'use client'

import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export interface GalleryImageItem {
  url: string
  alt: string
  caption?: string
}

export function ProjectGallery({ images }: { images: GalleryImageItem[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  useEffect(() => {
    if (activeIndex === null) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null)
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % images.length))
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + images.length) % images.length
        )
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIndex, images.length])

  if (images.length === 0) return null

  const active = activeIndex !== null ? images[activeIndex] : null

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {images.map((img, idx) => (
          <figure key={img.url} className="group">
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Open full view of ${img.caption || img.alt}`}
              className="block w-full text-left overflow-hidden rounded-[2px] border border-[var(--rule)] bg-[var(--surface)] aspect-[16/10] cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--focus-ring)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.url}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </button>
            <figcaption className="mt-2.5 flex items-baseline justify-between gap-4">
              <span className="text-xs text-[var(--fg-secondary)]">
                {img.caption || img.alt}
              </span>
              <span className="editorial-label tabular-nums text-[var(--fg-muted)] shrink-0">
                FIG. {String(idx + 1).padStart(2, '0')}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Accessible Lightbox Modal */}
      {active && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.caption || active.alt}
          className="fixed inset-0 z-50 bg-[var(--bg)]/95 flex flex-col justify-between p-4 sm:p-8"
        >
          <div className="flex items-center justify-between gap-4">
            <span className="editorial-label tabular-nums text-[var(--fg-muted)]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close image viewer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[2px] border border-[var(--rule-strong)] editorial-label text-[var(--fg)] hover:border-[var(--accent)] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              Close
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center py-6 min-h-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={active.url}
              alt={active.alt}
              className="max-h-full max-w-full object-contain border border-[var(--rule)] rounded-[2px]"
            />
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-[var(--rule)] pt-4">
            <p className="text-sm text-[var(--fg-secondary)] truncate">
              {active.caption || active.alt}
            </p>
            {images.length > 1 && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex - 1 + images.length) % images.length)
                  }
                  aria-label="Previous image"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-[2px] border border-[var(--rule-strong)] text-[var(--fg)] hover:border-[var(--accent)] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % images.length)}
                  aria-label="Next image"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-[2px] border border-[var(--rule-strong)] text-[var(--fg)] hover:border-[var(--accent)] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
