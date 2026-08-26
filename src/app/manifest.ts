import type { MetadataRoute } from 'next'

import { SITE, withBasePath } from '@/constants/site'

export const revalidate = false

export default function manifest(): MetadataRoute.Manifest {
  return {
    background_color: '#0f141b',
    categories: ['finance', 'business'],
    description: SITE.description,
    dir: 'ltr',
    display: 'standalone',
    icons: [
      { purpose: 'any', sizes: 'any', src: withBasePath('/icon.svg'), type: 'image/svg+xml' },
      { purpose: 'any', sizes: '180x180', src: withBasePath('/apple-icon.png'), type: 'image/png' },
    ],
    id: `${SITE.basePath}/ru/`,
    lang: 'ru',
    launch_handler: { client_mode: 'navigate-existing' },
    name: SITE.name,
    related_applications: [
      { id: `${SITE.origin}/`, platform: 'webapp', url: `${SITE.origin}/site.webmanifest` },
    ],
    scope: `${SITE.basePath}/`,
    short_name: 'Viking Robot Docs',
    start_url: `${SITE.basePath}/ru/`,
    theme_color: '#0f141b',
  }
}
