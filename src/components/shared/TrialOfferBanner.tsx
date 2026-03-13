'use client'

import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { TrialCountdown, useTrialCountdown } from './TrialCountdown'

const DISMISS_KEY = 'trial_banner_dismissed'

interface TrialOfferBannerProps {
  className?: string
}

export function TrialOfferBanner({ className = '' }: TrialOfferBannerProps) {
  const [dismissed, setDismissed] = useState(true)
  const { remaining } = useTrialCountdown()

  useEffect(() => {
    setDismissed(sessionStorage.getItem(DISMISS_KEY) === '1')
  }, [])

  if (dismissed || remaining === null || remaining <= 0) return null

  const handleDismiss = () => {
    sessionStorage.setItem(DISMISS_KEY, '1')
    setDismissed(true)
  }

  return (
    <div
      className={`relative flex flex-col items-center gap-3 rounded-2xl bg-brand-accent/10 border border-brand-accent/20 px-4 py-4 sm:flex-row sm:justify-between ${className}`}
    >
      <div className="flex flex-col items-center gap-1 sm:flex-row sm:gap-3">
        <span className="text-sm font-medium text-brand-text">
          新用户专属：Pro 会员限时 ¥69/首月（原价 ¥99）
        </span>
        <TrialCountdown className="text-brand-accent" />
      </div>

      <div className="flex items-center gap-2">
        <Button variant="accent" size="sm" href="/pricing">
          立即解锁
        </Button>
        <button
          onClick={handleDismiss}
          className="rounded-lg p-1 text-brand-text-tertiary hover:bg-brand-elevated hover:text-brand-text transition-colors"
          aria-label="关闭"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
