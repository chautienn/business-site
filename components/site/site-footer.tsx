import { Car, Phone } from 'lucide-react'
import { HOURS, SALON } from '@/lib/salon'
import { Logo } from './logo'

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <Logo inverted />
          <p className="max-w-xs text-sm leading-relaxed text-primary-foreground/70">
            A quiet escape for meticulous nail care, spa pedicures, waxing, and lashes.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-xs font-medium uppercase tracking-[0.25em] text-champagne">Visit</h2>
          <address className="text-sm not-italic leading-relaxed text-primary-foreground/85">
            {SALON.addressLine1}
            <br />
            {SALON.addressLine2}
          </address>
          <p className="flex items-start gap-2 rounded-lg border border-champagne/30 px-3 py-2 text-sm leading-relaxed text-champagne">
            <Car className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {SALON.parkingNote}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-xs font-medium uppercase tracking-[0.25em] text-champagne">Hours</h2>
          <dl className="flex flex-col gap-2 text-sm">
            {HOURS.map((h) => (
              <div key={h.label} className="flex justify-between gap-4 border-b border-champagne/20 pb-2">
                <dt className="text-primary-foreground/70">{h.label}</dt>
                <dd className="text-primary-foreground">{h.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-xs font-medium uppercase tracking-[0.25em] text-champagne">Call</h2>
          <a
            href={SALON.phoneHref}
            className="flex w-fit items-center gap-2 font-serif text-3xl text-primary-foreground transition-colors hover:text-champagne"
          >
            <Phone className="size-5 text-champagne" aria-hidden="true" />
            {SALON.phoneDisplay}
          </a>
        </div>
      </div>
      <div className="border-t border-champagne/20">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs tracking-wide text-primary-foreground/60 sm:px-8">
          {SALON.copyright}
        </p>
      </div>
    </footer>
  )
}
