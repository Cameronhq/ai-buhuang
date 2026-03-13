'use client'

import { Button } from '@/components/ui/Button'

const POPULAR_CHIPS = ['竞品分析', '周报生成', '会议纪要'] as const

interface EmptyStateProps {
  onChipClick?: (name: string) => void
}

export function EmptyState({ onChipClick }: EmptyStateProps) {
  return (
    <div className="flex flex-1 items-center justify-center px-6 py-20">
      <div className="max-w-md text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-brand-elevated">
          <span className="text-3xl">📂</span>
        </div>

        <h2 className="mb-3 text-xl font-semibold">你还没有任何 Workflow</h2>
        <p className="mb-8 text-brand-text-secondary leading-relaxed">
          Workflow 是你的专属 AI 工作助手。完成诊断后，系统会根据你的工作场景自动生成可直接执行的 AI 工作流。
        </p>

        <Button href="/diagnosis" size="lg" className="w-full">
          开始诊断，5分钟生成我的 Workflow →
        </Button>

        <div className="mt-10">
          <p className="mb-3 text-sm text-brand-text-tertiary">或者先试用热门工具</p>
          <div className="flex flex-wrap justify-center gap-2">
            {POPULAR_CHIPS.map((name) => (
              <button
                key={name}
                onClick={() => onChipClick?.(name)}
                className="rounded-full border border-brand-border px-4 py-1.5 text-sm text-brand-text-secondary transition-colors hover:bg-brand-elevated hover:text-brand-text"
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
