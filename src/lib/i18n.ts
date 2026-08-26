import { defineI18n } from 'fumadocs-core/i18n'
import { defineI18nUI } from 'fumadocs-ui/i18n'

import { TRANSLATIONS } from './translations'

export const i18n = defineI18n({
  languages: ['ru', 'en'],
  defaultLanguage: 'ru',
  hideLocale: 'never',
  parser: 'dir',
})

export const { provider } = defineI18nUI(i18n, TRANSLATIONS)

export function isLocale(value: string | undefined): value is Locale {
  return value !== undefined && (i18n.languages as readonly string[]).includes(value)
}

export function toLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : (i18n.defaultLanguage as Locale)
}

export type Locale = (typeof i18n.languages)[number]

export function getTranslations(lang: string) {
  const translations: Record<string, string> = TRANSLATIONS[toLocale(lang)]

  return function t(text: string, { note }: { note?: string } = {}): string {
    return translations[note ? `${text}(${note})` : text] ?? text
  }
}
