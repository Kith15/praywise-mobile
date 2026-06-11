'use client'

import { cn } from '@/lib/utils'

interface PrayerCardProps {
  title: string
  description?: string
  category?: string
  duration?: string
  onClick?: () => void
  className?: string
}

export function PrayerCard({
  title,
  description,
  category,
  duration,
  onClick,
  className,
}: PrayerCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full text-left p-4 rounded-2xl bg-card border border-border/50',
        'hover:shadow-md hover:border-primary/30 transition-all duration-300',
        'group',
        className
      )}
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
          <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-foreground truncate">{title}</h4>
          {description && (
            <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{description}</p>
          )}
          <div className="flex items-center gap-2 mt-2">
            {category && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-accent/20 text-accent font-medium">
                {category}
              </span>
            )}
            {duration && (
              <span className="text-xs text-muted-foreground">{duration}</span>
            )}
          </div>
        </div>
      </div>
    </button>
  )
}

interface GuidedPrayerProps {
  title: string
  steps: string[]
  onComplete?: () => void
  className?: string
}

export function GuidedPrayer({ title, steps, onComplete, className }: GuidedPrayerProps) {
  return (
    <div className={cn('p-6 rounded-2xl bg-card border border-border/50', className)}>
      <h3 className="text-xl font-semibold text-foreground mb-4">{title}</h3>
      <div className="space-y-4">
        {steps.map((step, index) => (
          <div key={index} className="flex gap-3">
            <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <span className="text-xs font-semibold text-primary">{index + 1}</span>
            </div>
            <p className="text-sm leading-relaxed text-foreground/80">{step}</p>
          </div>
        ))}
      </div>
      {onComplete && (
        <button
          onClick={onComplete}
          className="mt-6 w-full py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
        >
          Complete Prayer
        </button>
      )}
    </div>
  )
}
