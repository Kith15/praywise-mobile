'use client'

import { useState } from 'react'
import { Heart, Clock, Play, ChevronRight } from 'lucide-react'
import { PrayerCard, GuidedPrayer } from '@/components/praywise/prayer-card'

const prayerCategories = [
  { id: 'morning', label: 'Morning', icon: '🌅' },
  { id: 'evening', label: 'Evening', icon: '🌙' },
  { id: 'peace', label: 'Peace', icon: '🕊️' },
  { id: 'gratitude', label: 'Gratitude', icon: '🙏' },
  { id: 'strength', label: 'Strength', icon: '💪' },
  { id: 'healing', label: 'Healing', icon: '💚' },
  { id: 'guidance', label: 'Guidance', icon: '🧭' },
  { id: 'family', label: 'Family', icon: '👨‍👩‍👧‍👦' },
]

const prayers = [
  {
    id: 1,
    title: 'Morning Prayer for Peace',
    description: 'Start your day with serenity and trust in God\'s plan',
    category: 'Morning',
    duration: '5 min',
    steps: [
      'Take a deep breath and quiet your mind.',
      'Thank God for the gift of a new day.',
      'Ask for peace to fill your heart throughout the day.',
      'Surrender your worries and anxieties to Him.',
      'Close by declaring His peace over your life.',
    ],
  },
  {
    id: 2,
    title: 'Prayer for Anxiety Relief',
    description: 'Find calm and comfort when worry overwhelms you',
    category: 'Peace',
    duration: '4 min',
    steps: [
      'Acknowledge your feelings before God - He already knows.',
      'Read Philippians 4:6-7 slowly and meditatively.',
      'List your anxious thoughts and give each one to God.',
      'Thank Him for His promise of peace.',
      'Rest in the assurance of His presence.',
    ],
  },
  {
    id: 3,
    title: 'Gratitude Prayer',
    description: 'Cultivate a thankful heart and recognize God\'s blessings',
    category: 'Gratitude',
    duration: '3 min',
    steps: [
      'Think of three things you are grateful for today.',
      'Thank God specifically for each blessing.',
      'Reflect on how these gifts show His love.',
      'Ask for eyes to see more blessings throughout the day.',
    ],
  },
  {
    id: 4,
    title: 'Evening Reflection Prayer',
    description: 'End your day with peace and reflection',
    category: 'Evening',
    duration: '5 min',
    steps: [
      'Review your day with God by your side.',
      'Thank Him for the moments of grace.',
      'Confess any areas where you fell short.',
      'Release the day\'s burdens and receive His forgiveness.',
      'Ask for restful sleep and renewed strength for tomorrow.',
    ],
  },
  {
    id: 5,
    title: 'Prayer for Strength',
    description: 'Draw strength from God when you feel weak',
    category: 'Strength',
    duration: '4 min',
    steps: [
      'Admit your weakness and need for God\'s strength.',
      'Meditate on Isaiah 41:10 - He promises to strengthen you.',
      'Ask Him to be your source of power today.',
      'Visualize His strength flowing through you.',
      'Thank Him that His grace is sufficient.',
    ],
  },
  {
    id: 6,
    title: 'Healing Prayer',
    description: 'Seek God\'s healing touch for body, mind, or spirit',
    category: 'Healing',
    duration: '6 min',
    steps: [
      'Come before God with your need for healing.',
      'Be specific about what needs healing - physical, emotional, or spiritual.',
      'Declare His promises of healing over your life.',
      'Thank Him for being the Great Physician.',
      'Rest in faith, trusting His timing and His ways.',
    ],
  },
]

export default function PrayerPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedPrayer, setSelectedPrayer] = useState<typeof prayers[0] | null>(null)

  const filteredPrayers = selectedCategory
    ? prayers.filter((p) => p.category.toLowerCase() === selectedCategory)
    : prayers

  if (selectedPrayer) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-40 glass border-b border-border/50 px-4 py-4">
          <button
            onClick={() => setSelectedPrayer(null)}
            className="text-primary font-medium"
          >
            ← Back to Prayers
          </button>
        </header>
        <main className="px-4 py-6">
          <GuidedPrayer
            title={selectedPrayer.title}
            steps={selectedPrayer.steps}
            onComplete={() => setSelectedPrayer(null)}
          />
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-border/50 px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-foreground">Prayer</h1>
          <button className="text-sm text-primary font-medium">
            Set Reminders
          </button>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-4 gap-2">
          {prayerCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() =>
                setSelectedCategory(
                  selectedCategory === cat.id ? null : cat.id
                )
              }
              className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all ${
                selectedCategory === cat.id
                  ? 'bg-primary/10 ring-2 ring-primary'
                  : 'bg-card hover:bg-muted'
              }`}
            >
              <span className="text-xl">{cat.icon}</span>
              <span className="text-xs font-medium text-foreground/80">
                {cat.label}
              </span>
            </button>
          ))}
        </div>
      </header>

      {/* Daily Prayer Reminder */}
      <div className="mx-4 mt-4 p-4 rounded-2xl bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 border border-primary/20">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
            <Clock className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-foreground">Daily Prayer Time</p>
            <p className="text-sm text-muted-foreground">
              Set a reminder to connect with God daily
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </div>
      </div>

      {/* Content */}
      <main className="px-4 py-6">
        <h2 className="font-semibold text-foreground mb-4">
          {selectedCategory
            ? `${prayerCategories.find((c) => c.id === selectedCategory)?.label} Prayers`
            : 'Guided Prayers'}
        </h2>
        <div className="space-y-3">
          {filteredPrayers.map((prayer) => (
            <PrayerCard
              key={prayer.id}
              title={prayer.title}
              description={prayer.description}
              category={prayer.category}
              duration={prayer.duration}
              onClick={() => setSelectedPrayer(prayer)}
            />
          ))}
        </div>

        {filteredPrayers.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">No prayers in this category yet</p>
          </div>
        )}
      </main>
    </div>
  )
}
