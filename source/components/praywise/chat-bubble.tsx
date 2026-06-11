'use client'

import { cn } from '@/lib/utils'

interface ChatBubbleProps {
  message: string
  isUser?: boolean
  timestamp?: string
  className?: string
}

export function ChatBubble({ message, isUser = false, timestamp, className }: ChatBubbleProps) {
  return (
    <div
      className={cn(
        'flex w-full',
        isUser ? 'justify-end' : 'justify-start',
        className
      )}
    >
      <div
        className={cn(
          'max-w-[85%] rounded-2xl px-4 py-3 animate-fade-in',
          isUser
            ? 'bg-primary text-primary-foreground rounded-br-md'
            : 'bg-muted text-foreground rounded-bl-md'
        )}
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message}</p>
        {timestamp && (
          <p className={cn(
            'text-[10px] mt-1',
            isUser ? 'text-primary-foreground/70' : 'text-muted-foreground'
          )}>
            {timestamp}
          </p>
        )}
      </div>
    </div>
  )
}

export function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="bg-muted rounded-2xl rounded-bl-md px-4 py-3">
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 bg-foreground/40 rounded-full animate-typing" style={{ animationDelay: '0ms' }} />
          <span className="w-2 h-2 bg-foreground/40 rounded-full animate-typing" style={{ animationDelay: '200ms' }} />
          <span className="w-2 h-2 bg-foreground/40 rounded-full animate-typing" style={{ animationDelay: '400ms' }} />
        </div>
      </div>
    </div>
  )
}

interface VerseBubbleProps {
  reference: string
  text: string
  className?: string
}

export function VerseBubble({ reference, text, className }: VerseBubbleProps) {
  return (
    <div className={cn('flex justify-start', className)}>
      <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-gold-light dark:bg-gold/20 border border-accent/30 px-4 py-3 animate-fade-in">
        <p className="font-serif text-sm leading-relaxed text-foreground/90 mb-2">
          {`"${text}"`}
        </p>
        <p className="text-xs font-semibold text-accent">{reference}</p>
      </div>
    </div>
  )
}

interface PrayerBubbleProps {
  prayer: string
  className?: string
}

export function PrayerBubble({ prayer, className }: PrayerBubbleProps) {
  return (
    <div className={cn('flex justify-start', className)}>
      <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-peace dark:bg-peace/30 border border-primary/20 px-4 py-3 animate-fade-in">
        <p className="text-xs uppercase tracking-wider text-primary font-semibold mb-2">Prayer</p>
        <p className="text-sm leading-relaxed text-foreground/90 italic">{prayer}</p>
      </div>
    </div>
  )
}
