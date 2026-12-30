import { Camera, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

export function PhotoPlaceholder({
  label,
  ratio,
  icon = 'camera',
  className,
}: {
  label: string
  ratio?: string
  icon?: 'camera' | 'sparkles'
  className?: string
}) {
  const Icon = icon === 'camera' ? Camera : Sparkles
  return (
    <div
      role="img"
      aria-label={`${label} photo placeholder`}
      className={cn(
        'relative flex h-full w-full flex-col items-center justify-center gap-3 overflow-hidden bg-secondary text-primary/60',
        className,
      )}
    >
      <div className="absolute inset-3 rounded-[inherit] border border-dashed border-champagne" aria-hidden="true" />
      <Icon className="size-6" strokeWidth={1.25} aria-hidden="true" />
      <span className="font-serif text-lg italic text-primary/80">{label}</span>
      {ratio && (
        <span className="text-[0.65rem] font-medium uppercase tracking-[0.25em] text-primary/50">{ratio}</span>
      )}
    </div>
  )
}
