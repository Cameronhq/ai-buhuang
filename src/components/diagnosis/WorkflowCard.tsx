'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import type { DiagnosisWorkflow } from '@/types'
import { track } from '@/lib/analytics'

interface WorkflowCardProps {
  workflow: DiagnosisWorkflow
  index: number
  trialOutput?: string
  onTrial: (workflowIdx: number, input: string) => void
  trialLoading?: boolean
}

export function WorkflowCard({
  workflow,
  index,
  trialOutput,
  onTrial,
  trialLoading,
}: WorkflowCardProps) {
  const [expanded, setExpanded] = useState(false)
  const [inputValue, setInputValue] = useState('')

  const firstInput = workflow.config.ui.inputs[0]

  const handleTrial = () => {
    track('diagnosis_trial_click', { workflow: workflow.name, index })
    onTrial(index, inputValue)
  }

  return (
    <Card className="overflow-hidden">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <h3 className="text-brand-text font-semibold text-lg">{workflow.name}</h3>
          <p className="text-brand-text-secondary text-sm mt-1">{workflow.description}</p>
        </div>
        <Badge variant="accent">
          省 {workflow.hoursPerWeek}h/周
        </Badge>
      </div>

      <div className="flex flex-wrap gap-2 mb-4 text-xs">
        {workflow.config.ui.inputs.map((input) => (
          <span
            key={input.key}
            className="px-2 py-1 rounded-md bg-brand-elevated text-brand-text-secondary"
          >
            {input.label}
          </span>
        ))}
        <span className="px-2 py-1 rounded-md bg-brand-elevated text-brand-text-secondary">
          输出: {workflow.config.ui.outputFormat}
        </span>
      </div>

      {!expanded && !trialOutput && (
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setExpanded(true)}
          className="w-full"
        >
          立刻试用一次 →
        </Button>
      )}

      {expanded && !trialOutput && (
        <div className="space-y-3 animate-fadeIn">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={firstInput?.placeholder ?? '请描述你的需求…'}
            rows={3}
            className="w-full px-4 py-3 rounded-xl border border-brand-border bg-brand-surface text-brand-text placeholder:text-brand-text-placeholder focus:outline-none focus:border-brand-border-active transition-colors text-sm resize-none"
          />
          <Button
            size="sm"
            className="w-full"
            onClick={handleTrial}
            loading={trialLoading}
            disabled={!inputValue.trim() || trialLoading}
          >
            生成试用结果
          </Button>
        </div>
      )}

      {trialOutput && (
        <div className="mt-3 animate-fadeIn">
          <div className="rounded-xl bg-brand-elevated p-4 text-sm text-brand-text leading-relaxed whitespace-pre-wrap">
            {trialOutput}
          </div>
        </div>
      )}
    </Card>
  )
}
