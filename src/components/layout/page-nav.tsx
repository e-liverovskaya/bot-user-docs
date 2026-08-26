import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import { getTranslations } from '@/lib/i18n'
import { cn } from '@/lib/utils'

interface Neighbour {
  name?: React.ReactNode
  url: string
}

export interface PageNavProps {
  lang: string
  next?: Neighbour
  previous?: Neighbour
}

const PILL = cn(
  'bg-fd-secondary text-fd-foreground inline-flex max-w-[18rem] items-center gap-2 rounded-xl',
  'px-4 py-2.5 text-sm font-medium transition-colors duration-150',
  'hover:bg-[color-mix(in_oklab,var(--color-fd-secondary)_82%,var(--color-fd-foreground))]',
)

export function PageNav({ lang, next, previous }: PageNavProps) {
  if (!next && !previous) return null

  const t = getTranslations(lang)

  return (
    <nav aria-label={t('Page navigation', { note: 'aria-label' })} className="not-prose mt-16 flex items-center justify-between gap-3">
      {previous ? (
        <Link className={PILL} href={previous.url} prefetch={false}>
          <ArrowLeft aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.75} />
          <span className="truncate">{previous.name}</span>
        </Link>
      ) : (
        <span />
      )}

      {next ? (
        <Link className={cn(PILL, 'ms-auto')} href={next.url} prefetch={false}>
          <span className="truncate">{next.name}</span>
          <ArrowRight aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.75} />
        </Link>
      ) : null}
    </nav>
  )
}
