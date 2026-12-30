import { CalendarClock, ShieldCheck, Users, VolumeX } from 'lucide-react'
import { SALON } from '@/lib/salon'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const POLICIES = [
  {
    icon: VolumeX,
    title: 'Peaceful Environment & Etiquette',
    points: [
      'Kindly keep cell phones on silent during your visit.',
      'Please use headphones for calls, music, or videos.',
      'Help us maintain a quiet, respectful atmosphere so every guest can truly relax.',
    ],
  },
  {
    icon: Users,
    title: 'Children & Supervision',
    points: [
      'Children are warmly welcome in the salon.',
      'Little ones must be accompanied by and remain under active parent or guardian supervision at all times.',
      'For their safety, please keep children close and away from tools and stations.',
    ],
  },
  {
    icon: CalendarClock,
    title: 'Appointments, Late Arrivals & Cancellations',
    points: [
      'Please arrive on time so your service can be enjoyed in full.',
      'If you are running late, your service may be shortened or rescheduled to respect the next guest.',
      `To reschedule or cancel, kindly call us at ${SALON.phoneDisplay} as early as possible.`,
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Sanitation & Service Guarantee',
    points: [
      'Single-use liners for every pedicure, plus fresh files and buffers for each guest.',
      'Metal implements are cleaned and sterilized with hospital-grade disinfection.',
      'Enhancements and gel polish are backed by our satisfaction guarantee — let us know promptly and we will gladly make it right.',
    ],
  },
]

export function PolicySection() {
  return (
    <section aria-labelledby="policy-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
      <div id="policy-title">
        <SectionHeading
          as="h1"
          eyebrow="Salon Policy"
          title="A few gentle guidelines."
          description="These small courtesies help keep Relax Nails calm, clean, and welcoming for everyone."
        />
      </div>

      <ul className="mt-14 grid gap-6 md:grid-cols-2">
        {POLICIES.map((policy, i) => (
          <li key={policy.title} className="h-full">
            <Reveal delay={(i % 2) * 0.1} className="h-full">
              <article className="flex h-full flex-col gap-6 rounded-2xl border border-champagne bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 sm:p-9">
                <div className="flex items-center gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-champagne-soft text-primary">
                    <policy.icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h2 className="font-serif text-2xl leading-tight text-primary sm:text-3xl">{policy.title}</h2>
                </div>
                <ul className="flex flex-col gap-3">
                  {policy.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      <span className="mt-2.5 h-px w-3 shrink-0 bg-champagne" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
