'use client'

import { useEffect } from 'react'

const ROOT_MARGIN_DESKTOP = '0px 0px -80px 0px'
const ROOT_MARGIN_MOBILE = '0px 0px -40px 0px' // trigger a bit earlier on small screens
const THRESHOLD = 0.08

function getRootMargin() {
  if (typeof window === 'undefined') return ROOT_MARGIN_DESKTOP
  return window.innerWidth < 768 ? ROOT_MARGIN_MOBILE : ROOT_MARGIN_DESKTOP
}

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
      { rootMargin: getRootMargin(), threshold: THRESHOLD }
    )

    elements.forEach((el) => observer.observe(el))
    return () => elements.forEach((el) => observer.unobserve(el))
  }, [])
}
