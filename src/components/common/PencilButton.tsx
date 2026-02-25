'use client'

import React from 'react'
import { cn } from '@/lib/utils'

const pencilColors = {
  yellow: {
    body: 'bg-[#fef3b8] dark:bg-amber-800',
    bodyBorder: 'border-[#fde68a] dark:border-amber-700',
    label: 'bg-white/95 dark:bg-slate-800 dark:text-gray-100',
  },
  blue: {
    body: 'bg-[#bae6fd] dark:bg-slate-700',
    bodyBorder: 'border-[#7dd3fc] dark:border-slate-600',
    label: 'bg-white/95 dark:bg-slate-800 dark:text-gray-100',
  },
  red: {
    body: 'bg-[#fecaca] dark:bg-red-900',
    bodyBorder: 'border-[#fca5a5] dark:border-red-800',
    label: 'bg-white/95 dark:bg-slate-800 dark:text-gray-100',
  },
  lavender: {
    body: 'bg-[#e9d5ff] dark:bg-violet-900',
    bodyBorder: 'border-[#ddd6fe] dark:border-violet-800',
    label: 'bg-white/95 dark:bg-slate-800 dark:text-gray-100',
  },
} as const

type PencilColor = keyof typeof pencilColors

export interface PencilButtonProps {
  children: React.ReactNode
  color?: PencilColor
  className?: string
  /** Use as link: pass href. Otherwise used as button with onClick. */
  href?: string
  download?: string
  target?: string
  rel?: string
  onClick?: () => void
  type?: 'button' | 'submit'
}

export function PencilButton({
  children,
  color = 'yellow',
  className,
  href,
  download,
  target,
  rel,
  onClick,
  type = 'button',
}: PencilButtonProps) {
  const colors = pencilColors[color]
  const content = (
    <>
      {/* Eraser */}
      <span
        className="pencil-eraser shrink-0 rounded-l-full border border-[#f5d0c5] bg-[#fce4dc] dark:border-rose-800 dark:bg-rose-900/90"
        aria-hidden
      />
      {/* Ferrule: two bands */}
      <span className="pencil-ferrule shrink-0" aria-hidden>
        <span className="pencil-ferrule-inner" />
      </span>
      {/* Body with white label */}
      <span
        className={cn(
          'pencil-body min-w-0 flex-1 border-y border-[#333]/8 dark:border-white/10 flex items-center justify-center py-1 px-2',
          colors.body,
          colors.bodyBorder
        )}
        aria-hidden
      >
        <span
          className={cn(
            'pencil-label rounded-md border border-[#333]/6 dark:border-white/10 px-3 py-2 sm:py-1.5 flex items-center justify-center gap-2 min-h-[2.5rem] sm:min-h-[1.75rem] w-full max-w-[90%] text-sm whitespace-nowrap',
            colors.label
          )}
        >
          {children}
        </span>
      </span>
      {/* Pencil tip: wood only (no lead) */}
      <span className="pencil-tip shrink-0 flex items-stretch border-y border-[#333]/8 dark:border-white/10" aria-hidden>
        <svg
          className="pencil-tip-svg h-full w-full flex-shrink-0 block"
          viewBox="0 0 18 36"
          fill="none"
          preserveAspectRatio="none"
        >
          {/* Wood – tapered to a point; dark mode uses darker wood via CSS */}
          <path className="pencil-tip-wood" d="M 0 0 L 0 36 L 18 18 Z" fill="currentColor" />
        </svg>
      </span>
    </>
  )

  const shared = cn(
    'pencil-button inline-flex items-stretch overflow-visible rounded-l-full text-gray-800 dark:text-gray-100 font-semibold no-underline cursor-pointer touch-manipulation min-h-[2.75rem] sm:min-h-[2.5rem] py-1 transition-transform hover:scale-[1.02] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1 dark:ring-offset-slate-900',
    className
  )

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={target}
        rel={rel}
        className={shared}
      >
        {content}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={shared}>
      {content}
    </button>
  )
}
