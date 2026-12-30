import { ArrowUpRight, Car, MapPin, Phone, Star } from 'lucide-react'
import { HOURS, SALON } from '@/lib/salon'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function ContactSection() {
  return (
    <section aria-labelledby="contact-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
      <div id="contact-title">
        <SectionHeading
          as="h1"
          eyebrow="Contact"
          title="Find your way to calm."
          description="We would love to welcome you. Call to book or ask a question — Kim is happy to help."
        />
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <Reveal className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <h2 className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
              <MapPin className="size-4 text-primary" aria-hidden="true" />
              Address
            </h2>
            <address className="font-serif text-3xl leading-snug not-italic text-primary">
              {SALON.addressLine1}
              <br />
              {SALON.addressLine2}
            </address>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border-2 border-champagne bg-champagne-soft p-5">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary bg-primary text-champagne">
              <Car className="size-5" aria-hidden="true" />
            </span>
            <p className="font-serif text-2xl leading-tight text-primary">Located next to Tokyo Grill</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={SALON.phoneHref}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-champagne bg-primary px-6 text-sm font-medium tracking-wide text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              <Phone className="size-4" aria-hidden="true" />
              Call {SALON.phoneDisplay}
            </a>
            <a
              href={SALON.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-primary/20 px-6 text-sm font-medium tracking-wide text-primary transition-colors hover:border-primary hover:bg-secondary"
            >
              Get Directions
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">Hours</h2>
            <dl className="flex flex-col">
              {HOURS.map((h) => (
                <div key={h.label} className="flex justify-between gap-4 border-b border-champagne py-3">
                  <dt className="text-muted-foreground">{h.label}</dt>
                  <dd className="font-medium text-primary">{h.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="relative pr-4 pb-4">
          <div className="absolute top-4 right-0 bottom-0 left-4 rounded-2xl border border-champagne" aria-hidden="true" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-primary/20 bg-secondary lg:aspect-auto lg:h-full lg:min-h-[28rem]">
            <iframe
              title="Map showing Relax Nails at 109 Old Chapin Rd, Lexington, SC"
              src={SALON.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-20">
        <div className="flex flex-col items-start gap-8 rounded-2xl bg-primary px-6 py-12 text-primary-foreground sm:px-12 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-4">
            <div className="flex gap-1 text-champagne" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" />
              ))}
            </div>
            <h2 className="font-serif text-3xl leading-tight text-balance sm:text-4xl">
              Loved your visit? We would be grateful to hear about it.
            </h2>
            <p className="max-w-lg leading-relaxed text-primary-foreground/75">
              Your kind words help neighbors in Lexington discover a quieter kind of nail care.
            </p>
          </div>
          <a
            href={SALON.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-champagne px-7 text-sm font-medium tracking-wide text-primary transition-all hover:-translate-y-0.5 hover:bg-champagne-soft"
          >
            Leave Us a Google Review
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </Reveal>
    </section>
  )
}
