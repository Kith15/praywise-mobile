'use client'

import { useState } from 'react'
import { Search, Filter } from 'lucide-react'
import { VerseCard } from '@/components/praywise/verse-card'
import { Input } from '@/components/ui/input'

const categories = [
  'All',
  'Anxiety',
  'Fear',
  'Hope',
  'Love',
  'Peace',
  'Strength',
  'Comfort',
  'Faith',
]

const verses = [
  {
    id: 1,
    reference: 'Philippians 4:6-7',
    text: 'Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.',
    category: 'Anxiety',
  },
  {
    id: 2,
    reference: 'Isaiah 41:10',
    text: 'So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you.',
    category: 'Fear',
  },
  {
    id: 3,
    reference: 'Jeremiah 29:11',
    text: 'For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.',
    category: 'Hope',
  },
  {
    id: 4,
    reference: 'Psalm 23:4',
    text: 'Even though I walk through the darkest valley, I will fear no evil, for you are with me; your rod and your staff, they comfort me.',
    category: 'Comfort',
  },
  {
    id: 5,
    reference: 'Romans 8:28',
    text: 'And we know that in all things God works for the good of those who love him, who have been called according to his purpose.',
    category: 'Faith',
  },
  {
    id: 6,
    reference: 'John 14:27',
    text: 'Peace I leave with you; my peace I give you. I do not give to you as the world gives. Do not let your hearts be troubled and do not be afraid.',
    category: 'Peace',
  },
  {
    id: 7,
    reference: 'Psalm 46:1',
    text: 'God is our refuge and strength, an ever-present help in trouble.',
    category: 'Strength',
  },
  {
    id: 8,
    reference: '1 John 4:18',
    text: 'There is no fear in love. But perfect love drives out fear, because fear has to do with punishment.',
    category: 'Love',
  },
  {
    id: 9,
    reference: 'Matthew 11:28-30',
    text: 'Come to me, all you who are weary and burdened, and I will give you rest. Take my yoke upon you and learn from me, for I am gentle and humble in heart.',
    category: 'Comfort',
  },
  {
    id: 10,
    reference: 'Proverbs 3:5-6',
    text: 'Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.',
    category: 'Faith',
  },
]

export default function VersesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [savedVerses, setSavedVerses] = useState<number[]>([])

  const filteredVerses = verses.filter((verse) => {
    const matchesSearch =
      verse.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      verse.reference.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory =
      selectedCategory === 'All' || verse.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const toggleSave = (id: number) => {
    setSavedVerses((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-border/50 px-4 py-4">
        <h1 className="text-xl font-bold text-foreground mb-4">Bible Verses</h1>
        
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search verses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-11 rounded-xl"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </header>

      {/* Content */}
      <main className="px-4 py-6 space-y-4">
        {filteredVerses.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">No verses found</p>
          </div>
        ) : (
          filteredVerses.map((verse) => (
            <VerseCard
              key={verse.id}
              reference={verse.reference}
              text={verse.text}
              isSaved={savedVerses.includes(verse.id)}
              onSave={() => toggleSave(verse.id)}
              onShare={() => {
                if (navigator.share) {
                  navigator.share({
                    title: verse.reference,
                    text: `"${verse.text}" - ${verse.reference}`,
                  })
                }
              }}
              onPlay={() => {
                // In production, implement text-to-speech
                const utterance = new SpeechSynthesisUtterance(`${verse.text}. ${verse.reference}`)
                speechSynthesis.speak(utterance)
              }}
            />
          ))
        )}
      </main>
    </div>
  )
}
