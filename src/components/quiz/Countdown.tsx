'use client'

import { useEffect, useState } from 'react'

interface CountdownProps {
  targetDate: Date
}

function pad(n: number) {
  return String(n).padStart(2, '0')
}

export function Countdown({ targetDate }: CountdownProps) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const diff = Math.max(0, targetDate.getTime() - now.getTime())
  const totalSeconds = Math.floor(diff / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return (
    <div className="font-mono text-3xl sm:text-4xl tracking-wider tabular-nums text-white">
      <span>{days}</span>
      <span className="opacity-60 mx-1">天</span>
      <span>{pad(hours)}</span>
      <span className="opacity-60">:</span>
      <span>{pad(minutes)}</span>
      <span className="opacity-60">:</span>
      <span>{pad(seconds)}</span>
    </div>
  )
}
