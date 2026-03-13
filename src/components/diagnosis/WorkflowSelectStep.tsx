'use client'

import { useState, useMemo } from 'react'
import { WORKFLOW_TEMPLATES, DEFAULT_TEMPLATES, type WorkflowTemplate } from '@/data/workflow-templates'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { track } from '@/lib/analytics'

interface WorkflowSelectStepProps {
  jobTitle: string
  quizHours?: Record<string, number>
  onContinue: (selected: Array<{ name: string; timePerWeekHours: number }>) => void
  onBack: () => void
}

export function WorkflowSelectStep({
  jobTitle,
  quizHours,
  onContinue,
  onBack,
}: WorkflowSelectStepProps) {
  const templates = useMemo(() => {
    return WORKFLOW_TEMPLATES[jobTitle] ?? DEFAULT_TEMPLATES
  }, [jobTitle])

  const defaultSelected = useMemo(() => {
    if (!quizHours) return new Set<string>()
    const sorted = templates
      .filter((t) => quizHours[t.name] !== undefined)
      .sort((a, b) => (quizHours[b.name] ?? 0) - (quizHours[a.name] ?? 0))
    return new Set(sorted.slice(0, 2).map((t) => t.name))
  }, [templates, quizHours])

  const [selected, setSelected] = useState<Set<string>>(defaultSelected)
  const [customName, setCustomName] = useState('')
  const [showCustom, setShowCustom] = useState(false)

  const toggle = (name: string) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(name)) {
        next.delete(name)
      } else if (next.size < 3) {
        next.add(name)
      }
      return next
    })
  }

  const handleContinue = () => {
    const items = Array.from(selected).map((name) => {
      const tpl = templates.find((t) => t.name === name)
      const hours = quizHours?.[name] ?? tpl?.defaultHoursPerWeek ?? 4
      return { name, timePerWeekHours: hours }
    })
    track('diagnosis_workflow_select', { count: items.length, jobTitle })
    onContinue(items)
  }

  const addCustom = () => {
    const trimmed = customName.trim()
    if (!trimmed || selected.size >= 3) return
    setSelected((prev) => new Set(prev).add(trimmed))
    setCustomName('')
    setShowCustom(false)
  }

  return (
    <div className="animate-fadeIn">
      <button
        onClick={onBack}
        className="mb-6 text-brand-text-secondary hover:text-brand-text transition-colors text-sm"
      >
        ← 返回
      </button>

      <p className="text-brand-accent text-sm font-medium mb-1">{jobTitle}</p>
      <h1 className="font-display text-2xl sm:text-3xl font-semibold text-brand-text mb-2">
        选择你最想优化的工作流
      </h1>
      <p className="text-brand-text-secondary mb-6 text-sm">
        选 1-3 个最耗时的日常任务，我们帮你量身定制 AI 方案
      </p>

      <div className="space-y-2 mb-4">
        {templates.map((tpl) => {
          const isSelected = selected.has(tpl.name)
          const hours = quizHours?.[tpl.name]
          return (
            <label
              key={tpl.name}
              className={[
                'flex items-center gap-3 rounded-xl border p-4 cursor-pointer transition-all',
                isSelected
                  ? 'border-brand-border-active bg-brand-elevated'
                  : 'border-brand-border bg-brand-surface hover:border-brand-text-muted',
                selected.size >= 3 && !isSelected ? 'opacity-50 cursor-not-allowed' : '',
              ].join(' ')}
            >
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => toggle(tpl.name)}
                disabled={selected.size >= 3 && !isSelected}
                className="sr-only"
              />
              <div
                className={[
                  'flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors',
                  isSelected
                    ? 'bg-brand-inverted border-brand-inverted'
                    : 'border-brand-text-muted',
                ].join(' ')}
              >
                {isSelected && (
                  <svg className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-brand-text font-medium">{tpl.name}</span>
                {hours !== undefined && (
                  <span className="text-brand-text-tertiary text-xs ml-2">
                    ~{hours}h/周
                  </span>
                )}
              </div>
            </label>
          )
        })}

        {Array.from(selected)
          .filter((name) => !templates.find((t) => t.name === name))
          .map((name) => (
            <label
              key={name}
              className="flex items-center gap-3 rounded-xl border border-brand-border-active bg-brand-elevated p-4 cursor-pointer"
            >
              <input
                type="checkbox"
                checked
                onChange={() => toggle(name)}
                className="sr-only"
              />
              <div className="flex-shrink-0 w-5 h-5 rounded border-2 bg-brand-inverted border-brand-inverted flex items-center justify-center">
                <svg className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="text-brand-text font-medium">{name}</span>
            </label>
          ))}

        {!showCustom ? (
          <button
            onClick={() => setShowCustom(true)}
            className="w-full text-left rounded-xl border border-dashed border-brand-text-muted p-4 text-brand-text-secondary hover:border-brand-text-tertiary transition-colors text-sm"
          >
            + 其他（自行填写）
          </button>
        ) : (
          <div className="flex gap-2">
            <input
              type="text"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              placeholder="输入自定义工作流名称"
              className="flex-1 px-4 py-3 rounded-xl border border-brand-border bg-brand-surface text-brand-text placeholder:text-brand-text-placeholder focus:outline-none focus:border-brand-border-active transition-colors text-sm"
              onKeyDown={(e) => e.key === 'Enter' && addCustom()}
              autoFocus
            />
            <Button size="sm" onClick={addCustom} disabled={!customName.trim() || selected.size >= 3}>
              添加
            </Button>
          </div>
        )}
      </div>

      <p className="text-brand-text-tertiary text-xs mb-4">
        已选 {selected.size}/3
      </p>

      <Button
        size="lg"
        className="w-full"
        onClick={handleContinue}
        disabled={selected.size === 0}
      >
        继续
      </Button>
    </div>
  )
}
