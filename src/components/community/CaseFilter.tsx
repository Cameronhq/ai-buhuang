'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback } from 'react'

interface CaseFilterProps {
  filters: string[]
}

export function CaseFilter({ filters }: CaseFilterProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const active = searchParams.get('filter') ?? '全部'

  const handleFilter = useCallback(
    (f: string) => {
      const params = new URLSearchParams(searchParams.toString())
      if (f === '全部') {
        params.delete('filter')
      } else {
        params.set('filter', f)
      }
      router.push(`?${params.toString()}`, { scroll: false })
    },
    [router, searchParams],
  )

  return (
    <div className="flex flex-wrap gap-2">
      {['全部', ...filters].map((f) => (
        <button
          key={f}
          onClick={() => handleFilter(f)}
          className={[
            'rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
            active === f
              ? 'bg-brand-inverted text-white'
              : 'bg-brand-elevated text-brand-text-secondary hover:bg-brand-border',
          ].join(' ')}
        >
          {f}
        </button>
      ))}
    </div>
  )
}
