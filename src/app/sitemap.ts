import type { MetadataRoute } from 'next'

import { SITE, absoluteUrl } from '@/constants/site'
import { lastModified } from '@/lib/content-dates'
import { i18n } from '@/lib/i18n'
import { source } from '@/lib/source'

export const revalidate = false

export default function sitemap(): MetadataRoute.Sitemap {
  return SITE.locales.flatMap((locale) =>
    source.getPages(locale.code).map((page) => {
      const path = withTrailingSlash(stripLocale(page.url))
      const modified = lastModified(page.path)

      return {
        alternates: {
          languages: Object.fromEntries([
            ...SITE.locales.map((it) => [it.hreflang, absoluteUrl(`/${it.code}${path}`)]),
            ['x-default', absoluteUrl(`/${i18n.defaultLanguage}${path}`)],
          ]),
        },
        ...(modified ? { lastModified: modified } : {}),
        priority: path === '/' ? 1 : 0.8,
        url: absoluteUrl(`/${locale.code}${path}`),
      }
    }),
  )
}

function stripLocale(url: string): string {
  const segments = url.split('/').filter(Boolean)

  return `/${segments.slice(1).join('/')}`
}

function withTrailingSlash(path: string): string {
  return path.endsWith('/') ? path : `${path}/`
}
