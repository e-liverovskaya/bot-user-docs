import type { MetadataRoute } from 'next'

import { absoluteUrl } from '@/constants/site'

export const revalidate = false

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      allow: '/',
      userAgent: '*',
    },
    sitemap: absoluteUrl('/sitemap.xml'),
  }
}
