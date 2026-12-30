import { cn } from '@/lib/utils'

/** Black-and-gold BusinessRate plaque, rendered with charcoal and champagne. */
export function AwardPlaque({ className }: { className?: string }) {
  return (
    <figure
      className={cn(
        'relative flex aspect-[3/4] w-full max-w-64 flex-col items-center justify-center rounded-md bg-charcoal p-3 shadow-2xl shadow-primary/40',
        className,
      )}
    >
      <div className="flex h-full w-full flex-col items-center justify-between rounded-sm border border-champagne/70 p-1">
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-sm border border-champagne/30 px-4 py-6 text-center">
          <p className="text-[0.6rem] font-medium uppercase tracking-[0.35em] text-champagne">BusinessRate</p>
          <div className="h-px w-10 bg-champagne/60" aria-hidden="true" />
          <p className="font-serif text-5xl leading-none text-champagne">Top 10</p>
          <p className="font-serif text-lg italic leading-tight text-champagne-soft">Nail Salon 2025</p>
          <p className="text-[0.65rem] uppercase leading-relaxed tracking-[0.2em] text-champagne-soft/80">
            Lexington,
            <br />
            South Carolina
          </p>
          <div className="h-px w-10 bg-champagne/60" aria-hidden="true" />
          <p className="text-[0.6rem] leading-relaxed tracking-wide text-champagne/80">
            Google Recent Reviews
            <br />
            March 2025
          </p>
        </div>
      </div>
      <figcaption className="sr-only">
        BusinessRate Top 10 Nail Salon 2025, Lexington, South Carolina, based on Google recent reviews, March 2025
      </figcaption>
    </figure>
  )
}
