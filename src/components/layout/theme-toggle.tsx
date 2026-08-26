'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useTranslations } from '@fuma-translate/react'
import { flushSync } from 'react-dom'

import { animateThemeChange } from '@/lib/theme-transition'
import { cn } from '@/lib/utils'

export interface ThemeToggleProps {
  className?: string
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const t = useTranslations()
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = resolvedTheme === 'dark'

  return (
    <button
      aria-label={t('Toggle theme', { note: 'aria-label' })}
      className={cn(
        'text-fd-muted-foreground hover:bg-fd-accent hover:text-fd-accent-foreground inline-flex size-9 shrink-0 items-center justify-center rounded-full transition-colors',
        className,
      )}
      onClick={() => {
        void animateThemeChange(() => {
          flushSync(() => setTheme(isDark ? 'light' : 'dark'))
        })
      }}
      type="button"
    >
      {mounted ? (
        isDark ? (
          <Moon className="size-4.5" />
        ) : (
          <Sun className="size-4.5" />
        )
      ) : (
        <span className="size-4.5" />
      )}
    </button>
  )
}
