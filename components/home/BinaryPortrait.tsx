'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { useTheme } from 'next-themes'
import type { SanityImageSource } from '@sanity/image-url/lib/types/types'
import { urlFor } from '@/lib/sanity'
import { cn } from '@/lib/utils'

type PortraitMode = 'binary' | 'halftone' | 'photo'

interface BinaryPortraitProps {
  image?: SanityImageSource | null
  alt?: string
  name?: string
  className?: string
}

// Compact 9x7 binary monogram for empty-image fallback (never fabricates a face)
const PS_MONOGRAM = [
  '111100111',
  '100010100',
  '100010100',
  '111100111',
  '100000001',
  '100000001',
  '100000110',
]

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  mq.addEventListener('change', callback)
  return () => mq.removeEventListener('change', callback)
}

function getReducedMotionSnapshot() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function BinaryPortrait({
  image,
  alt = 'Portrait of Param Soni',
  name = 'Param Soni',
  className,
}: BinaryPortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const loadedImageRef = useRef<HTMLImageElement | null>(null)
  const { resolvedTheme } = useTheme()

  const [mode, setMode] = useState<PortraitMode>('binary')
  const [canvasFailed, setCanvasFailed] = useState(false)
  const [canvasReady, setCanvasReady] = useState(false)
  const [lens, setLens] = useState<{ x: number; y: number } | null>(null)

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => true
  )

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )

  const imageUrl = image
    ? urlFor(image).width(720).height(900).fit('crop').auto('format').url()
    : null

  // Draw function kept pure and one-shot per mode/theme/load (no rAF loop)
  useEffect(() => {
    if (!imageUrl || mode === 'photo') return

    let cancelled = false

    const renderToCanvas = (img: HTMLImageElement) => {
      const canvas = canvasRef.current
      if (!canvas || cancelled) return

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const width = 480
      const height = 600
      canvas.width = width * dpr
      canvas.height = height * dpr

      const ctx = canvas.getContext('2d')
      if (!ctx) {
        setCanvasFailed(true)
        return
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const isDark = resolvedTheme !== 'light'
      const bg = isDark ? '#121312' : '#eae7e0'
      const inkHigh = isDark ? '#f0eee9' : '#141514'
      const inkMid = isDark ? '#9c9f99' : '#555852'
      const inkAccent = isDark ? '#b8f24e' : '#466600'

      // Sample luminance from an offscreen canvas
      const cols = mode === 'binary' ? 56 : 44
      const rows = mode === 'binary' ? 70 : 55
      const sample = document.createElement('canvas')
      sample.width = cols
      sample.height = rows
      const sCtx = sample.getContext('2d', { willReadFrequently: true })
      if (!sCtx) {
        setCanvasFailed(true)
        return
      }

      let data: Uint8ClampedArray
      try {
        // Cover-fit crop onto sample grid
        const imgAspect = img.naturalWidth / img.naturalHeight
        const targetAspect = cols / rows
        let sx = 0
        let sy = 0
        let sw = img.naturalWidth
        let sh = img.naturalHeight

        if (imgAspect > targetAspect) {
          sw = img.naturalHeight * targetAspect
          sx = (img.naturalWidth - sw) / 2
        } else {
          sh = img.naturalWidth / targetAspect
          sy = (img.naturalHeight - sh) * 0.2
        }

        sCtx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows)
        data = sCtx.getImageData(0, 0, cols, rows).data
      } catch {
        setCanvasFailed(true)
        return
      }

      // Background plate
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, width, height)

      // Faint recognizable monochrome underlayer so facial features read effortlessly
      ctx.save()
      ctx.globalAlpha = isDark ? 0.16 : 0.14
      ctx.filter = 'grayscale(1) contrast(1.18)'
      const imgAspect = img.naturalWidth / img.naturalHeight
      const targetAspect = width / height
      let dx = 0
      let dy = 0
      let dw = width
      let dh = height
      if (imgAspect > targetAspect) {
        dw = height * imgAspect
        dx = (width - dw) / 2
      } else {
        dh = width / imgAspect
        dy = (height - dh) * 0.2
      }
      ctx.drawImage(img, dx, dy, dw, dh)
      ctx.restore()

      const cellW = width / cols
      const cellH = height / rows

      if (mode === 'binary') {
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.font = `500 ${Math.round(cellH * 0.94)}px "IBM Plex Mono", ui-monospace, monospace`

        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const idx = (y * cols + x) * 4
            const r = data[idx]
            const g = data[idx + 1]
            const b = data[idx + 2]
            // Perceived luminance with mild S-curve contrast boost
            const raw = (0.299 * r + 0.587 * g + 0.114 * b) / 255
            const contrast = Math.min(1, Math.max(0, (raw - 0.5) * 1.28 + 0.5))
            const strength = isDark ? contrast : 1 - contrast

            if (strength < 0.08) continue

            const cx = (x + 0.5) * cellW
            const cy = (y + 0.5) * cellH

            // Deterministic 0/1 pattern derived from position + luminance
            const glyph = (x + y * 3 + Math.round(contrast * 10)) % 2 === 0 ? '1' : '0'

            let nearLens = false
            if (lens && !prefersReducedMotion) {
              const dist = Math.hypot(cx / width - lens.x, cy / height - lens.y)
              nearLens = dist < 0.18
            }

            if (nearLens && strength > 0.35) {
              ctx.fillStyle = inkAccent
              ctx.globalAlpha = Math.min(1, strength + 0.25)
            } else if (strength > 0.58) {
              ctx.fillStyle = inkHigh
              ctx.globalAlpha = Math.min(1, 0.35 + strength * 0.65)
            } else {
              ctx.fillStyle = inkMid
              ctx.globalAlpha = Math.min(0.85, strength * 0.9)
            }

            ctx.fillText(glyph, cx, cy)
          }
        }
        ctx.globalAlpha = 1
      } else {
        // Halftone dot screen
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const idx = (y * cols + x) * 4
            const raw = (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) / 255
            const contrast = Math.min(1, Math.max(0, (raw - 0.5) * 1.25 + 0.5))
            const strength = isDark ? contrast : 1 - contrast
            if (strength < 0.06) continue

            const cx = (x + 0.5) * cellW
            const cy = (y + 0.5) * cellH
            let radius = strength * Math.min(cellW, cellH) * 0.52

            let nearLens = false
            if (lens && !prefersReducedMotion) {
              const dist = Math.hypot(cx / width - lens.x, cy / height - lens.y)
              if (dist < 0.18) {
                nearLens = true
                radius = Math.min(Math.min(cellW, cellH) * 0.56, radius * 1.15)
              }
            }

            ctx.beginPath()
            ctx.arc(cx, cy, radius, 0, Math.PI * 2)
            ctx.fillStyle = nearLens && strength > 0.4 ? inkAccent : inkHigh
            ctx.globalAlpha = Math.min(1, 0.25 + strength * 0.75)
            ctx.fill()
          }
        }
        ctx.globalAlpha = 1
      }

      setCanvasReady(true)
      setCanvasFailed(false)
    }

    if (loadedImageRef.current && loadedImageRef.current.dataset.src === imageUrl) {
      renderToCanvas(loadedImageRef.current)
      return
    }

    const img = new window.Image()
    img.crossOrigin = 'anonymous'
    img.dataset.src = imageUrl
    img.onload = () => {
      loadedImageRef.current = img
      renderToCanvas(img)
    }
    img.onerror = () => {
      if (!cancelled) setCanvasFailed(true)
    }
    img.src = imageUrl

    return () => {
      cancelled = true
    }
  }, [imageUrl, mode, resolvedTheme, lens, prefersReducedMotion])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || mode === 'photo' || !containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return
    setLens({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    })
  }

  const handlePointerLeave = () => {
    setLens(null)
  }

  // Empty fallback plate (never fabricates a face)
  if (!imageUrl) {
    return (
      <figure className={cn('w-full', className)}>
        <div className="relative aspect-[4/5] w-full border border-[var(--rule)] bg-[var(--surface)] rounded-[2px] flex flex-col items-center justify-center p-8">
          <div className="grid grid-cols-9 gap-1.5" aria-hidden="true">
            {PS_MONOGRAM.flatMap((row, ry) =>
              row.split('').map((cell, cx) => (
                <span
                  key={`${ry}-${cx}`}
                  className={cn(
                    'w-4 h-4 flex items-center justify-center font-mono text-[10px]',
                    cell === '1'
                      ? 'bg-[var(--fg)] text-[var(--bg)]'
                      : 'text-[var(--fg-muted)] border border-[var(--rule)]'
                  )}
                >
                  {cell}
                </span>
              ))
            )}
          </div>
          <span className="mt-6 editorial-label text-[var(--fg-muted)]">
            Portrait pending
          </span>
        </div>
        <figcaption className="mt-2.5 flex items-center justify-between editorial-label text-[var(--fg-muted)]">
          <span>FIG. 01 — {name}</span>
          <span>MONO</span>
        </figcaption>
      </figure>
    )
  }

  const activeCanvasVisible = mode !== 'photo' && !canvasFailed && canvasReady

  return (
    <figure className={cn('w-full', className)}>
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative aspect-[4/5] w-full border border-[var(--rule)] bg-[var(--surface)] rounded-[2px] overflow-hidden"
      >
        {/* Accessible underlying real portrait (also acts as automatic fallback) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={alt}
          className={cn(
            'absolute inset-0 w-full h-full object-cover object-top grayscale contrast-110 transition-opacity duration-300',
            activeCanvasVisible ? 'opacity-0' : 'opacity-100'
          )}
        />

        {/* Decorative Canvas overlay */}
        {mode !== 'photo' && !canvasFailed && (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={cn(
              'absolute inset-0 w-full h-full block transition-opacity duration-300',
              canvasReady ? 'opacity-100' : 'opacity-0'
            )}
          />
        )}

        {/* Hairline corner register ticks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-[var(--accent)] opacity-80"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-[var(--accent)] opacity-80"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-[var(--accent)] opacity-80"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-[var(--accent)] opacity-80"
        />
      </div>

      {/* Caption & mode switch */}
      <figcaption className="mt-2.5 flex items-center justify-between gap-2">
        <span className="editorial-label text-[var(--fg-muted)] truncate">
          FIG. 01 — {name}
        </span>

        {mounted && !canvasFailed && (
          <div
            role="group"
            aria-label="Portrait display mode"
            className="flex items-center gap-1"
          >
            {(['binary', 'halftone', 'photo'] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setMode(option)}
                aria-pressed={mode === option}
                className={cn(
                  'px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] rounded-[2px] border transition-colors cursor-pointer',
                  mode === option
                    ? 'border-[var(--accent)] text-[var(--accent)]'
                    : 'border-transparent text-[var(--fg-muted)] hover:text-[var(--fg)]'
                )}
              >
                {option}
              </button>
            ))}
          </div>
        )}
      </figcaption>
    </figure>
  )
}
