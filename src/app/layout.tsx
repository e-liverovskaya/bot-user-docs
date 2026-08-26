'use client'

import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { RootProvider } from 'fumadocs-ui/provider/next'
import { provider, toLocale } from '@/lib/i18n'
import { barlow } from '@/lib/fonts'
import { withBasePath } from '@/constants/site'
import './global.css'

export default function RootLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const locale = toLocale(pathname.split('/')[1])

  return (
    <html className={barlow.variable} lang={locale} suppressHydrationWarning>
      <body>
        <RootProvider
          i18n={provider(locale)}
          search={{ options: { type: 'static', api: withBasePath('/static.json') } }}
        >
          {children}
        </RootProvider>
      </body>
    </html>
  )
}
