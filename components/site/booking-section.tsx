'use client'

import { useMemo, useState, useTransition } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Check, Loader2, Mail, Send, Star } from 'lucide-react'
import { submitBooking, type BookingResult } from '@/app/actions/booking'
import { SALON, SERVICE_CATEGORIES, formatDateLong, formatTime, getTimeSlots } from '@/lib/salon'
import { cn } from '@/lib/utils'
import { SectionHeading } from './section-heading'
import { BookingCalendar, toIsoDate } from './booking-calender'

const STEPS = ['Service', 'Specialist', 'Date & Time', 'Your Details'] as const
const DAYS_AHEAD = 365

export function BookingSection({ initialCategory }: { initialCategory?: string }) {
  const [step, setStep] = useState(0)
  const [categoryId, setCategoryId] = useState(initialCategory ?? '')
  const [services, setServices] = useState<string[]>([])
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [details, setDetails] = useState({ name: '', email: '', phone: '', notes: '' })
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<Extract<BookingResult, { ok: true }> | null>(null)
  const [pending, startTransition] = useTransition()

  const category = SERVICE_CATEGORIES.find((c) => c.id === categoryId)

  const slots = useMemo(() => {
    if (!date) return []
    const [y, m, d] = date.split('-').map(Number)
    const day = new Date(y, m - 1, d)
    const now = new Date()
    const isToday = toIsoDate(now) === date
    return getTimeSlots(day.getDay()).filter((slot) => {
      if (!isToday) return true
      const [h, min] = slot.split(':').map(Number)
      return h * 60 + min > now.getHours() * 60 + now.getMinutes() + 30
    })
  }, [date])

  const canContinue =
    (step === 0 && !!category && services.length > 0) ||
    step === 1 ||
    (step === 2 && !!date && !!time) ||
    step === 3

  const detailsComplete =
    details.name.trim().length >= 2 &&
    details.phone.replace(/\D/g, '').length >= 10 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())

  const toggleService = (name: string) =>
    setServices((prev) => (prev.includes(name) ? prev.filter((s) => s !== name) : [...prev, name]))

  const updateDetails = (field: keyof typeof details, value: string) => {
    setDetails((prev) => ({ ...prev, [field]: value }))
    setError(null)
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    startTransition(async () => {
      const res = await submitBooking({ categoryId, services, date, time, ...details })
      if (res.ok) setResult(res)
      else setError(res.error)
    })
  }

  const reset = () => {
    setStep(0)
    setCategoryId('')
    setServices([])
    setDate('')
    setTime('')
    setDetails({ name: '', email: '', phone: '', notes: '' })
    setResult(null)
  }

  return (
    <section aria-labelledby="booking-title" className="mx-auto max-w-5xl px-5 py-16 sm:px-8 lg:py-24">
      <div id="booking-title">
        <SectionHeading
          as="h1"
          eyebrow="Booking"
          title="Reserve your quiet hour."
          description="Four gentle steps. You will receive an email confirmation, and the salon will be notified."
        />
      </div>

      {result ? (
        <Confirmation
          result={result}
          email={details.email}
          name={details.name}
          when={`${formatDateLong(date)} at ${formatTime(time)}`}
          services={services}
          onReset={reset}
        />
      ) : (
        <div className="mt-12 flex flex-col gap-10">
          <ol className="grid grid-cols-4 gap-2" aria-label="Booking progress">
            {STEPS.map((label, i) => (
              <li key={label} className="flex flex-col gap-2" aria-current={i === step ? 'step' : undefined}>
                <div className="h-0.5 overflow-hidden rounded-full bg-champagne">
                  <motion.div
                    className="h-full bg-primary"
                    initial={false}
                    animate={{ width: i <= step ? '100%' : '0%' }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
                <span
                  className={cn(
                    'text-[0.65rem] font-medium uppercase tracking-[0.2em] sm:text-xs',
                    i <= step ? 'text-primary' : 'text-muted-foreground',
                  )}
                >
                  <span className="hidden sm:inline">Step {i + 1} · </span>
                  {label}
                </span>
              </li>
            ))}
          </ol>

          <form onSubmit={submit} className="flex flex-col gap-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                {step === 0 && (
                  <fieldset className="flex flex-col gap-8">
                    <legend className="mb-6 font-serif text-3xl text-primary">Choose a category</legend>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {SERVICE_CATEGORIES.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          aria-pressed={c.id === categoryId}
                          onClick={() => {
                            if (c.id !== categoryId) setServices([])
                            setCategoryId(c.id)
                          }}
                          className={cn(
                            'min-h-14 rounded-xl border px-4 py-3 text-left font-serif text-lg leading-tight transition-all',
                            c.id === categoryId
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-champagne bg-card text-primary hover:-translate-y-0.5 hover:border-primary/40',
                          )}
                        >
                          {c.title}
                        </button>
                      ))}
                    </div>
                    {category && (
                      <div className="flex flex-col gap-3">
                        <p className="text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
                          Select treatment(s)
                        </p>
                        <ul className="grid gap-2 sm:grid-cols-2">
                          {category.items.map((item) => {
                            const checked = services.includes(item.name)
                            return (
                              <li key={item.name}>
                                <label
                                  className={cn(
                                    'flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-colors',
                                    checked ? 'border-primary bg-secondary' : 'border-champagne hover:bg-secondary/60',
                                  )}
                                >
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => toggleService(item.name)}
                                    className="sr-only"
                                  />
                                  <span
                                    className={cn(
                                      'flex size-5 shrink-0 items-center justify-center rounded-md border',
                                      checked ? 'border-primary bg-primary text-primary-foreground' : 'border-primary/30',
                                    )}
                                    aria-hidden="true"
                                  >
                                    {checked && <Check className="size-3.5" />}
                                  </span>
                                  <span className="flex-1 text-sm font-medium text-foreground">{item.name}</span>
                                  <span className="text-sm tabular-nums text-primary">{item.price}</span>
                                </label>
                              </li>
                            )
                          })}
                        </ul>
                      </div>
                    )}
                  </fieldset>
                )}

                {step === 1 && (
                  <fieldset className="flex flex-col gap-6">
                    <legend className="mb-6 font-serif text-3xl text-primary">Your specialist</legend>
                    <div className="flex flex-col items-start gap-6 rounded-2xl border border-primary bg-card p-6 sm:flex-row sm:items-center sm:p-8">
                      <div className="flex size-20 shrink-0 items-center justify-center rounded-full border-2 border-champagne bg-primary font-serif text-4xl text-champagne">
                        K
                      </div>
                      <div className="flex flex-1 flex-col gap-2">
                        <p className="font-serif text-3xl text-primary">{SALON.technician}</p>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          Owner & lead nail artist. Every appointment at Relax Nails is personally performed by Kim.
                        </p>
                        <p className="flex items-center gap-1 text-champagne" aria-hidden="true">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className="size-3.5 fill-current" />
                          ))}
                        </p>
                      </div>
                      <span className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-medium tracking-wide text-primary-foreground">
                        <Check className="size-3.5" aria-hidden="true" />
                        Selected
                      </span>
                    </div>
                  </fieldset>
                )}

                {step === 2 && (
                  <fieldset className="flex min-w-0 flex-col gap-8">
                    <legend className="mb-6 font-serif text-3xl text-primary">Pick a date & time</legend>
                    <div className="grid min-w-0 gap-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:items-start">
                    <BookingCalendar
                      value={date}
                      daysAhead={DAYS_AHEAD}
                      onChange={(iso) => {
                        setDate(iso)
                        setTime('')
                      }}
                    />

                    {!date ? (
                      <div className="flex min-h-40 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-champagne p-6 text-center">
                        <p className="font-serif text-xl text-primary">Select a date</p>
                        <p className="text-sm text-muted-foreground">Available times will appear here.</p>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-3">
                        <p className="font-serif text-xl text-primary">{formatDateLong(date)}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(`${date}T12:00:00`).getDay() === 0 ? 'Sun 12–5 PM' : 'Mon–Sat 9 AM–7 PM'}
                        </p>
                        {slots.length === 0 ? (
                          <p className="rounded-xl border border-champagne bg-secondary p-4 text-sm text-primary">
                            No remaining times today. Please choose another date.
                          </p>
                        ) : (
                          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3">
                            {slots.map((slot) => (
                              <button
                                key={slot}
                                type="button"
                                aria-pressed={slot === time}
                                onClick={() => setTime(slot)}
                                className={cn(
                                  'min-h-11 rounded-full border text-sm tabular-nums transition-colors',
                                  slot === time
                                    ? 'border-primary bg-primary text-primary-foreground'
                                    : 'border-champagne text-primary hover:bg-secondary',
                                )}
                              >
                                {formatTime(slot)}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                    </div>
                  </fieldset>
                )}

                {step === 3 && (
                  <fieldset className="flex flex-col gap-6">
                    <legend className="mb-6 font-serif text-3xl text-primary">Your details</legend>
                    <div className="rounded-xl border border-champagne bg-secondary p-4 text-sm leading-relaxed text-primary">
                      <span className="font-medium">{services.join(', ')}</span> with {SALON.technician} ·{' '}
                      {formatDateLong(date)} at {formatTime(time)}
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Full name" id="name" required>
                        <input
                          id="name"
                          required
                          autoComplete="name"
                          maxLength={100}
                          value={details.name}
                          onChange={(e) => updateDetails('name', e.target.value)}
                          className="input-field"
                        />
                      </Field>
                      <Field label="Phone number" id="phone" required>
                        <input
                          id="phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          maxLength={30}
                          value={details.phone}
                          onChange={(e) => updateDetails('phone', e.target.value)}
                          className="input-field"
                        />
                      </Field>
                      <Field
                        label="Email address"
                        id="email"
                        required
                        hint="Required for your confirmation & reminder"
                        className="sm:col-span-2"
                      >
                        <input
                          id="email"
                          type="email"
                          required
                          autoComplete="email"
                          maxLength={254}
                          value={details.email}
                          onChange={(e) => updateDetails('email', e.target.value)}
                          className="input-field"
                        />
                      </Field>
                      <Field label="Notes (optional)" id="notes" className="sm:col-span-2">
                        <textarea
                          id="notes"
                          rows={3}
                          maxLength={1000}
                          value={details.notes}
                          onChange={(e) => updateDetails('notes', e.target.value)}
                          className="input-field resize-none py-3"
                        />
                      </Field>
                    </div>
                    {error && (
                      <p role="alert" className="text-sm text-destructive">
                        {error}
                      </p>
                    )}
                    {!detailsComplete && (
                      <p role="alert" className="text-sm font-medium text-destructive">
                        Please fill in your full name, phone number, and valid email address before confirming your booking.
                      </p>
                    )}
                  </fieldset>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between gap-4 border-t border-champagne pt-6">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0 || pending}
                className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-sm font-medium text-primary transition-opacity disabled:opacity-0"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back
              </button>
              {step < 3 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => s + 1)}
                  disabled={!canContinue}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-champagne bg-primary px-7 text-sm font-medium tracking-wide text-primary-foreground transition-all hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-40"
                >
                  Continue
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={pending || !detailsComplete}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-champagne bg-primary px-7 text-sm font-medium tracking-wide text-primary-foreground transition-all hover:-translate-y-0.5 disabled:opacity-60"
                >
                  {pending ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="size-4" aria-hidden="true" />
                  )}
                  {pending ? 'Booking…' : 'Confirm Booking'}
                </button>
              )}
            </div>
          </form>
        </div>
      )}
    </section>
  )
}

function Field({
  label,
  id,
  required,
  hint,
  className,
  children,
}: {
  label: string
  id: string
  required?: boolean
  hint?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
        {required && <span className="text-muted-foreground"> *</span>}
      </label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  )
}

function Confirmation({
  result,
  email,
  name,
  when,
  services,
  onReset,
}: {
  result: Extract<BookingResult, { ok: true }>
  email: string
  name: string
  when: string
  services: string[]
  onReset: () => void
}) {
  const notices = [
    { title: 'Booking confirmation', detail: `Sent to ${email}` },
    { title: 'Salon notification', detail: `Routed to ${SALON.salonEmail}` },
  ]

  return (
    <motion.div
      role="status"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mt-12 flex flex-col items-center gap-8 rounded-2xl border border-champagne bg-card px-6 py-12 text-center sm:px-12"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.15 }}
        className="flex size-20 items-center justify-center rounded-full border-2 border-champagne bg-primary text-champagne"
      >
        <Check className="size-9" strokeWidth={1.5} aria-hidden="true" />
      </motion.div>
      <div className="flex flex-col gap-3">
        <h2 className="font-serif text-4xl text-primary sm:text-5xl">You are booked, {name.split(' ')[0]}.</h2>
        <p className="text-muted-foreground">
          {services.join(', ')} with {SALON.technician} · {when}
        </p>
      </div>
      <ul className="flex w-full max-w-lg flex-col gap-3 text-left">
        {notices.map((n, i) => (
          <motion.li
            key={n.title}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35 + i * 0.12 }}
            className="flex items-center gap-4 rounded-xl border border-champagne bg-background p-4"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
              <Mail className="size-4" aria-hidden="true" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="text-sm font-medium text-foreground">{n.title}</span>
              <span className="truncate text-sm text-muted-foreground">{n.detail}</span>
            </span>
          </motion.li>
        ))}
      </ul>
      {!result.emailDelivered && (
        <p className="max-w-md text-xs leading-relaxed text-muted-foreground">
          Email delivery is still being set up — the salon will confirm your appointment by phone.
        </p>
      )}
      <button
        type="button"
        onClick={onReset}
        className="inline-flex min-h-12 items-center rounded-full border border-primary/20 px-6 text-sm font-medium text-primary transition-colors hover:border-primary hover:bg-secondary"
      >
        Book another appointment
      </button>
    </motion.div>
  )
}
