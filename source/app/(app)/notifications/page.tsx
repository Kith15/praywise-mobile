'use client'

import { useState } from 'react'
import { Bell, Settings, Check, Clock } from 'lucide-react'
import { NotificationCard } from '@/components/praywise/notification-card'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'

const notifications = [
  {
    id: 1,
    title: 'Just Checking In',
    message: 'How are you feeling today? Take a moment to reflect and pray.',
    time: '2 hours ago',
    read: false,
  },
  {
    id: 2,
    title: 'Daily Verse',
    message: '"The Lord is my shepherd; I shall not want." - Psalm 23:1',
    time: '6 hours ago',
    read: false,
  },
  {
    id: 3,
    title: 'Prayer Reminder',
    message: 'Take a moment to breathe and connect with God. He is always with you.',
    time: 'Yesterday',
    read: true,
  },
  {
    id: 4,
    title: 'Remember',
    message: 'God is with you through every storm. Cast your anxieties on Him.',
    time: '2 days ago',
    read: true,
  },
]

const reminderSettings = [
  { id: 'morning', label: 'Morning Prayer', description: 'Daily at 7:00 AM', enabled: true },
  { id: 'checkin', label: 'Mood Check-in', description: 'Daily at 12:00 PM', enabled: true },
  { id: 'evening', label: 'Evening Reflection', description: 'Daily at 8:00 PM', enabled: false },
  { id: 'verse', label: 'Daily Verse', description: 'Daily at 9:00 AM', enabled: true },
]

export default function NotificationsPage() {
  const [notifs, setNotifs] = useState(notifications)
  const [settings, setSettings] = useState(reminderSettings)
  const [showSettings, setShowSettings] = useState(false)

  const markAsRead = (id: number) => {
    setNotifs((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    )
  }

  const markAllAsRead = () => {
    setNotifs((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const toggleSetting = (id: string) => {
    setSettings((prev) =>
      prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s))
    )
  }

  if (showSettings) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-40 glass border-b border-border/50 px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setShowSettings(false)}
              className="text-primary font-medium"
            >
              ← Back
            </button>
            <h1 className="text-lg font-bold text-foreground">Notification Settings</h1>
            <div className="w-12" />
          </div>
        </header>

        <main className="px-4 py-6 space-y-4">
          <p className="text-sm text-muted-foreground mb-4">
            Choose when you would like to receive supportive reminders and spiritual encouragement.
          </p>

          {settings.map((setting) => (
            <div
              key={setting.id}
              className="flex items-center justify-between p-4 rounded-xl bg-card border border-border/50"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <Label className="font-medium">{setting.label}</Label>
                  <p className="text-sm text-muted-foreground">{setting.description}</p>
                </div>
              </div>
              <Switch
                checked={setting.enabled}
                onCheckedChange={() => toggleSetting(setting.id)}
              />
            </div>
          ))}
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-border/50 px-4 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-foreground">Notifications</h1>
          <div className="flex items-center gap-2">
            {notifs.some((n) => !n.read) && (
              <button
                onClick={markAllAsRead}
                className="p-2 rounded-full hover:bg-muted transition-colors"
                title="Mark all as read"
              >
                <Check className="w-5 h-5 text-muted-foreground" />
              </button>
            )}
            <button
              onClick={() => setShowSettings(true)}
              className="p-2 rounded-full hover:bg-muted transition-colors"
            >
              <Settings className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="px-4 py-6">
        {notifs.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Bell className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-semibold text-foreground mb-1">No Notifications</h3>
            <p className="text-sm text-muted-foreground">
              You are all caught up!
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifs.map((notif) => (
              <NotificationCard
                key={notif.id}
                title={notif.title}
                message={notif.message}
                time={notif.time}
                read={notif.read}
                onClick={() => markAsRead(notif.id)}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
