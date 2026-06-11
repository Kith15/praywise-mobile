'use client'

import { cn } from '@/lib/utils'

interface VerseCardProps {
  reference: string
  text: string
  onSave?: () => void
  onShare?: () => void
  onPlay?: () => void
  isSaved?: boolean
  className?: string
}

export function VerseCard({
  reference,
  text,
  onSave,
  onShare,
  onPlay,
  isSaved = false,
  className,
}: VerseCardProps) {
  return (
    <div
      className={cn(
        'relative p-5 rounded-2xl bg-card border border-border/50 shadow-sm',
        'hover:shadow-md transition-all duration-300',
        'glow-gold',
        className
      )}
    >
      <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-accent to-primary rounded-l-2xl" />
      
      <p className="font-serif text-lg leading-relaxed text-foreground/90 mb-3 pl-3">
        {`"${text}"`}
      </p>
      
      <div className="flex items-center justify-between pl-3">
        <span className="text-sm font-semibold text-accent">{reference}</span>
        
        <div className="flex items-center gap-2">
          {onPlay && (
            <button
              onClick={onPlay}
              className="p-2 rounded-full hover:bg-muted transition-colors"
              aria-label="Play audio"
            >
              <svg className="w-4 h-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M9 12l3-3v6l-3-3z" />
              </svg>
            </button>
          )}
          {onShare && (
            <button
              onClick={onShare}
              className="p-2 rounded-full hover:bg-muted transition-colors"
              aria-label="Share verse"
            >
              <svg className="w-4 h-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
            </button>
          )}
          {onSave && (
            <button
              onClick={onSave}
              className="p-2 rounded-full hover:bg-muted transition-colors"
              aria-label={isSaved ? 'Remove from saved' : 'Save verse'}
            >
              <svg
                className={cn('w-4 h-4', isSaved ? 'text-accent fill-accent' : 'text-muted-foreground')}
                fill={isSaved ? 'currentColor' : 'none'}
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
