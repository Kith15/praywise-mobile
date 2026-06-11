'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, Heart, BookOpen, MessageCircle, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

const slides = [
  {
    icon: Heart,
    title: 'Share Your Heart',
    description: 'Express your emotions, struggles, and fears in a safe, judgment-free space. Whatever you are feeling, you are not alone.',
    color: 'from-pink-500/20 to-rose-500/20',
  },
  {
    icon: BookOpen,
    title: 'Scripture-Based Guidance',
    description: 'Receive personalized Bible verses and spiritual wisdom that speak directly to your situation and bring comfort to your soul.',
    color: 'from-primary/20 to-blue-500/20',
  },
  {
    icon: MessageCircle,
    title: 'AI Counsellor',
    description: 'Our compassionate AI provides thoughtful, faith-based responses with prayers, encouragement, and reflection prompts.',
    color: 'from-emerald-500/20 to-teal-500/20',
  },
  {
    icon: Sparkles,
    title: 'Grow Spiritually',
    description: 'Track your emotional journey, build healthy habits, and deepen your relationship with God through daily reflection.',
    color: 'from-accent/20 to-amber-500/20',
  },
]

export default function OnboardingPage() {
  const router = useRouter()
  const [currentSlide, setCurrentSlide] = useState(0)

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1)
    } else {
      router.push('/auth/login')
    }
  }

  const handleSkip = () => {
    router.push('/auth/login')
  }

  const slide = slides[currentSlide]
  const Icon = slide.icon

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Skip button */}
      <div className="flex justify-end p-4">
        <Button variant="ghost" onClick={handleSkip} className="text-muted-foreground">
          Skip
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center text-center max-w-sm"
          >
            {/* Icon */}
            <div className={`w-32 h-32 rounded-3xl bg-gradient-to-br ${slide.color} flex items-center justify-center mb-8 shadow-lg`}>
              <Icon className="w-16 h-16 text-foreground/80" strokeWidth={1.5} />
            </div>

            {/* Title */}
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              {slide.title}
            </h2>

            {/* Description */}
            <p className="text-muted-foreground leading-relaxed">
              {slide.description}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Pagination dots */}
        <div className="flex items-center gap-2 mt-12">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`transition-all duration-300 rounded-full ${
                index === currentSlide
                  ? 'w-8 h-2 bg-primary'
                  : 'w-2 h-2 bg-muted-foreground/30 hover:bg-muted-foreground/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Bottom action */}
      <div className="p-6 safe-area-bottom">
        <Button
          onClick={handleNext}
          className="w-full h-14 rounded-2xl text-lg font-semibold bg-primary hover:bg-primary/90 shadow-lg"
        >
          {currentSlide < slides.length - 1 ? (
            <>
              Continue
              <ChevronRight className="ml-2 h-5 w-5" />
            </>
          ) : (
            'Get Started'
          )}
        </Button>
      </div>
    </div>
  )
}
