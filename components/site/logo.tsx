import { cn } from '@/lib/utils'

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="flex flex-col leading-none">
      <span
        className={cn(
          'font-serif text-3xl font-medium tracking-tight',
          inverted ? 'text-primary-foreground' : 'text-primary',
        )}
      >
        Relax <span className="italic">Nails</span>
      </span>
      <span
        className={cn(
          'mt-1 text-[0.65rem] font-medium uppercase tracking-[0.3em]',
          inverted ? 'text-champagne' : 'text-muted-foreground',
        )}
      >
        of Lexington, SC
      </span>
    </span>
  )
}
