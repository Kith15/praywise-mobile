'use client'

import { cn } from '@/lib/utils'

const emotions = [
  { id: 'anxiety', label: 'Anxiety', icon: '😰', color: 'bg-blue-100 dark:bg-blue-900/30' },
  { id: 'depression', label: 'Depression', icon: '😔', color: 'bg-purple-100 dark:bg-purple-900/30' },
  { id: 'fear', label: 'Fear', icon: '😨', color: 'bg-amber-100 dark:bg-amber-900/30' },
  { id: 'loneliness', label: 'Loneliness', icon: '🥺', color: 'bg-indigo-100 dark:bg-indigo-900/30' },
  { id: 'anger', label: 'Anger', icon: '😤', color: 'bg-red-100 dark:bg-red-900/30' },
  { id: 'stress', label: 'Stress', icon: '😫', color: 'bg-orange-100 dark:bg-orange-900/30' },
  { id: 'relationships', label: 'Relationships', icon: '💔', color: 'bg-pink-100 dark:bg-pink-900/30' },
  { id: 'motivation', label: 'Motivation', icon: '💪', color: 'bg-emerald-100 dark:bg-emerald-900/30' },
  { id: 'hope', label: 'Hope', icon: '✨', color: 'bg-yellow-100 dark:bg-yellow-900/30' },
]

interface MoodCardProps {
  selectedMood?: string
  onSelect?: (mood: string) => void
  compact?: boolean
  className?: string
}

export function MoodCard({ selectedMood, onSelect, compact = false, className }: MoodCardProps) {
  return (
    <div className={cn('', className)}>
      {!compact && (
        <h3 className="text-lg font-semibold mb-3 text-foreground">How are you feeling today?</h3>
      )}
      <div className={cn('grid gap-2', compact ? 'grid-cols-3' : 'grid-cols-3 sm:grid-cols-5')}>
        {emotions.map((emotion) => (
          <button
            key={emotion.id}
            onClick={() => onSelect?.(emotion.id)}
            className={cn(
              'flex flex-col items-center gap-1 p-3 rounded-xl transition-all duration-200',
              emotion.color,
              'hover:scale-105 hover:shadow-sm',
              selectedMood === emotion.id && 'ring-2 ring-primary ring-offset-2 ring-offset-background'
            )}
          >
            <span className="text-2xl">{emotion.icon}</span>
            <span className="text-xs font-medium text-foreground/80">{emotion.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

interface MoodSelectorProps {
  value?: string
  onChange?: (mood: string) => void
  className?: string
}

export function MoodSelector({ value, onChange, className }: MoodSelectorProps) {
  const moods = [
    { id: 'great', label: 'Great', color: 'bg-emerald-400' },
    { id: 'good', label: 'Good', color: 'bg-green-400' },
    { id: 'okay', label: 'Okay', color: 'bg-yellow-400' },
    { id: 'low', label: 'Low', color: 'bg-orange-400' },
    { id: 'struggling', label: 'Struggling', color: 'bg-red-400' },
  ]

  return (
    <div className={cn('flex items-center justify-center gap-3', className)}>
      {moods.map((mood) => (
        <button
          key={mood.id}
          onClick={() => onChange?.(mood.id)}
          className={cn(
            'w-10 h-10 rounded-full transition-all duration-200',
            mood.color,
            'hover:scale-110',
            value === mood.id ? 'ring-2 ring-offset-2 ring-foreground scale-110' : 'opacity-70 hover:opacity-100'
          )}
          title={mood.label}
          aria-label={mood.label}
        />
      ))}
    </div>
  )
}
