'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  User,
  Settings,
  Moon,
  Sun,
  Bell,
  Shield,
  Heart,
  BookOpen,
  TrendingUp,
  LogOut,
  ChevronRight,
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { Switch } from '@/components/ui/switch'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

const stats = [
  { label: 'Days Praying', value: '14', icon: Heart },
  { label: 'Verses Saved', value: '23', icon: BookOpen },
  { label: 'Mood Entries', value: '12', icon: TrendingUp },
]

const menuItems = [
  { label: 'Notifications', icon: Bell, href: '/notifications' },
  { label: 'Privacy & Security', icon: Shield, href: '#' },
  { label: 'Help & Support', icon: Heart, href: '#' },
  { label: 'About PrayWise', icon: BookOpen, href: '#' },
]

export default function ProfilePage() {
  const router = useRouter()
  const { theme, setTheme } = useTheme()
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)

  const handleLogout = () => {
    // In production, implement actual logout
    router.push('/auth/login')
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-border/50 px-4 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-foreground">Profile</h1>
          <button className="p-2 rounded-full hover:bg-muted transition-colors">
            <Settings className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="px-4 py-6 space-y-6">
        {/* Profile Card */}
        <section className="flex items-center gap-4 p-5 rounded-2xl bg-card border border-border/50">
          <Avatar className="w-16 h-16">
            <AvatarImage src="/placeholder-user.jpg" alt="User" />
            <AvatarFallback className="bg-primary/10 text-primary text-lg">
              <User className="w-8 h-8" />
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-foreground">Blessed User</h2>
            <p className="text-sm text-muted-foreground">user@example.com</p>
            <button className="text-sm text-primary font-medium mt-1">
              Edit Profile
            </button>
          </div>
        </section>

        {/* Spiritual Growth Stats */}
        <section>
          <h3 className="font-semibold text-foreground mb-3">Spiritual Growth</h3>
          <div className="grid grid-cols-3 gap-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="p-4 rounded-xl bg-card border border-border/50 text-center"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Settings */}
        <section>
          <h3 className="font-semibold text-foreground mb-3">Settings</h3>
          <div className="space-y-2">
            {/* Dark Mode Toggle */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-card border border-border/50">
              <div className="flex items-center gap-3">
                {theme === 'dark' ? (
                  <Moon className="w-5 h-5 text-muted-foreground" />
                ) : (
                  <Sun className="w-5 h-5 text-muted-foreground" />
                )}
                <span className="font-medium text-foreground">Dark Mode</span>
              </div>
              <Switch
                checked={theme === 'dark'}
                onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
              />
            </div>

            {/* Notifications Toggle */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-card border border-border/50">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <span className="font-medium text-foreground">Notifications</span>
              </div>
              <Switch
                checked={notificationsEnabled}
                onCheckedChange={setNotificationsEnabled}
              />
            </div>

            {/* Menu Items */}
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => router.push(item.href)}
                className="w-full flex items-center justify-between p-4 rounded-xl bg-card border border-border/50 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5 text-muted-foreground" />
                  <span className="font-medium text-foreground">{item.label}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>
            ))}
          </div>
        </section>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 p-4 rounded-xl bg-destructive/10 text-destructive font-medium hover:bg-destructive/20 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>

        {/* Version */}
        <p className="text-center text-xs text-muted-foreground">
          PrayWise v1.0.0
        </p>
      </main>
    </div>
  )
}
