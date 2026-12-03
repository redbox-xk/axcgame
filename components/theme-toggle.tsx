'use client'

import { Sun, Moon, Monitor } from 'lucide-react'
import { useEffect, useState } from 'react'

interface ThemeContextType {
  theme: string
  resolvedTheme: 'light' | 'dark'
  setTheme: (theme: string) => void
}

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const [theme, setThemeState] = useState<string>('system')
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('dark')

  useEffect(() => {
    setMounted(true)
    
    // Get saved theme from localStorage
    const savedTheme = localStorage.getItem('theme') || 'system'
    setThemeState(savedTheme)

    // Detect system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const resolved = savedTheme === 'system' ? (prefersDark ? 'dark' : 'light') : (savedTheme as 'light' | 'dark')
    setResolvedTheme(resolved)
  }, [])

  const setTheme = (newTheme: string) => {
    setThemeState(newTheme)
    localStorage.setItem('theme', newTheme)
    
    let finalTheme: 'light' | 'dark'
    if (newTheme === 'system') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      finalTheme = prefersDark ? 'dark' : 'light'
    } else {
      finalTheme = newTheme as 'light' | 'dark'
    }

    setResolvedTheme(finalTheme)
    if (finalTheme === 'dark') {
      document.documentElement.classList.add('dark')
      document.documentElement.classList.remove('light')
    } else {
      document.documentElement.classList.add('light')
      document.documentElement.classList.remove('dark')
    }
  }

  if (!mounted) {
    return null
  }

  return (
    <div className="flex items-center gap-2 bg-secondary/50 rounded-lg p-1">
      <button
        onClick={() => setTheme('light')}
        className={`p-2 rounded-md transition-all ${
          theme === 'light'
            ? 'bg-primary text-primary-foreground shadow-lg'
            : 'text-muted-foreground hover:text-foreground'
        }`}
        title="Light mode"
      >
        <Sun className="w-4 h-4" />
      </button>
      <button
        onClick={() => setTheme('dark')}
        className={`p-2 rounded-md transition-all ${
          theme === 'dark'
            ? 'bg-primary text-primary-foreground shadow-lg'
            : 'text-muted-foreground hover:text-foreground'
        }`}
        title="Dark mode"
      >
        <Moon className="w-4 h-4" />
      </button>
      <button
        onClick={() => setTheme('system')}
        className={`p-2 rounded-md transition-all ${
          theme === 'system'
            ? 'bg-primary text-primary-foreground shadow-lg'
            : 'text-muted-foreground hover:text-foreground'
        }`}
        title="System preference"
      >
        <Monitor className="w-4 h-4" />
      </button>
    </div>
  )
}
