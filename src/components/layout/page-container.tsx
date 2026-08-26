'use client'

import type { ComponentProps } from 'react'
import { useDocsPage } from 'fumadocs-ui/layouts/notebook/page'
import { cn } from '@/lib/utils'

export function DocsPageContainer({ className, children, ...props }: ComponentProps<'article'>) {
  const { full } = useDocsPage()

  return (
    <main
      data-full={full}
      id="nd-page"
      {...props}
      className={cn(
        'flex flex-col [grid-area:main] px-4 py-6 gap-4 md:px-6 md:pt-8 xl:px-8 xl:pt-14 *:max-w-[900px]',
        full && '*:max-w-[1285px]',
        className
      )}
    >
      {children}
    </main>
  )
}
