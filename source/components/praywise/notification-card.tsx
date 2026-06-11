'use client'

import { cn } from '@/lib/utils'

interface NotificationCardProps {
  title: string
  message: string
  time?: string
  read?: boolean
  onClick?: () => void
  className?: string
}

export function NotificationCard({
  title,
  message,
  time,
  read = false,
  onClick,
  className,
}: NotificationCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full text-left p-4 rounded-xl transition-all duration-200',
        read ? 'bg-muted/30' : 'bg-card border border-primary/20 shadow-sm',
        'hover:bg-muted/50',
        className
      )}
    >
      <div className="flex gap-3">
        <div className={cn(
          'w-10 h-10 rounded-full flex items-center justify-center shrink-0',
          read ? 'bg-muted' : 'bg-primary/10'
        )}>
          <svg className={cn('w-5 h-5', read ? 'text-muted-foreground' : 'text-primary')} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h4 className={cn('font-semibold truncate', read ? 'text-muted-foreground' : 'text-foreground')}>
              {title}
            </h4>
            {!read && <span className="w-2 h-2 rounded-full bg-primary shrink-0" />}
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{message}</p>
          {time && (
            <p className="text-xs text-muted-foreground/70 mt-2">{time}</p>
          )}
        </div>
      </div>
    </button>
  )
}
