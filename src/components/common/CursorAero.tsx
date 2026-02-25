'use client'

import { useEffect, useRef, useState } from 'react'

export function CursorAero() {
  const [position, setPosition] = useState({ x: -100, y: -100 })
  const [visible, setVisible] = useState(false)
  const [enabled, setEnabled] = useState(false)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    setEnabled(typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const handleMove = (e: MouseEvent) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(() => {
        setPosition({ x: e.clientX, y: e.clientY })
        if (!visible) setVisible(true)
        document.body.classList.add('cursor-aero-active')
      })
    }

    const handleLeave = () => {
      setVisible(false)
      document.body.classList.remove('cursor-aero-active')
    }

    document.addEventListener('mousemove', handleMove, { passive: true })
    document.addEventListener('mouseleave', handleLeave)
    return () => {
      document.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
      document.body.classList.remove('cursor-aero-active')
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      {/* Blue tint circle: only text inside this circle turns blue (mix-blend-mode) */}
      <div
        className={`cursor-aero-blue-spot pointer-events-none fixed z-[9998] ${visible ? 'cursor-aero-dot-visible' : ''}`}
        style={{ left: position.x, top: position.y }}
        aria-hidden
      />
      {/* Aero glass cursor dot */}
      <div
        className={`cursor-aero-dot pointer-events-none fixed z-[9999] mix-blend-normal ${visible ? 'cursor-aero-dot-visible' : ''}`}
        style={{ left: position.x, top: position.y }}
        aria-hidden
      />
    </>
  )
}
