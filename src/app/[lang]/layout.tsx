import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { DocsLayout } from 'fumadocs-ui/layouts/notebook'
import { source } from '@/lib/source'
import { OG_IMAGE, SITE, localeAlternates, withBasePath } from '@/constants/site'
import { Wordmark } from '@/components/brand/wordmark'
import { DocsHeader } from '@/components/layout/docs-header'

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { color: '#f7f9fb', media: '(prefers-color-scheme: light)' },
    { color: '#0f141b', media: '(prefers-color-scheme: dark)' },
  ],
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  const locale = SITE.locales.find((candidate) => candidate.code === lang) ?? SITE.locales[0]

  return {
    alternates: {
      canonical: `/${lang}/`,
      languages: localeAlternates('/'),
    },
    applicationName: SITE.name,
    authors: [{ name: SITE.organization.name }],
    creator: SITE.organization.name,
    description: SITE.description,
    formatDetection: { address: false, email: false, telephone: false },
    metadataBase: new URL(SITE.url),
    icons: {
      apple: [{ sizes: '180x180', type: 'image/png', url: withBasePath('/apple-icon.png') }],
      icon: [{ sizes: 'any', type: 'image/svg+xml', url: withBasePath('/icon.svg') }],
    },
    openGraph: {
      alternateLocale: SITE.locales.filter((it) => it !== locale).map((it) => it.og),
      description: SITE.description,
      images: [OG_IMAGE],
      locale: locale.og,
      siteName: SITE.name,
      title: SITE.title,
      type: 'website',
      url: `/${lang}/`,
    },
    publisher: SITE.organization.name,
    robots: {
      follow: true,
      googleBot: { follow: true, index: true, 'max-image-preview': 'large', 'max-snippet': -1 },
      index: true,
    },
    title: { default: SITE.title, template: `%s — ${SITE.name}` },
    twitter: {
      card: 'summary_large_image',
      description: SITE.description,
      images: [OG_IMAGE.url],
      title: SITE.title,
    },
  }
}

export default async function Layout({
  params,
  children,
}: {
  params: Promise<{ lang: string }>
  children: ReactNode
}) {
  const { lang } = await params

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd(lang)) }}
      />
      <DocsLayout
        nav={{ mode: 'top', title: <Wordmark />, url: `/${lang}` }}
        sidebar={{ collapsible: false }}
        slots={{ header: DocsHeader }}
        tree={source.pageTree[lang]}
      >
        {children}
      </DocsLayout>
    </>
  )
}

function siteJsonLd(lang: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@id': `${SITE.organization.url}/#organization`,
        '@type': 'Organization',
        logo: {
          '@type': 'ImageObject',
          height: 512,
          url: SITE.organization.logo,
          width: 512,
        },
        name: SITE.organization.name,
        url: SITE.organization.url,
      },
      {
        '@id': `${SITE.url}/#website`,
        '@type': 'WebSite',
        description: SITE.description,
        inLanguage: SITE.locales.map((locale) => locale.hreflang),
        name: SITE.name,
        publisher: { '@id': `${SITE.organization.url}/#organization` },
        url: `${SITE.url}/${lang}/`,
      },
    ],
  }
}
