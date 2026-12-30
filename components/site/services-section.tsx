'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { SERVICE_CATEGORIES } from '@/lib/salon'
import { cn } from '@/lib/utils'
import type { Navigate } from './site-shell'
import { PhotoPlaceholder } from './photo-placeholder'
import { SectionHeading } from './section-heading'

export function ServicesSection({ onNavigate }: { onNavigate: Navigate }) {
  const [activeId, setActiveId] = useState(SERVICE_CATEGORIES[0].id)
  const category = SERVICE_CATEGORIES.find((c) => c.id === activeId) ?? SERVICE_CATEGORIES[0]

  return (
    <section aria-labelledby="services-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
      <div id="services-title">
        <SectionHeading
          as="h1"
          eyebrow="The Menu"
          title="Services, thoughtfully unhurried."
          description="Every treatment is performed by Kim with care and attention to detail. Choose a category to explore what to expect and our current pricing."
        />
      </div>

      <div
        role="tablist"
        aria-label="Service categories"
        className="no-scrollbar -mx-5 mt-12 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {SERVICE_CATEGORIES.map((c) => {
          const selected = c.id === activeId
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              id={`tab-${c.id}`}
              aria-selected={selected}
              aria-controls={`panel-${c.id}`}
              onClick={() => setActiveId(c.id)}
              className={cn(
                'relative min-h-11 shrink-0 rounded-full border px-5 text-sm font-medium tracking-wide whitespace-nowrap transition-colors',
                selected
                  ? 'border-champagne text-primary-foreground'
                  : 'border-champagne text-primary hover:bg-champagne-soft',
              )}
            >
              {selected && (
                <motion.span
                  layoutId="service-pill"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                  aria-hidden="true"
                />
              )}
              <span className="relative">{c.title}</span>
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={category.id}
          id={`panel-${category.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${category.id}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 flex flex-col gap-14"
        >
          <div className="grid items-center gap-10 md:grid-cols-[1fr_1.15fr] md:gap-14">
            <div className="relative pr-4 pb-4">
              <div className="absolute top-4 right-0 bottom-0 left-4 rounded-2xl border border-champagne" aria-hidden="true" />
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                {category.id === 'enhancements' ? (
                  <img
                    src="/images/nail-enhancements.jpg"
                    alt="Blue and pink nail enhancements with detailed nail art"
                    className="h-full w-full object-cover object-center"
                  />
                ) : category.id === 'manicures' ? (
                  <img
                    src="/images/manicures.jpg"
                    alt="Blue and pink manicure with detailed nail art"
                    className="h-full w-full object-cover object-center"
                  />
                ) : category.id === 'pedicures' ? (
                  <img
                    src="/images/pedicures.jpg"
                    alt="Colorful pedicure and manicure nail art"
                    className="h-full w-full object-cover object-center"
                  />
                ) : category.id === 'waxing' ? (
                  <img
                    src="/images/waxing.jpg"
                    alt="Eyebrow waxing and grooming"
                    className="h-full w-full object-cover object-center"
                  />
                ) : category.id === 'lashes' ? (
                  <img
                    src="/images/lashes.jpg"
                    alt="Lash extensions"
                    className="h-full w-full object-cover object-center"
                  />
                ) : category.id === 'kids' ? (
                  <img
                    src="/images/kids-services.jpg"
                    alt="Children's manicure with decorated nails"
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <PhotoPlaceholder label={category.imageLabel} ratio="4:3" className="rounded-2xl" />
                )}
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">What to Expect</p>
              <h2 className="font-serif text-4xl leading-tight font-medium text-primary sm:text-5xl">
                {category.title}
              </h2>
              <p className="max-w-lg text-lg leading-relaxed text-pretty text-muted-foreground">{category.summary}</p>
            </div>
          </div>

          <ul className="grid gap-x-16 gap-y-8 md:grid-cols-2">
            {category.items.map((item, i) => (
              <motion.li
                key={item.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05 * i }}
                className="flex flex-col gap-1"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-xl text-primary sm:text-2xl">{item.name}</span>
                  <span
                    className="min-w-6 flex-1 -translate-y-1 border-b-2 border-dotted border-champagne"
                    aria-hidden="true"
                  />
                  <span className="text-base font-medium tabular-nums text-primary">{item.price}</span>
                </div>
                {item.note && <p className="text-sm italic text-muted-foreground">{item.note}</p>}
              </motion.li>
            ))}
          </ul>

          <div className="flex flex-col gap-6 border-t border-champagne pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              Prices marked with + may vary based on length, design, and condition. Kim will confirm your total before
              beginning.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('booking', { category: category.id })}
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-champagne bg-primary px-6 text-sm font-medium tracking-wide text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              Book {category.title}
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
