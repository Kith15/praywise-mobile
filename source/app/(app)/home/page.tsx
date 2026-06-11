'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Search, Bell, Sun, ChevronRight } from 'lucide-react'
import { VerseCard } from '@/components/praywise/verse-card'
import { MoodCard, MoodSelector } from '@/components/praywise/mood-card'
import { Input } from '@/components/ui/input'

const dailyVerse = {
  reference: 'Philippians 4:6-7',
  text: 'Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.',
}

const inspirationalQuote = {
  text: 'God is within her, she will not fall; God will help her at break of day.',
  reference: 'Psalm 46:5',
}

const recentVerses = [
  { reference: 'Psalm 23:4', text: 'Even though I walk through the darkest valley, I will fear no evil, for you are with me.' },
  { reference: 'Isaiah 41:10', text: 'Fear not, for I am with you; be not dismayed, for I am your God.' },
]

const prayerSuggestions = [
  { id: 1, title: 'Morning Prayer', duration: '5 min' },
  { id: 2, title: 'Prayer for Peace', duration: '3 min' },
  { id: 3, title: 'Gratitude Prayer', duration: '4 min' },
]

export default function HomePage() {
  const [mood, setMood] = useState<string>()
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-border/50">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Good morning</p>
              <h1 className="text-xl font-bold text-foreground">Welcome to PrayWise</h1>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/notifications"
                className="p-2 rounded-full hover:bg-muted transition-colors relative"
              >
                <Bell className="w-5 h-5 text-foreground" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="px-4 py-6 space-y-6">
        {/* Mood Check-in Card */}
        <section className="p-5 rounded-2xl bg-gradient-to-br from-primary/5 via-background to-accent/5 border border-border/50">
          <div className="flex items-center gap-2 mb-4">
            <Sun className="w-5 h-5 text-accent" />
            <h2 className="font-semibold text-foreground">How are you feeling today?</h2>
          </div>
          <MoodSelector value={mood} onChange={setMood} />
          {mood && (
            <p className="text-sm text-muted-foreground text-center mt-4 animate-fade-in">
              Thank you for sharing. Remember, God is always with you.
            </p>
          )}
        </section>

        {/* Search/Input Box */}
        <section>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Share what's on your heart..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 h-14 rounded-2xl bg-card border-border/50 text-base"
            />
          </div>
          {searchQuery && (
            <Link
              href={`/chat?message=${encodeURIComponent(searchQuery)}`}
              className="mt-2 flex items-center justify-center gap-2 p-3 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
            >
              Talk to AI Counsellor
              <ChevronRight className="w-4 h-4" />
            </Link>
          )}
        </section>

        {/* Daily Bible Verse */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-foreground">Daily Verse</h2>
            <Link href="/verses" className="text-sm text-primary hover:underline">
              See all
            </Link>
          </div>
          <VerseCard
            reference={dailyVerse.reference}
            text={dailyVerse.text}
            onSave={() => {}}
            onShare={() => {}}
          />
        </section>

        {/* Inspirational Quote */}
        <section className="p-5 rounded-2xl bg-gradient-to-r from-gold-light/50 to-accent/10 border border-accent/20">
          <p className="font-serif text-lg text-foreground/90 mb-2 leading-relaxed">
            {`"${inspirationalQuote.text}"`}
          </p>
          <p className="text-sm text-accent font-semibold">{inspirationalQuote.reference}</p>
        </section>

        {/* Emotional Categories */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-foreground">I need help with...</h2>
            <Link href="/mood-checkin" className="text-sm text-primary hover:underline">
              Track mood
            </Link>
          </div>
          <MoodCard onSelect={(emotion) => {
            window.location.href = `/chat?emotion=${emotion}`
          }} compact />
        </section>

        {/* Prayer Recommendations */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-foreground">Suggested Prayers</h2>
            <Link href="/prayer" className="text-sm text-primary hover:underline">
              See all
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {prayerSuggestions.map((prayer) => (
              <Link
                key={prayer.id}
                href={`/prayer/${prayer.id}`}
                className="flex-shrink-0 w-36 p-4 rounded-2xl bg-card border border-border/50 hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                  <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <p className="font-medium text-foreground text-sm">{prayer.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{prayer.duration}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Recently Viewed Verses */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-foreground">Recently Viewed</h2>
            <Link href="/saved" className="text-sm text-primary hover:underline">
              Saved verses
            </Link>
          </div>
          <div className="space-y-3">
            {recentVerses.map((verse, index) => (
              <div
                key={index}
                className="p-4 rounded-xl bg-card border border-border/50 hover:shadow-sm transition-all"
              >
                <p className="text-sm text-foreground/80 line-clamp-2">{`"${verse.text}"`}</p>
                <p className="text-xs text-accent font-semibold mt-2">{verse.reference}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
