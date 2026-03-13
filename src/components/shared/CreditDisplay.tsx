'use client'

import { useState } from 'react'
import Link from 'next/link'

export function CreditDisplay() {
  const [balance] = useState<number | null>(150)

  if (balance === null) return null

  return (
    <Link
      href="/pricing"
      className="inline-flex items-center gap-1 text-sm font-medium transition-colors hover:opacity-80"
    >
      <span>◆</span>
      <span className={balance < 50 ? 'text-brand-accent' : ''}>
        {balance}
      </span>
      <span>积分</span>
    </Link>
  )
}
