import type { HTMLAttributes } from 'react'

import { SITE } from '@/constants/site'
import { cn } from '@/lib/utils'

export type WordmarkProps = HTMLAttributes<HTMLSpanElement>

export function Wordmark({ className, ...props }: WordmarkProps) {
  return (
    <span
      className={cn(
        'text-fd-foreground flex h-8 shrink-0 items-center text-base font-semibold tracking-tight select-none',
        className,
      )}
      {...props}
    >
      {SITE.name}
    </span>
  )
}
