import { i18n } from '@/lib/i18n'

const ORIGIN = process.env.NEXT_PUBLIC_SITE_ORIGIN ?? 'https://fkviking.github.io'
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '/bot-user-docs'
const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'https://vikingtrade.pro'

export interface SiteLocale {
  code: string
  hreflang: string
  name: string
  og: string
}

export const SITE = {
  basePath: BASE_PATH,

  description: 'User guides and help documentation for the Viking Robot platform.',

  locales: [
    { code: 'ru', hreflang: 'ru', name: 'Русский', og: 'ru_RU' },
    { code: 'en', hreflang: 'en', name: 'English', og: 'en_US' },
  ] as SiteLocale[],

  name: 'Viking Robot Docs',

  organization: {
    logo: `${APP_URL}/android-chrome-512x512.png`,
    name: 'Viking Trade',
    url: APP_URL,
  },

  origin: ORIGIN,

  title: 'Viking Robot Documentation',

  url: `${ORIGIN}${BASE_PATH}`,
} as const

export const OG_IMAGE = {
  alt: `${SITE.name} — ${SITE.title}`,
  height: 630,
  url: `${SITE.url}/og-image.png`,
  width: 1200,
} as const

export function absoluteUrl(path: string): string {
  return `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`
}

export function withBasePath(path: string): string {
  return `${SITE.basePath}${path.startsWith('/') ? path : `/${path}`}`
}

export function localeAlternates(path: string): Record<string, string> {
  const entries = SITE.locales.map((locale) => [locale.hreflang, `/${locale.code}${path}`])

  return Object.fromEntries([...entries, ['x-default', `/${i18n.defaultLanguage}${path}`]])
}
