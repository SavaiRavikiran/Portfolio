'use client'

import { useEffect } from 'react'

// Trigger when element has scrolled up ~1 viewport into view (top 55% of screen)
const ROOT_MARGIN = '0px 0px -45% 0px'
const THRESHOLD = 0.12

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
