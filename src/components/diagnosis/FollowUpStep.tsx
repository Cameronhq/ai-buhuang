'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { track } from '@/lib/analytics'

interface WorkflowFollowUp {
  name: string
  timePerWeekHours: number
  inputFormat: string
  outputFormat: string
  painPoint: string
}

interface FollowUpStepProps {
  workflows: Array<{ name: string; timePerWeekHours: number }>
  onComplete: (data: WorkflowFollowUp[]) => void
  onBack: () => void
}

const INPUT_OPTIONS = [
  { value: '口头/即时消息', label: '口头沟通 / IM消息' },
  { value: '文档/邮件', label: '文档 / 邮件' },
  { value: '数据/表格', label: '数据表格 / 数据库' },
  { value: '混合来源', label: '多种来源混合' },
]

const OUTPUT_OPTIONS = [
  { value: '文档/报告', label: '文档 / 报告' },
  { value: '数据/表格', label: '数据表格 / 图表' },
  { value: '演示文稿', label: '演示文稿 / PPT' },
  { value: '代码/配置', label: '代码 / 配置文件' },
  { value: '沟通内容', label: '邮件 / 消息 / 话术' },
]

const PAIN_OPTIONS = [
  { value: '信息收集整理', label: '信息收集和整理' },
  { value: '内容撰写创作', label: '内容撰写 / 创作' },
  { value: '数据处理分析', label: '数据处理和分析' },
  { value: '反复修改迭代', label: '反复修改和迭代' },
]

export function FollowUpStep({ workflows, onComplete, onBack }: FollowUpStepProps) {
  const [currentIdx, setCurrentIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<number, Partial<WorkflowFollowUp>>>({})

  const current = workflows[currentIdx]
  const currentAnswers = answers[currentIdx] ?? {}
  const isCurrentComplete =
    !!currentAnswers.inputFormat &&
    !!currentAnswers.outputFormat &&
    !!currentAnswers.painPoint
  const isLast = currentIdx === workflows.length - 1

  const setAnswer = (field: 'inputFormat' | 'outputFormat' | 'painPoint', value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentIdx]: { ...prev[currentIdx], [field]: value },
    }))
  }

  const handleNext = () => {
    if (isLast) {
      const result: WorkflowFollowUp[] = workflows.map((w, i) => ({
        name: w.name,
        timePerWeekHours: w.timePerWeekHours,
        inputFormat: answers[i]?.inputFormat ?? '',
        outputFormat: answers[i]?.outputFormat ?? '',
        painPoint: answers[i]?.painPoint ?? '',
      }))
      track('diagnosis_followup_complete', { workflowCount: result.length })
      onComplete(result)
    } else {
      setCurrentIdx((i) => i + 1)
    }
  }

  return (
    <div className="animate-fadeIn">
      <button
        onClick={() => (currentIdx > 0 ? setCurrentIdx((i) => i - 1) : onBack())}
        className="mb-6 text-brand-text-secondary hover:text-brand-text transition-colors text-sm"
      >
        ← {currentIdx > 0 ? '上一个' : '返回'}
      </button>

      <div className="flex items-center gap-2 mb-1">
        {workflows.map((_, i) => (
          <div
            key={i}
            className={[
              'h-1 flex-1 rounded-full transition-colors',
              i <= currentIdx ? 'bg-brand-inverted' : 'bg-brand-elevated',
            ].join(' ')}
          />
        ))}
      </div>
      <p className="text-brand-text-tertiary text-xs mb-6">
        {currentIdx + 1} / {workflows.length}
      </p>

      <h2 className="font-display text-xl sm:text-2xl font-semibold text-brand-text mb-6">
        {current.name}
      </h2>

      <div className="space-y-6">
        <QuestionGroup
          question="你通常从哪里拿到原始信息？"
          options={INPUT_OPTIONS}
          value={currentAnswers.inputFormat}
          onChange={(v) => setAnswer('inputFormat', v)}
        />

        <QuestionGroup
          question="最终要交付什么？"
          options={OUTPUT_OPTIONS}
          value={currentAnswers.outputFormat}
          onChange={(v) => setAnswer('outputFormat', v)}
        />

        <QuestionGroup
          question="现在最耗时的步骤是？"
          options={PAIN_OPTIONS}
          value={currentAnswers.painPoint}
          onChange={(v) => setAnswer('painPoint', v)}
        />
      </div>

      <Button
        size="lg"
        className="w-full mt-8"
        onClick={handleNext}
        disabled={!isCurrentComplete}
      >
        {isLast ? '完成' : '下一个'}
      </Button>
    </div>
  )
}

function QuestionGroup({
  question,
  options,
  value,
  onChange,
}: {
  question: string
  options: Array<{ value: string; label: string }>
  value?: string
  onChange: (v: string) => void
}) {
  return (
    <div>
      <p className="text-brand-text font-medium mb-3 text-sm">{question}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {options.map((opt) => (
          <label
            key={opt.value}
            className={[
              'flex items-center gap-3 rounded-xl border p-3 cursor-pointer transition-all text-sm',
              value === opt.value
                ? 'border-brand-border-active bg-brand-elevated'
                : 'border-brand-border bg-brand-surface hover:border-brand-text-muted',
            ].join(' ')}
          >
            <input
              type="radio"
              name={question}
              value={opt.value}
              checked={value === opt.value}
              onChange={() => onChange(opt.value)}
              className="sr-only"
            />
            <div
              className={[
                'flex-shrink-0 w-4 h-4 rounded-full border-2 transition-colors',
                value === opt.value
                  ? 'border-brand-inverted bg-brand-inverted'
                  : 'border-brand-text-muted',
              ].join(' ')}
            >
              {value === opt.value && (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                </div>
              )}
            </div>
            <span className="text-brand-text">{opt.label}</span>
          </label>
        ))}
      </div>
    </div>
  )
}
