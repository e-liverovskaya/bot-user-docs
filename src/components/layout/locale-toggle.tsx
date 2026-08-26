'use client'

import { Languages } from 'lucide-react'
import { useTranslations } from '@fuma-translate/react'
import { useI18n } from 'fumadocs-ui/contexts/i18n'

import { cn } from '@/lib/utils'

export interface LocaleToggleProps {
  className?: string
}

export function LocaleToggle({ className }: LocaleToggleProps) {
  const t = useTranslations()
  const { locale, locales, onChange } = useI18n()

  if (!locales || locales.length < 2) return null

  const current = locales.findIndex((item) => item.locale === locale)
  const next = locales[(current + 1) % locales.length]

  return (
    <button
      aria-label={t('Switch to {language}', {
        note: 'aria-label',
        variables: { language: next.name },
      })}
      className={cn(
        'text-fd-muted-foreground hover:bg-fd-accent hover:text-fd-accent-foreground inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full ps-2.5 pe-3 transition-colors',
        className,
      )}
      onClick={() => onChange?.(next.locale)}
      type="button"
    >
      <Languages aria-hidden="true" className="size-4.5 shrink-0" />
      <span className="text-xs font-semibold tracking-wide uppercase">
        {locales[current]?.locale ?? locale}
      </span>
    </button>
  )
}
