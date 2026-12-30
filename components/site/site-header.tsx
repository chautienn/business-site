'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Clock, MapPin, Menu, Phone, X } from 'lucide-react'
import { HOURS, NAV_ITEMS, SALON, type TabId } from '@/lib/salon'
import { cn } from '@/lib/utils'
import type { Navigate } from './site-shell'
import { Logo } from './logo'

export function SiteHeader({ active, onNavigate }: { active: TabId; onNavigate: Navigate }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (tab: TabId) => {
    setOpen(false)
    onNavigate(tab)
  }

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2 text-xs sm:px-8">
          <a
            href={SALON.phoneHref}
            className="flex items-center gap-2 font-medium tracking-wide transition-colors hover:text-champagne"
          >
            <Phone className="size-3.5" aria-hidden="true" />
            {SALON.phoneDisplay}
          </a>
          <p className="hidden items-center gap-2 text-primary-foreground/80 md:flex">
            <MapPin className="size-3.5 text-champagne" aria-hidden="true" />
            {SALON.address}
            <span className="rounded-full border border-champagne/40 px-2 py-0.5 text-champagne">
              Next to Tokyo Grill
            </span>
          </p>
          <p className="flex items-center gap-2 text-primary-foreground/80">
            <Clock className="size-3.5 text-champagne" aria-hidden="true" />
            <span className="hidden sm:inline">
              {HOURS[0].label} {HOURS[0].value} · {HOURS[1].label} {HOURS[1].value}
            </span>
            <span className="sm:hidden">Open 7 days</span>
          </p>
        </div>
      </div>

      <div className="border-b border-champagne/70 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault()
              go('about')
            }}
            aria-label="Relax Nails home"
          >
            <Logo />
          </a>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = item.id === active
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => {
                        e.preventDefault()
                        go(item.id)
                      }}
                      className={cn(
                        'relative block px-4 py-2 text-sm font-medium tracking-wide transition-colors',
                        isActive ? 'text-primary' : 'text-foreground/70 hover:text-primary',
                      )}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute inset-x-4 -bottom-0.5 h-px bg-primary"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#booking"
              onClick={(e) => {
                e.preventDefault()
                go('booking')
              }}
              className="hidden rounded-full border border-champagne bg-primary px-5 py-2.5 text-sm font-medium tracking-wide text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md sm:inline-flex"
            >
              Book Now
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex size-11 items-center justify-center rounded-full border border-champagne text-primary lg:hidden"
            >
              {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
              <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-champagne bg-background lg:hidden"
          >
            <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-6 sm:px-8">
              <ul className="flex flex-col">
                {NAV_ITEMS.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i }}
                  >
                    <a
                      href={`#${item.id}`}
                      aria-current={item.id === active ? 'page' : undefined}
                      onClick={(e) => {
                        e.preventDefault()
                        go(item.id)
                      }}
                      className={cn(
                        'flex min-h-14 items-center justify-between border-b border-champagne/60 font-serif text-2xl',
                        item.id === active ? 'text-primary' : 'text-foreground/80',
                      )}
                    >
                      {item.label}
                      {item.id === active && <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <a
                href="#booking"
                onClick={(e) => {
                  e.preventDefault()
                  go('booking')
                }}
                className="flex min-h-12 items-center justify-center rounded-full border border-champagne bg-primary text-sm font-medium tracking-wide text-primary-foreground"
              >
                Book Now
              </a>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {SALON.address}
                <br />
                <span className="text-primary">{SALON.parkingNote}</span>
              </p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
