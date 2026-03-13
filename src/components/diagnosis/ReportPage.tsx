'use client'

import { useState, useCallback } from 'react'
import type { DiagnosisResult } from '@/types'
import { WorkflowCard } from './WorkflowCard'
import { LoginPromptBar } from './LoginPromptBar'
import { track } from '@/lib/analytics'

interface ReportPageProps {
  result: DiagnosisResult
  anonymousSessionId?: string
  onLogin?: () => void
}

export function ReportPage({ result, anonymousSessionId, onLogin }: ReportPageProps) {
  const [trialOutputs, setTrialOutputs] = useState<Record<number, string>>({})
  const [trialLoading, setTrialLoading] = useState<Record<number, boolean>>({})
  const hasAnyTrial = Object.keys(trialOutputs).length > 0

  const handleTrial = useCallback(
    async (workflowIdx: number, input: string) => {
      const workflow = result.workflows[workflowIdx]
      if (!workflow) return

      setTrialLoading((prev) => ({ ...prev, [workflowIdx]: true }))

      try {
        const res = await fetch('/api/diagnosis/trial', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            workflowConfig: workflow.config,
            inputs: { [workflow.config.ui.inputs[0]?.key ?? 'context']: input },
            anonymousSessionId: anonymousSessionId ?? '',
          }),
        })

        if (!res.ok) {
          setTrialOutputs((prev) => ({
            ...prev,
            [workflowIdx]: '抱歉，试用次数已用完。登录后可继续使用。',
          }))
          return
        }

        const data = await res.json()
        setTrialOutputs((prev) => ({ ...prev, [workflowIdx]: data.output }))
        track('diagnosis_trial_complete', { workflow: workflow.name })
      } catch {
        setTrialOutputs((prev) => ({
          ...prev,
          [workflowIdx]: '网络错误，请稍后重试。',
        }))
      } finally {
        setTrialLoading((prev) => ({ ...prev, [workflowIdx]: false }))
      }
    },
    [result.workflows, anonymousSessionId],
  )

  const handleLogin = () => {
    track('diagnosis_login_complete')
    onLogin?.()
  }

  return (
    <div className="animate-fadeIn">
      <div className="text-center mb-10">
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-brand-text mb-3">
          你的 AI 效率诊断
        </h1>
        <div className="inline-flex items-baseline gap-1">
          <span className="font-display text-5xl sm:text-6xl font-bold text-brand-accent">
            {result.hoursSavedPerWeek}
          </span>
          <span className="text-brand-text-secondary text-lg">小时/周</span>
        </div>
        <p className="text-brand-text-secondary mt-2">预计每周可节省的时间</p>
      </div>

      <div className="space-y-4 mb-6">
        {result.workflows.map((workflow, idx) => (
          <WorkflowCard
            key={idx}
            workflow={workflow}
            index={idx}
            trialOutput={trialOutputs[idx]}
            trialLoading={trialLoading[idx]}
            onTrial={handleTrial}
          />
        ))}
      </div>

      {result.additionalOpportunities > 0 && (
        <div className="text-center py-6 rounded-2xl border border-dashed border-brand-text-muted">
          <p className="text-brand-text-secondary text-sm">
            另外还有{' '}
            <span className="font-semibold text-brand-text">
              {result.additionalOpportunities} 个
            </span>{' '}
            可优化环节
          </p>
          <p className="text-brand-text-tertiary text-xs mt-1">
            登录后解锁完整诊断报告
          </p>
        </div>
      )}

      <LoginPromptBar
        visible={hasAnyTrial}
        onLogin={handleLogin}
        onDismiss={() => {}}
      />
    </div>
  )
}
