'use client'

import { useState, useCallback } from 'react'
import type { WorkflowConfig, ModelTier } from '@/types'
import { CREDIT_COST } from '@/types'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { WorkflowInputForm } from './WorkflowInputForm'
import { OutputRenderer } from './OutputRenderer'
import { FeedbackBar } from './FeedbackBar'
import { ExecutionHistory, type HistoryItem } from './ExecutionHistory'
import { track } from '@/lib/analytics'
import { Shield, Loader2 } from 'lucide-react'

export interface WorkflowData {
  id: string
  name: string
  config: WorkflowConfig
  lastUsed?: string
  hoursSaved?: number
  history: HistoryItem[]
  defaultValues?: Record<string, string>
}

interface ExecutionAreaProps {
  workflow: WorkflowData
}

const TIER_LABELS: Record<ModelTier, string> = {
  simple: '快速执行',
  medium: '标准执行',
  complex: '深度执行',
  deep: '深度思考',
}

export function ExecutionArea({ workflow }: ExecutionAreaProps) {
  const [inputs, setInputs] = useState<Record<string, string>>(
    workflow.defaultValues ?? {},
  )
  const [isExecuting, setIsExecuting] = useState(false)
  const [output, setOutput] = useState('')
  const [executionId, setExecutionId] = useState<string | null>(null)
  const [history, setHistory] = useState<HistoryItem[]>(workflow.history)

  const tier = workflow.config.modelConfig.tier
  const cost = CREDIT_COST[tier]
  const isDeep = tier === 'deep'

  const execute = useCallback(async () => {
    track('workflow_execute_start', { workflowId: workflow.id, tier })
    setIsExecuting(true)
    setOutput('')
    setExecutionId(null)

    try {
      const idempotencyKey = crypto.randomUUID()
      const res = await fetch('/api/workspace/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          workflowId: workflow.id,
          inputs,
          idempotencyKey,
        }),
      })

      if (!res.ok) {
        const err = await res.json()
        setOutput(`执行失败: ${err.error ?? '未知错误'}`)
        track('workflow_execute_fail', { workflowId: workflow.id })
        return
      }

      const data = await res.json()
      setOutput(data.output)
      setExecutionId(data.executionId)

      setHistory((prev) => [
        {
          id: data.executionId,
          date: '刚刚',
          output: data.output,
          inputData: inputs,
        },
        ...prev.slice(0, 4),
      ])

      track('workflow_execute_complete', { workflowId: workflow.id, tier })
    } catch {
      setOutput('网络错误，请稍后重试')
      track('workflow_execute_fail', { workflowId: workflow.id })
    } finally {
      setIsExecuting(false)
    }
  }, [workflow.id, inputs, tier])

  const handleRerun = useCallback((inputData: Record<string, string>) => {
    setInputs(inputData)
    setOutput('')
    setExecutionId(null)
  }, [])

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6 md:px-8 md:py-8 pb-24 md:pb-8">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-2xl font-semibold">{workflow.name}</h1>
        <p className="mt-1 text-sm text-brand-text-tertiary">
          {workflow.lastUsed && `上次使用：${workflow.lastUsed}`}
          {workflow.lastUsed && workflow.hoursSaved != null && ' · '}
          {workflow.hoursSaved != null && `累计已省：约 ${workflow.hoursSaved} 小时`}
        </p>

        <div className="mt-6">
          <WorkflowInputForm
            fields={workflow.config.ui.inputs}
            defaultValues={workflow.defaultValues}
            values={inputs}
            onChange={setInputs}
          />
        </div>

        <div className="mt-6 flex items-center gap-3">
          <Button
            onClick={execute}
            loading={isExecuting}
            disabled={isExecuting}
            size="lg"
            className="flex-1"
          >
            {isExecuting ? '执行中…' : `${TIER_LABELS[tier]}（${cost} 积分）`}
          </Button>
          <Badge variant="medium">{tier}</Badge>
        </div>

        {isDeep && isExecuting && (
          <div className="mt-4 flex items-start gap-2 rounded-xl bg-brand-elevated p-4">
            <Shield className="mt-0.5 h-4 w-4 shrink-0 text-brand-info" />
            <div>
              <p className="text-sm font-medium">深度思考模式</p>
              <p className="mt-0.5 text-xs text-brand-text-secondary">
                正在深度分析你的输入，这可能需要 30-60 秒。结果会更加精准和详细。
              </p>
              <div className="mt-3 flex items-center gap-2">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-brand-accent" />
                <span className="text-xs text-brand-text-tertiary">分析中…</span>
              </div>
            </div>
          </div>
        )}

        {(output || isExecuting) && (
          <div className="mt-6">
            <OutputRenderer
              format={workflow.config.ui.outputFormat}
              content={output}
              isStreaming={isExecuting}
            />
          </div>
        )}

        {executionId && !isExecuting && (
          <FeedbackBar executionId={executionId} />
        )}

        <ExecutionHistory items={history} onRerun={handleRerun} />
      </div>
    </div>
  )
}
