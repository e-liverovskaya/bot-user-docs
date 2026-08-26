'use client'

import type { ReactNode } from 'react'
import * as Primitive from 'fumadocs-core/toc'
import { TOCScrollArea, useTOCItems } from 'fumadocs-ui/components/toc'
import { useTranslations } from '@fuma-translate/react'

import { cn } from '@/lib/utils'

function indentOf(depth: number) {
  if (depth <= 2) return 0
  if (depth === 3) return 12
  return 24
}

export interface TableOfContentsProps {
  footer?: ReactNode
  header?: ReactNode
}

export function TableOfContents({ footer, header }: TableOfContentsProps) {
  const t = useTranslations({ note: 'table of contents' })
  const items = useTOCItems()

  if (items.length === 0 && !footer && !header) {
    return <div className="hidden xl:layout:[--fd-toc-width:268px]" id="nd-toc-placeholder" />
  }

  return (
    <div
      className="sticky top-(--fd-docs-row-3) [grid-area:toc] flex h-[calc(var(--fd-docs-height)-var(--fd-docs-row-3))] w-(--fd-toc-width) flex-col pt-12 pe-4 pb-2 max-xl:hidden xl:layout:[--fd-toc-width:268px]"
      id="nd-toc"
    >
      {header}
      <p
        className="text-fd-muted-foreground text-[0.6875rem] font-medium tracking-[0.08em] uppercase"
        id="toc-title"
      >
        {t('On this page')}
      </p>

      <TOCScrollArea>
        <div className="flex flex-col">
          {items.map((item) => (
            <Primitive.TOCItem
              className={cn(
                'text-fd-muted-foreground hover:text-fd-foreground data-[active=true]:text-fd-primary',
                'scroll-m-6 py-[0.3125rem] text-[0.8125rem] leading-[1.45] wrap-anywhere',
                'transition-colors duration-150 data-[active=true]:font-medium',
              )}
              href={item.url}
              key={item.url}
              style={{ paddingInlineStart: indentOf(item.depth) }}
            >
              {item.title}
            </Primitive.TOCItem>
          ))}
        </div>
      </TOCScrollArea>

      {footer}
    </div>
  )
}
