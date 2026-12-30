'use client'

import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { isTabId, type TabId } from '@/lib/salon'
import { SiteHeader } from './site-header'
import { SiteFooter } from './site-footer'
import { AwardToast } from './award-toast'
import { AboutSection } from './about-section'
import { ServicesSection } from './services-section'
import { GallerySection } from './gallery-section'
import { BookingSection } from './booking-section'
import { PolicySection } from './policy-section'
import { ContactSection } from './contact-section'

export type Navigate = (tab: TabId, options?: { category?: string }) => void

export function SiteShell() {
  const [active, setActive] = useState<TabId>('about')
  const [awardId, setAwardId] = useState<number | null>(null)
  const [bookingCategory, setBookingCategory] = useState<string | undefined>()
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.slice(1)
      if (isTabId(hash)) setActive(hash)
    }
    syncFromHash()
    window.addEventListener('popstate', syncFromHash)
    window.addEventListener('hashchange', syncFromHash)
    return () => {
      window.removeEventListener('popstate', syncFromHash)
      window.removeEventListener('hashchange', syncFromHash)
    }
  }, [])

  const navigate: Navigate = useCallback(
    (tab, options) => {
      if (tab === 'about' || tab === 'gallery') setAwardId(Date.now())
      if (tab === 'booking') setBookingCategory(options?.category)
      setActive(tab)
      if (window.location.hash !== `#${tab}`) window.history.pushState(null, '', `#${tab}`)
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
    },
    [reduceMotion],
  )

  const dismissAward = useCallback(() => setAwardId(null), [])

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip">
      <SiteHeader active={active} onNavigate={navigate} />

      <main className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {active === 'about' && <AboutSection onNavigate={navigate} />}
            {active === 'services' && <ServicesSection onNavigate={navigate} />}
            {active === 'gallery' && <GallerySection />}
            {active === 'booking' && (
              <BookingSection key={bookingCategory ?? 'none'} initialCategory={bookingCategory} />
            )}
            {active === 'policy' && <PolicySection />}
            {active === 'contact' && <ContactSection />}
          </motion.div>
        </AnimatePresence>
      </main>

      <SiteFooter />
      <AwardToast id={awardId} onDismiss={dismissAward} />
    </div>
  )
}
