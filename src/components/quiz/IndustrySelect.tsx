'use client'

import { useRouter } from 'next/navigation'
import { INDUSTRIES, type Industry } from '@/data/industries'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { track } from '@/lib/analytics'

interface IndustrySelectProps {
  onSelect: (industry: Industry) => void
}

export function IndustrySelect({ onSelect }: IndustrySelectProps) {
  const router = useRouter()

  const handleSelect = (industry: Industry) => {
    track('quiz_industry_select', { industry: industry.name })
    onSelect(industry)
  }

  return (
    <div className="animate-fadeIn">
      <button
        onClick={() => router.push('/')}
        className="mb-6 text-brand-text-secondary hover:text-brand-text transition-colors text-sm"
      >
        ← 返回首页
      </button>

      <h1 className="font-display text-2xl sm:text-3xl font-semibold text-brand-text mb-2">
        选择你的行业
      </h1>
      <p className="text-brand-text-secondary mb-8">
        我们会根据行业特征评估 AI 对你工作的影响
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {INDUSTRIES.map((industry) => (
          <Card
            key={industry.id}
            hover
            className="cursor-pointer text-center py-5 px-3 active:scale-[0.97] transition-transform"
          >
            <button
              onClick={() => handleSelect(industry)}
              className="w-full"
            >
              <div className="text-3xl mb-2">{industry.icon}</div>
              <div className="text-sm font-medium text-brand-text">
                {industry.name}
              </div>
            </button>
          </Card>
        ))}
      </div>
    </div>
  )
}
