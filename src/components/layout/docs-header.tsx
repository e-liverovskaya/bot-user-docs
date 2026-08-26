'use client'

import { Sidebar } from 'lucide-react'
import { useNotebookLayout } from 'fumadocs-ui/layouts/notebook'

import { LocaleToggle } from '@/components/layout/locale-toggle'
import { ThemeToggle } from '@/components/layout/theme-toggle'
import { cn } from '@/lib/utils'

export function DocsHeader() {
  const { slots, isNavTransparent } = useNotebookLayout()
  const { open } = slots.sidebar?.useSidebar?.() ?? {}

  return (
    <header
      className="sticky top-(--fd-docs-row-1) z-10 flex flex-col backdrop-blur-sm transition-colors [grid-area:header] layout:[--fd-header-height:--spacing(14)] data-[transparent=false]:bg-fd-background/80"
      data-transparent={isNavTransparent && !open}
      id="nd-subnav"
    >
      <div
        className="relative flex h-14 items-center gap-2 border-b px-4 md:px-6"
        data-header-body=""
      >
        {slots.navTitle && <slots.navTitle className="inline-flex items-center" />}

        <div className="ms-auto flex items-center gap-1.5 md:gap-2">
          {slots.searchTrigger && (
            <slots.searchTrigger.full
              className="rounded-full ps-4 max-md:hidden md:w-52 lg:w-64"
              hideIfDisabled
            />
          )}

          <LocaleToggle />

          <ThemeToggle />

          <div className="flex items-center md:hidden">
            {slots.searchTrigger && (
              <slots.searchTrigger.sm className="size-9 rounded-full" hideIfDisabled />
            )}
            {slots.sidebar && (
              <slots.sidebar.trigger
                className={cn(
                  'text-fd-muted-foreground hover:bg-fd-accent hover:text-fd-accent-foreground -me-1.5 inline-flex size-9 items-center justify-center rounded-full transition-colors',
                )}
              >
                <Sidebar className="size-4.5" />
              </slots.sidebar.trigger>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
