'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react'

export interface HistoryItem {
  id: string
  date: string
  output: string
  inputData: Record<string, string>
}

interface ExecutionHistoryProps {
  items: HistoryItem[]
  onRerun: (inputData: Record<string, string>) => void
  isPro?: boolean
}

export function ExecutionHistory({ items, onRerun, isPro = false }: ExecutionHistoryProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  if (items.length === 0) return null

  return (
    <div className="mt-8">
      <h3 className="mb-3 text-sm font-medium text-brand-text-secondary">历史记录</h3>

      <div className="space-y-2">
        {items.map((item) => {
          const isOpen = expandedId === item.id
          return (
            <div
              key={item.id}
              className="rounded-xl border border-brand-border bg-brand-surface"
            >
              <div className="flex items-center gap-3 px-4 py-3">
                <span className="flex-1 text-sm text-brand-text-secondary">
                  {item.date}
                </span>
                <button
                  onClick={() => setExpandedId(isOpen ? null : item.id)}
                  className="inline-flex items-center gap-1 text-sm text-brand-accent transition-colors hover:opacity-80"
                >
                  查看
                  {isOpen ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  onClick={() => onRerun(item.inputData)}
                  className="inline-flex items-center gap-1 text-sm text-brand-text-tertiary transition-colors hover:text-brand-text"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  重新生成
                </button>
              </div>

              {isOpen && (
                <div className="border-t border-brand-border-subtle px-4 py-3">
                  <div className="max-h-48 overflow-y-auto whitespace-pre-wrap text-sm leading-relaxed text-brand-text-secondary">
                    {item.output}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {!isPro && (
        <p className="mt-3 text-center text-xs text-brand-text-muted">
          仅显示最近 5 条 · Pro 用户查看全部历史
        </p>
      )}
    </div>
  )
}
