'use client'

import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslations } from '@fuma-translate/react'

export function TocScrollToTop() {
  const t = useTranslations({ note: 'table of contents' })
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 200)

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      aria-hidden={!visible}
      className="text-fd-muted-foreground hover:text-fd-foreground mt-2 inline-flex items-center gap-2 text-sm transition-opacity duration-150 ease-out data-[visible=false]:pointer-events-none data-[visible=false]:opacity-0"
      data-visible={visible}
      tabIndex={visible ? 0 : -1}
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <ArrowUp className="size-4" />
      {t('Scroll to top')}
    </button>
  )
}
