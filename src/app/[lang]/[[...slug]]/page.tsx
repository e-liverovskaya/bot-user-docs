import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/notebook/page'
import { TOCPopover, TOCProvider } from 'fumadocs-ui/layouts/notebook/page/slots/toc'
import { findNeighbour } from 'fumadocs-core/page-tree'
import { source } from '@/lib/source'
import { OG_IMAGE, SITE, absoluteUrl, localeAlternates } from '@/constants/site'
import { lastModified } from '@/lib/content-dates'
import { PageNav } from '@/components/layout/page-nav'
import { TableOfContents } from '@/components/layout/toc/table-of-contents'
import { TocScrollToTop } from '@/components/layout/toc/scroll-to-top'
import { DocsPageContainer } from '@/components/layout/page-container'
import { getMDXComponents } from '../../../../mdx-components'

interface PageProps {
  params: Promise<{ lang: string; slug?: string[] }>
}

export default async function Page({ params }: PageProps) {
  const { lang, slug } = await params
  const page = source.getPage(slug, lang)
  if (!page) notFound()

  const MDX = page.data.body
  const neighbours = findNeighbour(source.pageTree[lang], page.url)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageJsonLd(lang, slug, page.data, lastModified(page.path))),
        }}
      />
      <DocsPage
        footer={{ enabled: false }}
        slots={{
          container: DocsPageContainer,
          toc: { main: TableOfContents, popover: TOCPopover, provider: TOCProvider },
        }}
        tableOfContent={{
          footer: page.data.toc.length > 0 ? <TocScrollToTop /> : undefined,
          single: true,
        }}
        toc={page.data.toc}
      >
        <DocsTitle>{page.data.title}</DocsTitle>
        <DocsDescription>{page.data.description}</DocsDescription>
        <DocsBody>
          <MDX components={getMDXComponents()} />
          <PageNav lang={lang} next={neighbours.next} previous={neighbours.previous} />
        </DocsBody>
      </DocsPage>
    </>
  )
}

export function generateStaticParams() {
  return source.generateParams()
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, slug } = await params
  const page = source.getPage(slug, lang)
  if (!page) notFound()

  const path = pagePath(slug)
  const { description, title } = page.data
  const locale = SITE.locales.find((candidate) => candidate.code === lang) ?? SITE.locales[0]
  const modified = lastModified(page.path)

  return {
    alternates: { canonical: `/${lang}${path}`, languages: localeAlternates(path) },
    description,
    openGraph: {
      description,
      images: [OG_IMAGE],
      locale: locale.og,
      ...(modified ? { modifiedTime: modified } : {}),
      siteName: SITE.name,
      title,
      type: 'article',
      url: `/${lang}${path}`,
    },
    title,
    twitter: { card: 'summary_large_image', description, images: [OG_IMAGE.url], title },
  }
}

function pagePath(slug?: string[]): string {
  return slug?.length ? `/${slug.join('/')}/` : '/'
}

function pageJsonLd(
  lang: string,
  slug: string[] | undefined,
  page: PageData,
  modified: string | null,
) {
  const url = absoluteUrl(`/${lang}${pagePath(slug)}`)
  const home = absoluteUrl(`/${lang}/`)

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        ...(modified ? { dateModified: modified } : {}),
        description: page.description,
        headline: page.title,
        inLanguage: lang,
        isPartOf: { '@id': `${SITE.url}/#website` },
        mainEntityOfPage: url,
        publisher: { '@id': `${SITE.organization.url}/#organization` },
        url,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', item: home, name: SITE.name, position: 1 },
          { '@type': 'ListItem', name: page.title, position: 2 },
        ],
      },
    ],
  }
}

interface PageData {
  description?: string
  title: string
}
