'use client'

import { useState, useEffect } from 'react'

const TRIAL_DURATION_MS = 72 * 60 * 60 * 1000

function formatCountdown(ms: number): string {
  if (ms <= 0) return '00:00:00'
  const hours = Math.floor(ms / 3_600_000)
  const minutes = Math.floor((ms % 3_600_000) / 60_000)
  const seconds = Math.floor((ms % 60_000) / 1_000)
  return [hours, minutes, seconds]
    .map((n) => String(n).padStart(2, '0'))
    .join(':')
}

export function useTrialCountdown() {
  const [remaining, setRemaining] = useState<number | null>(null)

  useEffect(() => {
    const raw = localStorage.getItem('first_trial_at')
    if (!raw) {
      setRemaining(null)
      return
    }

    const deadline = new Date(raw).getTime() + TRIAL_DURATION_MS

    function tick() {
      const diff = deadline - Date.now()
      setRemaining(diff > 0 ? diff : 0)
    }

    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return {
    remaining,
    expired: remaining !== null && remaining <= 0,
    formatted: remaining !== null ? formatCountdown(remaining) : null,
  }
}

export function TrialCountdown({ className = '' }: { className?: string }) {
  const { formatted, remaining } = useTrialCountdown()

  if (remaining === null) return null

  return (
    <span
      className={`font-mono text-sm tabular-nums ${
        remaining <= 3_600_000 ? 'text-brand-danger' : 'text-brand-text'
      } ${className}`}
    >
      {formatted}
    </span>
  )
}
