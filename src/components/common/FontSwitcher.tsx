'use client'

import React, { useState, useEffect } from 'react'
import { Type } from 'lucide-react'

const FONT_STORAGE_KEY = 'site-font'
export type SiteFont = 'default' | 'consolas'

function getStoredFont(): SiteFont {
  if (typeof window === 'undefined') return 'default'
  const stored = localStorage.getItem(FONT_STORAGE_KEY)
  if (stored === 'consolas' || stored === 'default') return stored
  return 'default'
}

function applyFont(font: SiteFont) {
  document.documentElement.setAttribute('data-font', font)
  localStorage.setItem(FONT_STORAGE_KEY, font)
}

export function FontSwitcher() {
  const [mounted, setMounted] = useState(false)
  const [font, setFont] = useState<SiteFont>('default')

  useEffect(() => {
    setFont(getStoredFont())
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    applyFont(font)
  }, [mounted, font])

  const cycleFont = () => {
    const next: SiteFont = font === 'default' ? 'consolas' : 'default'
    setFont(next)
    applyFont(next)
  }

  const label = mounted ? (font === 'consolas' ? 'Consolas' : 'Default') : 'Font'

  return (
    <button
      type="button"
      onClick={cycleFont}
      className="flex items-center justify-center gap-1.5 min-w-[3rem] min-h-[3rem] px-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-100 dark:hover:bg-gray-700/80 transition-colors touch-manipulation active:opacity-90"
      aria-label={mounted ? `Font: ${label}. Click to switch to ${font === 'consolas' ? 'Default' : 'Consolas'}.` : 'Change font'}
      title={mounted ? `Font: ${label}. Click to switch.` : undefined}
    >
      <Type size={20} aria-hidden className="flex-shrink-0" />
      <span className="text-sm font-medium hidden sm:inline">{label}</span>
    </button>
  )
}
