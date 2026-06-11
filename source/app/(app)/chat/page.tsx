'use client'

import { useState, useRef, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport } from 'ai'
import { ArrowUp, Mic, Loader2 } from 'lucide-react'
import { ChatBubble, TypingIndicator, VerseBubble, PrayerBubble } from '@/components/praywise/chat-bubble'
import { cn } from '@/lib/utils'

export default function ChatPage() {
  const searchParams = useSearchParams()
  const initialMessage = searchParams.get('message') || searchParams.get('emotion')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [input, setInput] = useState('')
  const [hasInitialized, setHasInitialized] = useState(false)

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: '/api/chat' }),
  })

  const isLoading = status === 'streaming' || status === 'submitted'

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Send initial message if provided
  useEffect(() => {
    if (initialMessage && !hasInitialized && messages.length === 0) {
      setHasInitialized(true)
      const emotionMessages: Record<string, string> = {
        anxiety: 'I am feeling anxious and overwhelmed. Can you help me find peace?',
        depression: 'I am struggling with feelings of depression and hopelessness.',
        fear: 'I am afraid and do not know how to overcome my fear.',
        loneliness: 'I feel so lonely and disconnected from everyone.',
        anger: 'I am struggling with anger and do not know how to let it go.',
        stress: 'I am under so much stress and it is affecting my life.',
        relationships: 'I am having relationship problems and need guidance.',
        motivation: 'I have lost my motivation and do not know how to find it again.',
        hope: 'I want to strengthen my hope and faith.',
      }
      const message = emotionMessages[initialMessage] || initialMessage
      sendMessage({ text: message })
    }
  }, [initialMessage, hasInitialized, messages.length, sendMessage])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return
    sendMessage({ text: input })
    setInput('')
  }

  // Extract text content from message parts
  const getMessageText = (message: typeof messages[0]): string => {
    if (!message.parts || !Array.isArray(message.parts)) return ''
    return message.parts
      .filter((p): p is { type: 'text'; text: string } => p.type === 'text')
      .map((p) => p.text)
      .join('')
  }

  // Parse message content for special formatting
  const renderMessageContent = (message: typeof messages[0]) => {
    const text = getMessageText(message)
    const isUser = message.role === 'user'
    
    if (isUser) {
      return <ChatBubble message={text} isUser={true} />
    }

    // Parse for Bible verses and prayers in AI responses
    const parts: JSX.Element[] = []
    let remainingText = text
    let keyIndex = 0

    // Simple pattern matching for verses (text in quotes followed by a reference)
    const versePattern = /"([^"]+)"\s*[-–]\s*([A-Za-z0-9\s:]+\d+:\d+(?:-\d+)?)/g
    const prayerPattern = /(?:Lord|God|Father|Jesus|Heavenly Father),[\s\S]*?Amen\.?/gi

    // Extract prayers first
    const prayers = text.match(prayerPattern) || []
    
    // For simplicity, render the full response as a chat bubble
    // In a production app, you would parse and render verses and prayers separately
    if (text) {
      parts.push(<ChatBubble key={keyIndex++} message={text} isUser={false} />)
    }

    return parts.length > 0 ? parts : <ChatBubble message={text} isUser={false} />
  }

  return (
    <div className="flex flex-col h-[calc(100vh-5rem)] bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-border/50 px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <svg className="w-5 h-5 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <div>
            <h1 className="font-semibold text-foreground">AI Counsellor</h1>
            <p className="text-xs text-muted-foreground">
              {isLoading ? 'Thinking...' : 'Online'}
            </p>
          </div>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center px-6">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4">
              <svg className="w-10 h-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-2">Share What&apos;s On Your Heart</h2>
            <p className="text-muted-foreground max-w-xs">
              I&apos;m here to listen with compassion and offer guidance through Scripture and prayer.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {['I feel anxious', 'I need peace', 'I am stressed'].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => {
                    setInput(suggestion)
                  }}
                  className="px-4 py-2 rounded-full bg-muted text-sm text-muted-foreground hover:bg-muted/80 transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-4">
          {messages.map((message) => (
            <div key={message.id}>
              {renderMessageContent(message)}
            </div>
          ))}
          {isLoading && messages.length > 0 && messages[messages.length - 1].role === 'user' && (
            <TypingIndicator />
          )}
        </div>
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="sticky bottom-0 glass border-t border-border/50 p-4 safe-area-bottom">
        <form onSubmit={handleSubmit} className="flex items-end gap-2">
          <div className="flex-1 relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleSubmit(e)
                }
              }}
              placeholder="Share what's on your heart..."
              rows={1}
              className={cn(
                'w-full resize-none rounded-2xl bg-card border border-border/50 px-4 py-3 pr-12',
                'text-foreground placeholder:text-muted-foreground',
                'focus:outline-none focus:ring-2 focus:ring-primary/50',
                'max-h-32 min-h-[48px]'
              )}
              style={{ height: 'auto', minHeight: '48px' }}
            />
            <button
              type="button"
              className="absolute right-12 bottom-3 p-1 rounded-full text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Voice input"
            >
              <Mic className="w-5 h-5" />
            </button>
          </div>
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className={cn(
              'p-3 rounded-full transition-all duration-200',
              input.trim() && !isLoading
                ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                : 'bg-muted text-muted-foreground'
            )}
            aria-label="Send message"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <ArrowUp className="w-5 h-5" />
            )}
          </button>
        </form>
      </div>
    </div>
  )
}
