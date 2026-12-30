import { cn } from '@/lib/utils'

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as: Tag = 'h2',
}: {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
  as?: 'h1' | 'h2'
}) {
  return (
    <div className={cn('flex flex-col gap-4', align === 'center' && 'items-center text-center')}>
      <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground">
        <span className="h-px w-8 bg-champagne" aria-hidden="true" />
        {eyebrow}
      </p>
      <Tag className="font-serif text-4xl leading-[1.05] font-medium text-balance text-primary sm:text-5xl lg:text-6xl">
        {title}
      </Tag>
      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground">{description}</p>
      )}
    </div>
  )
}
