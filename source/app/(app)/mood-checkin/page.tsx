'use client'

import { useState } from 'react'
import { Calendar, TrendingUp, BookOpen, PenLine } from 'lucide-react'
import { MoodSelector } from '@/components/praywise/mood-card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'

const moodHistory = [
  { date: 'Today', mood: 'good', note: 'Feeling blessed after morning prayer' },
  { date: 'Yesterday', mood: 'okay', note: 'Had some anxiety but found peace in scripture' },
  { date: '2 days ago', mood: 'low', note: 'Struggling with work stress' },
  { date: '3 days ago', mood: 'great', note: 'Amazing day with family' },
  { date: '4 days ago', mood: 'good', note: 'Productive and peaceful' },
]

const moodColors: Record<string, string> = {
  great: 'bg-emerald-400',
  good: 'bg-green-400',
  okay: 'bg-yellow-400',
  low: 'bg-orange-400',
  struggling: 'bg-red-400',
}

const moodLabels: Record<string, string> = {
  great: 'Great',
  good: 'Good',
  okay: 'Okay',
  low: 'Low',
  struggling: 'Struggling',
}

export default function MoodCheckinPage() {
  const [selectedMood, setSelectedMood] = useState<string>()
  const [journalEntry, setJournalEntry] = useState('')
  const [showJournal, setShowJournal] = useState(false)

  const handleSaveMood = () => {
    // In production, save to database
    setShowJournal(false)
    setSelectedMood(undefined)
    setJournalEntry('')
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-border/50 px-4 py-4">
        <h1 className="text-xl font-bold text-foreground">Mood Check-in</h1>
        <p className="text-sm text-muted-foreground">Track your emotional journey</p>
      </header>

      {/* Content */}
      <main className="px-4 py-6 space-y-6">
        {/* Today's Check-in */}
        <section className="p-5 rounded-2xl bg-card border border-border/50">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-primary" />
            <h2 className="font-semibold text-foreground">How are you feeling right now?</h2>
          </div>
          
          <MoodSelector value={selectedMood} onChange={setSelectedMood} />

          {selectedMood && !showJournal && (
            <div className="mt-4 animate-fade-in">
              <Button
                onClick={() => setShowJournal(true)}
                variant="outline"
                className="w-full rounded-xl"
              >
                <PenLine className="w-4 h-4 mr-2" />
                Add Journal Entry
              </Button>
            </div>
          )}

          {showJournal && (
            <div className="mt-4 space-y-4 animate-fade-in">
              <Textarea
                placeholder="What's on your mind? How is God working in your life today?"
                value={journalEntry}
                onChange={(e) => setJournalEntry(e.target.value)}
                className="min-h-[120px] rounded-xl"
              />
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setShowJournal(false)}
                  className="flex-1 rounded-xl"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSaveMood}
                  className="flex-1 rounded-xl"
                >
                  Save Entry
                </Button>
              </div>
            </div>
          )}
        </section>

        {/* Mood Insights */}
        <section className="p-5 rounded-2xl bg-gradient-to-r from-primary/5 to-accent/5 border border-border/50">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h2 className="font-semibold text-foreground">Weekly Insights</h2>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            Your mood has been improving this week. Keep nurturing your faith!
          </p>
          <div className="flex items-center gap-1">
            {['struggling', 'low', 'okay', 'good', 'great', 'good', 'good'].map((mood, i) => (
              <div
                key={i}
                className={`flex-1 h-8 rounded ${moodColors[mood]} opacity-${70 + i * 5}`}
                title={`Day ${i + 1}: ${moodLabels[mood]}`}
              />
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-muted-foreground">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>
        </section>

        {/* Mood History */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-foreground">Recent Entries</h2>
            <button className="text-sm text-primary font-medium">View All</button>
          </div>
          <div className="space-y-3">
            {moodHistory.map((entry, index) => (
              <div
                key={index}
                className="p-4 rounded-xl bg-card border border-border/50"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">{entry.date}</span>
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${moodColors[entry.mood]}`} />
                    <span className="text-sm text-muted-foreground">{moodLabels[entry.mood]}</span>
                  </div>
                </div>
                {entry.note && (
                  <p className="text-sm text-muted-foreground">{entry.note}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Scripture Suggestion */}
        <section className="p-5 rounded-2xl bg-gold-light/50 dark:bg-gold/10 border border-accent/20">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-5 h-5 text-accent" />
            <h2 className="font-semibold text-foreground">Today&apos;s Encouragement</h2>
          </div>
          <p className="font-serif text-foreground/90 mb-2">
            &quot;Cast all your anxiety on him because he cares for you.&quot;
          </p>
          <p className="text-sm text-accent font-semibold">1 Peter 5:7</p>
        </section>
      </main>
    </div>
  )
}
