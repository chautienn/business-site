'use client'

import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Car } from 'lucide-react'
import { HOURS, SALON } from '@/lib/salon'
import type { Navigate } from './site-shell'
import { Reveal } from './reveal'

const PILLARS = [
  {
    title: 'Tranquil by design',
    body: 'Soft lighting, unhurried appointments, and noiseless, pipeless spa chairs set the tone for a truly quiet hour.',
  },
  {
    title: 'Meticulously clean',
    body: 'Single-use liners, hospital-grade sterilization, and fresh tools for every guest — every single time.',
  },
  {
    title: 'Care that feels personal',
    body: 'Kim takes time to listen, recommend, and refine, so your shape, shade, and finish feel entirely your own.',
  },
]

export function AboutSection({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <>
      <section aria-labelledby="hero-title" className="mx-auto max-w-7xl px-5 pt-14 pb-20 sm:px-8 lg:pt-20 lg:pb-28">
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="flex flex-col gap-8">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground"
            >
              <span className="h-px w-8 bg-champagne" aria-hidden="true" />
              Nail Salon & Spa · Lexington, SC
            </motion.p>
            <motion.h1
              id="hero-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-5xl leading-[1.02] font-medium text-balance text-primary sm:text-6xl lg:text-7xl"
            >
              Unwind in Quiet Luxury. <span className="italic text-primary/80">Leave Feeling Radiant.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18 }}
              className="max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg"
            >
              At Relax Nails of Lexington, we believe nail care should be an unhurried escape from the everyday. Step
              into a serene, welcoming atmosphere where attentive artistry meets stellar, unequaled service. From
              soothing spa pedicures in our noiseless, pipeless chairs to custom nail enhancements, every detail is
              tailored to help you recharge and love your look.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28 }}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <button
                type="button"
                onClick={() => onNavigate('booking')}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-champagne bg-primary px-7 text-sm font-medium tracking-wide text-primary-foreground shadow-lg shadow-primary/15 transition-all hover:-translate-y-0.5 hover:shadow-xl"
              >
                Book Your Visit
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-primary/20 px-7 text-sm font-medium tracking-wide text-primary transition-colors hover:border-champagne hover:bg-champagne-soft"
              >
                Explore the Menu
              </button>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex w-fit items-start gap-3 rounded-xl border border-champagne bg-champagne-soft px-4 py-3 text-sm leading-relaxed text-primary"
            >
              <Car className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>
                <span className="font-medium">{SALON.addressLine1}</span> — {SALON.parkingNote}
              </span>
            </motion.p>
          </div>

          <HeroFrame />
        </div>
      </section>

      <section aria-labelledby="story-title" className="border-y border-champagne bg-champagne-soft">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:py-28">
          <Reveal className="flex flex-col gap-5">
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
              <span className="h-px w-8 bg-primary/40" aria-hidden="true" />
              Our Story
            </p>
            <h2
              id="story-title"
              className="font-serif text-4xl leading-[1.05] font-medium text-balance text-primary sm:text-5xl"
            >
              A sanctuary, not a storefront.
            </h2>
            <p className="max-w-md leading-relaxed text-pretty text-muted-foreground">
              We built Relax Nails for the guest who wants more than a quick polish — a calm hour, a clean station, and
              an artist who genuinely cares how you feel when you leave.
            </p>
          </Reveal>
          <ul className="grid gap-10 sm:grid-cols-3 sm:gap-8">
            {PILLARS.map((pillar, i) => (
              <li key={pillar.title}>
                <Reveal delay={i * 0.1} className="flex flex-col gap-3 border-t border-champagne pt-6">
                  <h3 className="font-serif text-2xl leading-tight text-primary">{pillar.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{pillar.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Visit Relax Nails" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <Reveal className="flex flex-col gap-10 rounded-2xl bg-primary px-6 py-12 text-primary-foreground sm:px-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-3">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-champagne">Visit Us</p>
            <p className="font-serif text-3xl leading-tight text-balance sm:text-4xl">{SALON.address}</p>
            <p className="text-sm text-champagne">{SALON.parkingNote}</p>
          </div>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end lg:flex-col lg:items-end">
            <dl className="flex flex-col gap-1 text-sm lg:text-right">
              {HOURS.map((h) => (
                <div key={h.label} className="flex gap-3 lg:justify-end">
                  <dt className="text-primary-foreground/70">{h.label}</dt>
                  <dd>{h.value}</dd>
                </div>
              ))}
            </dl>
            <button
              type="button"
              onClick={() => onNavigate('booking')}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-champagne px-7 text-sm font-medium tracking-wide text-primary transition-all hover:-translate-y-0.5 hover:bg-champagne-soft"
            >
              Book Now
            </button>
          </div>
        </Reveal>
      </section>
    </>
  )
}

function HeroFrame() {
  const reduceMotion = useReducedMotion()
  const float = (distance: number, duration: number) =>
    reduceMotion
      ? {}
      : {
          animate: { y: [0, -distance, 0], rotate: [0, 1.5, 0] },
          transition: { duration, repeat: Infinity, ease: 'easeInOut' as const },
        }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-sm sm:max-w-md"
    >
      <div className="relative aspect-[4/5] px-6 py-6">
        <div className="absolute top-0 right-0 bottom-10 left-10 rounded-t-full border border-primary/70" aria-hidden="true" />
        <div className="absolute top-10 right-10 bottom-0 left-0 rounded-t-full border-2 border-champagne" aria-hidden="true" />
        <div className="relative h-full overflow-hidden rounded-t-full shadow-2xl shadow-primary/15">
          <img
            src="/images/about-nails.jpg"
            alt="Relax Nails manicure with detailed nail art"
            className="h-full w-full object-cover object-center"
          />
        </div>
      </div>

      <motion.img
        src="/images/botanical-gold.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 w-36 mix-blend-multiply sm:-right-16 sm:w-44"
        {...float(10, 7)}
      />
      <motion.img
        src="/images/botanical-gold.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -left-10 w-32 rotate-180 mix-blend-multiply sm:-left-16 sm:w-40"
        {...float(8, 9)}
      />
    </motion.div>
  )
}
