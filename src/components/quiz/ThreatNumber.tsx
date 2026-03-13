'use client'

import { useEffect, useRef, useState } from 'react'

interface ThreatNumberProps {
  target: number
  duration?: number
  className?: string
}

export function ThreatNumber({ target, duration = 2000, className = '' }: ThreatNumberProps) {
  const [display, setDisplay] = useState(0)
  const rafRef = useRef<number>(0)
  const startRef = useRef<number>(0)

  useEffect(() => {
    startRef.current = performance.now()

    const animate = (now: number) => {
      const elapsed = now - startRef.current
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * target))

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate)
      }
    }

    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [target, duration])

  return (
    <span className={`font-mono tabular-nums ${className}`}>
      {display}%
    </span>
  )
}
