'use client'

import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'

const DURATION_MS = 4500

export function AwardToast({ id, onDismiss }: { id: number | null; onDismiss: () => void }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex justify-center sm:inset-x-auto sm:right-6 sm:bottom-6"
    >
      <AnimatePresence>
        {id !== null && <ToastCard key={id} onDismiss={onDismiss} />}
      </AnimatePresence>
    </div>
  )
}

function ToastCard({ onDismiss }: { onDismiss: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, DURATION_MS)
    return () => clearTimeout(timer)
  }, [onDismiss])

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.98 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-auto relative w-full max-w-sm overflow-hidden rounded-xl border border-champagne/40 bg-charcoal text-champagne-soft shadow-2xl shadow-primary/30"
    >
      <div className="flex items-center gap-4 p-4 pr-12">
        <div className="flex size-16 shrink-0 flex-col items-center justify-center rounded-md border border-champagne/70 text-center">
          <span className="font-serif text-xl leading-none text-champagne">Top 10</span>
          <span className="mt-1 text-[0.55rem] uppercase tracking-[0.2em] text-champagne/80">2025</span>
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-[0.6rem] font-medium uppercase tracking-[0.3em] text-champagne">BusinessRate Award</p>
          <p className="font-serif text-lg leading-snug text-champagne-soft">
            Top 10 Nail Salon 2025 — Lexington, SC
          </p>
          <p className="text-xs text-champagne-soft/70">Google Recent Reviews · March 2025</p>
        </div>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full text-champagne/80 transition-colors hover:bg-champagne/10 hover:text-champagne"
      >
        <X className="size-4" aria-hidden="true" />
        <span className="sr-only">Dismiss award notice</span>
      </button>
      <motion.div
        aria-hidden="true"
        className="h-0.5 origin-left bg-champagne"
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: DURATION_MS / 1000, ease: 'linear' }}
      />
    </motion.div>
  )
}
