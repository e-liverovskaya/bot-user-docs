import type { Metadata } from 'next'

import { SITE, withBasePath } from '@/constants/site'
import { i18n } from '@/lib/i18n'

const TARGET = withBasePath(`/${i18n.defaultLanguage}/`)

export const metadata: Metadata = {
  alternates: { canonical: `/${i18n.defaultLanguage}/` },
  robots: { follow: true, index: false },
  title: SITE.title,
}

/**
 * The site root. A static export has no server to answer with a 307, so the
 * hop to the default locale is a plain meta refresh that works without JS.
 */
export default function RootPage() {
  return (
    <>
      <meta content={`0; url=${TARGET}`} httpEquiv="refresh" />
      <a href={TARGET}>{SITE.title}</a>
    </>
  )
}
