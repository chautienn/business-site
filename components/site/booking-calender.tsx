'use client'

import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function toIsoDate(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function BookingCalendar({
  value,
  onChange,
  daysAhead,
}: {
  value: string
  onChange: (iso: string) => void
  daysAhead: number
}) {
  const { today, lastDay } = useMemo(() => {
    const now = new Date()
    const t = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    return { today: t, lastDay: new Date(t.getFullYear(), t.getMonth(), t.getDate() + daysAhead) }
  }, [daysAhead])

  const initial = value ? new Date(`${value}T12:00:00`) : today
  const [view, setView] = useState({ year: initial.getFullYear(), month: initial.getMonth() })

  const firstOfMonth = new Date(view.year, view.month, 1)
  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate()
  const cells: (Date | null)[] = [
    ...Array.from({ length: firstOfMonth.getDay() }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(view.year, view.month, i + 1)),
  ]
  while (cells.length % 7 !== 0) cells.push(null)

  const canPrev = view.year > today.getFullYear() || (view.year === today.getFullYear() && view.month > today.getMonth())
  const canNext =
    view.year < lastDay.getFullYear() || (view.year === lastDay.getFullYear() && view.month < lastDay.getMonth())

  const shift = (delta: number) =>
    setView(({ year, month }) => {
      const d = new Date(year, month + delta, 1)
      return { year: d.getFullYear(), month: d.getMonth() }
    })

  const todayIso = toIsoDate(today)
  const monthLabel = firstOfMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  return (
    <div className="w-full rounded-2xl border border-champagne bg-card p-4 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => shift(-1)}
          disabled={!canPrev}
          className="flex size-10 items-center justify-center rounded-full border border-champagne text-primary transition-colors hover:bg-champagne hover:text-primary disabled:pointer-events-none disabled:opacity-30"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
          <span className="sr-only">Previous month</span>
        </button>
        <p className="font-serif text-2xl text-primary" aria-live="polite">
          {monthLabel}
        </p>
        <button
          type="button"
          onClick={() => shift(1)}
          disabled={!canNext}
          className="flex size-10 items-center justify-center rounded-full border border-champagne text-primary transition-colors hover:bg-champagne hover:text-primary disabled:pointer-events-none disabled:opacity-30"
        >
          <ChevronRight className="size-4" aria-hidden="true" />
          <span className="sr-only">Next month</span>
        </button>
      </div>

      <div role="grid" aria-label={monthLabel} className="grid grid-cols-7 gap-1 sm:gap-1.5">
        {WEEKDAYS.map((w) => (
          <div
            key={w}
            role="columnheader"
            className="pb-2 text-center text-[0.65rem] font-medium uppercase tracking-widest text-muted-foreground sm:text-xs"
          >
            {w}
          </div>
        ))}
        {cells.map((d, i) => {
          if (!d) return <div key={`empty-${i}`} aria-hidden="true" />
          const iso = toIsoDate(d)
          const disabled = d < today || d > lastDay
          const selected = iso === value
          const isToday = iso === todayIso
          return (
            <button
              key={iso}
              type="button"
              role="gridcell"
              disabled={disabled}
              aria-selected={selected}
              aria-label={d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
              onClick={() => onChange(iso)}
              className={cn(
                'relative flex aspect-square items-center justify-center rounded-xl font-serif text-lg tabular-nums transition-colors sm:text-xl',
                selected
                  ? 'bg-primary text-champagne'
                  : disabled
                    ? 'cursor-not-allowed text-muted-foreground/35'
                    : 'text-primary hover:bg-champagne-soft',
              )}
            >
              {d.getDate()}
              {isToday && !selected && (
                <span className="absolute bottom-1.5 size-1 rounded-full bg-champagne" aria-hidden="true" />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
