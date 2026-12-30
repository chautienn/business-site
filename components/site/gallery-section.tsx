'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { AwardPlaque } from './award-plague'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

type Tile = { label: string; ratio: string; aspect: string; src: string; fullSrc?: string }

const TILES: Tile[] = [
  { label: 'Gallery 1', ratio: '4:5', aspect: 'aspect-[4/5]', src: '/images/gallery/gallery-01.png' },
  { label: 'Gallery 2', ratio: '3:2', aspect: 'aspect-[3/2]', src: '/images/gallery/gallery-02.png' },
  { label: 'Gallery 3', ratio: '1:1', aspect: 'aspect-square', src: '/images/gallery/gallery-03.png' },
  { label: 'Gallery 4', ratio: '3:4', aspect: 'aspect-[3/4]', src: '/images/gallery/gallery-04.png' },
  { label: 'Gallery 5', ratio: '4:5', aspect: 'aspect-[4/5]', src: '/images/gallery/gallery-05.png' },
  {
    label: 'Gallery 6',
    ratio: '1:1',
    aspect: 'aspect-square',
    src: '/images/gallery/gallery-06.png',
    fullSrc: '/images/gallery/gallery-06-full.png',
  },
  { label: 'Gallery 7', ratio: '3:2', aspect: 'aspect-[3/2]', src: '/images/gallery/gallery-07.png' },
  { label: 'Gallery 8', ratio: '3:4', aspect: 'aspect-[3/4]', src: '/images/gallery/gallery-08.png' },
  { label: 'Gallery 9', ratio: '4:5', aspect: 'aspect-[4/5]', src: '/images/gallery/gallery-09.png' },
]

export function GallerySection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <>
      <section aria-labelledby="award-title" className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-[auto_1fr] md:gap-16 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: -2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-52 sm:w-60"
          >
            <AwardPlaque />
          </motion.div>
          <div className="flex flex-col gap-5">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-champagne">Award · BusinessRate 2025</p>
            <h1
              id="award-title"
              className="font-serif text-4xl leading-[1.05] font-medium text-balance sm:text-5xl lg:text-6xl"
            >
              Named a Top 10 Nail Salon in Lexington, South Carolina.
            </h1>
            <p className="max-w-xl leading-relaxed text-pretty text-primary-foreground/75">
              Recognized by BusinessRate based on Google recent reviews (March 2025). Thank you to every guest who
              trusted us with their time and shared their experience.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="gallery-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div id="gallery-title">
          <SectionHeading
            eyebrow="Gallery"
            title="Recent work & quiet corners."
            description="A curated look at our nail artistry and the calm spaces where it happens. Tap any image to view it larger."
          />
        </div>

        <ul className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {TILES.map((tile, i) => (
            <li key={tile.label} className="mb-6 break-inside-avoid">
              <Reveal delay={(i % 3) * 0.08}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(i)}
                  className={cn(
                    'group block w-full overflow-hidden rounded-2xl border border-champagne transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10',
                    tile.aspect,
                  )}
                >
                  <span className="sr-only">Open {tile.label} in viewer</span>
                  <img
                    src={tile.src}
                    alt={tile.label}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <Lightbox index={openIndex} onChange={setOpenIndex} />
    </>
  )
}

function Lightbox({ index, onChange }: { index: number | null; onChange: (i: number | null) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const [direction, setDirection] = useState(1)

  const step = useCallback(
    (delta: number) => {
      if (index === null) return
      setDirection(delta)
      onChange((index + delta + TILES.length) % TILES.length)
    },
    [index, onChange],
  )

  useEffect(() => {
    if (index === null) return
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChange(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [index, onChange, step])

  const tile = index !== null ? TILES[index] : null

  return (
    <AnimatePresence>
      {tile && index !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${tile.label} — image ${index + 1} of ${TILES.length}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[60] flex flex-col bg-primary/95 backdrop-blur-sm"
          onClick={() => onChange(null)}
        >
          <div className="flex items-center justify-between px-5 py-4 text-primary-foreground sm:px-8">
            <p className="text-sm tracking-wide text-primary-foreground/70 tabular-nums">
              {index + 1} / {TILES.length}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={() => onChange(null)}
              className="flex size-11 items-center justify-center rounded-full border border-champagne/40 text-champagne transition-colors hover:bg-champagne/10"
            >
              <X className="size-5" aria-hidden="true" />
              <span className="sr-only">Close viewer</span>
            </button>
          </div>

          <div className="flex flex-1 items-center justify-center gap-3 px-3 pb-10 sm:gap-6 sm:px-8" onClick={(e) => e.stopPropagation()}>
            <LightboxArrow direction="prev" onClick={() => step(-1)} />
            <div className="flex h-full max-h-[75vh] w-full max-w-3xl items-center justify-center">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={index}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -40 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className={cn('max-h-full w-full overflow-hidden rounded-2xl border border-champagne/50', tile.aspect)}
                  style={{ maxWidth: 'min(100%, 75vh)' }}
                >
                  <img src={tile.fullSrc ?? tile.src} alt={tile.label} className="h-full w-full object-contain" />
                </motion.div>
              </AnimatePresence>
            </div>
            <LightboxArrow direction="next" onClick={() => step(1)} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function LightboxArrow({ direction, onClick }: { direction: 'prev' | 'next'; onClick: () => void }) {
  const Icon = direction === 'prev' ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex size-11 shrink-0 items-center justify-center rounded-full border border-champagne/40 text-champagne transition-colors hover:bg-champagne/10 sm:size-14"
    >
      <Icon className="size-5" aria-hidden="true" />
      <span className="sr-only">{direction === 'prev' ? 'Previous image' : 'Next image'}</span>
    </button>
  )
}
