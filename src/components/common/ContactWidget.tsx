'use client'

import React, { useState } from 'react'
import { MessageCircle, Phone, Mail, X } from 'lucide-react'
import { SITE_EMAIL, SITE_PHONE, SITE_WHATSAPP_NUMBER } from '@/lib/constants'

export function ContactWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const ariaExpanded = isOpen ? 'true' : 'false'

  return (
    <div className="contact-widget-zone fixed z-40 flex flex-col items-end gap-3">
      {/* Panel with contact options */}
      {isOpen && (
        <div
          className="contact-widget-panel rounded-2xl border border-gray-200 dark:border-slate-600 bg-white/95 dark:bg-slate-800/95 shadow-xl backdrop-blur-sm p-4 w-64 max-w-[calc(100vw-3rem)]"
          role="dialog"
          aria-label="Contact options"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="font-semibold text-gray-900 dark:text-gray-100">Contact</span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="min-w-[2.75rem] min-h-[2.75rem] flex items-center justify-center rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700 hover:text-gray-700 dark:hover:text-gray-200 touch-manipulation -mr-1"
              aria-label="Close contact options"
            >
              <X size={20} />
            </button>
          </div>
          <div className="space-y-2">
            <a
              href={`tel:${SITE_PHONE.replace(/\s/g, '')}`}
              className="flex items-center gap-3 w-full px-3 py-3 min-h-[2.75rem] rounded-xl text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/40 hover:text-blue-700 dark:hover:text-blue-300 transition-colors touch-manipulation"
            >
              <span className="flex items-center justify-center w-9 h-9 rounded-full bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 flex-shrink-0">
                <Phone size={18} />
              </span>
              <span className="text-sm font-medium">Call</span>
              <span className="text-xs text-gray-500 dark:text-gray-400 ml-auto">+91 7016132920</span>
            </a>
            <a
              href={`https://wa.me/${SITE_WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 w-full px-3 py-3 min-h-[2.75rem] rounded-xl text-gray-700 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-green-900/40 hover:text-green-700 dark:hover:text-green-300 transition-colors touch-manipulation"
            >
              <span className="flex items-center justify-center w-9 h-9 rounded-full bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 flex-shrink-0">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </span>
              <span className="text-sm font-medium">WhatsApp</span>
            </a>
            <a
              href={`mailto:${SITE_EMAIL}`}
              className="flex items-center gap-3 w-full px-3 py-3 min-h-[2.75rem] rounded-xl text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/40 hover:text-blue-700 dark:hover:text-blue-300 transition-colors touch-manipulation"
            >
              <span className="flex items-center justify-center w-9 h-9 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 flex-shrink-0">
                <Mail size={18} />
              </span>
              <span className="text-sm font-medium">Outlook</span>
              <span className="text-xs text-gray-500 dark:text-gray-400 truncate ml-auto max-w-[100px]" title={SITE_EMAIL}>
                {SITE_EMAIL}
              </span>
            </a>
          </div>
        </div>
      )}

      {/* Toggle button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="contact-widget-btn flex items-center justify-center w-14 h-14 min-w-[3.5rem] min-h-[3.5rem] rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 transition-all duration-300 touch-manipulation active:scale-95"
        aria-label={isOpen ? 'Close contact options' : 'Open contact options'}
        {...(ariaExpanded === 'true' ? { 'aria-expanded': 'true' as const } : { 'aria-expanded': 'false' as const })}
      >
        <MessageCircle size={24} />
      </button>
    </div>
  )
}
