'use client'

import { useState } from 'react'
import { Bookmark, Heart, Trash2, Share2 } from 'lucide-react'
import { VerseCard } from '@/components/praywise/verse-card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const savedVerses = [
  {
    id: 1,
    reference: 'Philippians 4:6-7',
    text: 'Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.',
    savedAt: '2 days ago',
  },
  {
    id: 2,
    reference: 'Isaiah 41:10',
    text: 'So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you.',
    savedAt: '3 days ago',
  },
  {
    id: 3,
    reference: 'Psalm 23:4',
    text: 'Even though I walk through the darkest valley, I will fear no evil, for you are with me.',
    savedAt: '1 week ago',
  },
]

const savedPrayers = [
  {
    id: 1,
    title: 'Morning Prayer for Peace',
    excerpt: 'Lord, as I begin this day, I ask for Your peace to fill my heart...',
    savedAt: 'Yesterday',
  },
  {
    id: 2,
    title: 'Prayer for Strength',
    excerpt: 'Heavenly Father, I come before You feeling weak and weary...',
    savedAt: '4 days ago',
  },
]

export default function SavedPage() {
  const [verses, setVerses] = useState(savedVerses)
  const [prayers, setPrayers] = useState(savedPrayers)

  const removeVerse = (id: number) => {
    setVerses((prev) => prev.filter((v) => v.id !== id))
  }

  const removePrayer = (id: number) => {
    setPrayers((prev) => prev.filter((p) => p.id !== id))
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-border/50 px-4 py-4">
        <h1 className="text-xl font-bold text-foreground">Saved</h1>
        <p className="text-sm text-muted-foreground">Your bookmarked verses and prayers</p>
      </header>

      {/* Content */}
      <main className="px-4 py-6">
        <Tabs defaultValue="verses" className="w-full">
          <TabsList className="w-full mb-6 rounded-xl bg-muted p-1">
            <TabsTrigger value="verses" className="flex-1 rounded-lg">
              <Bookmark className="w-4 h-4 mr-2" />
              Verses
            </TabsTrigger>
            <TabsTrigger value="prayers" className="flex-1 rounded-lg">
              <Heart className="w-4 h-4 mr-2" />
              Prayers
            </TabsTrigger>
          </TabsList>

          <TabsContent value="verses" className="space-y-4">
            {verses.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <Bookmark className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">No Saved Verses</h3>
                <p className="text-sm text-muted-foreground">
                  Verses you bookmark will appear here
                </p>
              </div>
            ) : (
              verses.map((verse) => (
                <div key={verse.id} className="relative">
                  <VerseCard
                    reference={verse.reference}
                    text={verse.text}
                    isSaved={true}
                    onSave={() => removeVerse(verse.id)}
                    onShare={() => {
                      if (navigator.share) {
                        navigator.share({
                          title: verse.reference,
                          text: `"${verse.text}" - ${verse.reference}`,
                        })
                      }
                    }}
                  />
                  <p className="text-xs text-muted-foreground mt-2 ml-4">
                    Saved {verse.savedAt}
                  </p>
                </div>
              ))
            )}
          </TabsContent>

          <TabsContent value="prayers" className="space-y-4">
            {prayers.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">No Saved Prayers</h3>
                <p className="text-sm text-muted-foreground">
                  Prayers you save will appear here
                </p>
              </div>
            ) : (
              prayers.map((prayer) => (
                <div
                  key={prayer.id}
                  className="p-4 rounded-xl bg-card border border-border/50"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{prayer.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                        {prayer.excerpt}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        Saved {prayer.savedAt}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => {
                          if (navigator.share) {
                            navigator.share({
                              title: prayer.title,
                              text: prayer.excerpt,
                            })
                          }
                        }}
                        className="p-2 rounded-full hover:bg-muted transition-colors"
                      >
                        <Share2 className="w-4 h-4 text-muted-foreground" />
                      </button>
                      <button
                        onClick={() => removePrayer(prayer.id)}
                        className="p-2 rounded-full hover:bg-muted transition-colors"
                      >
                        <Trash2 className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
