'use client'

import { useEffect } from 'react'

// Trigger when element is just entering view from bottom (top ~85% of screen) so next section appears sooner
const ROOT_MARGIN = '0px 0px -15% 0px'
const THRESHOLD = 0.05

export function useScrollAnimations() {
  useEffect(() => {
    const elements = document.querySelectorAll('.animate-on-scroll')
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            const staggerItems = entry.target.querySelectorAll('.stagger-item')
            staggerItems.forEach((el, i) => {
              ;(el as HTMLElement).style.transitionDelay = `${i * 60}ms`
            })
          }
        })
      },
      { rootMargin: ROOT_MARGIN, threshold: THRESHOLD }
    )

    elements.forEach((el) => observer.observe(el))
    return () => elements.forEach((el) => observer.unobserve(el))
  }, [])
}
