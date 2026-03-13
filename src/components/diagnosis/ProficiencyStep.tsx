'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'

interface ProficiencyStepProps {
  onContinue: (
    proficiency: 'none' | 'basic' | 'intermediate' | 'advanced',
    tools: string[],
  ) => void
  onBack: () => void
}

const PROFICIENCY_OPTIONS = [
  { value: 'none' as const, label: '完全没用过', desc: '听说过 AI 但没实际使用' },
  { value: 'basic' as const, label: '偶尔用用', desc: '用过 ChatGPT 聊天或问问题' },
  { value: 'intermediate' as const, label: '经常使用', desc: '日常工作中会用 AI 辅助' },
  { value: 'advanced' as const, label: '深度用户', desc: '熟练使用多种 AI 工具提效' },
]

const TOOL_OPTIONS = [
  'ChatGPT/Claude',
  '飞书/钉钉 AI',
  'Notion AI',
  '其他',
  '都没在用',
]

export function ProficiencyStep({ onContinue, onBack }: ProficiencyStepProps) {
  const [proficiency, setProficiency] = useState<'none' | 'basic' | 'intermediate' | 'advanced' | null>(null)
  const [tools, setTools] = useState<Set<string>>(new Set())
  const [showQ2, setShowQ2] = useState(false)

  const toggleTool = (tool: string) => {
    setTools((prev) => {
      const next = new Set(prev)
      if (tool === '都没在用') {
        return next.has('都没在用') ? new Set() : new Set(['都没在用'])
      }
      next.delete('都没在用')
      if (next.has(tool)) {
        next.delete(tool)
      } else {
        next.add(tool)
      }
      return next
    })
  }

  const handleProficiencySelect = (val: typeof proficiency) => {
    setProficiency(val)
    setShowQ2(true)
  }

  const handleContinue = () => {
    if (!proficiency) return
    onContinue(proficiency, Array.from(tools))
  }

  const handleSkip = () => {
    if (!proficiency) return
    onContinue(proficiency, [])
  }

  return (
    <div className="animate-fadeIn">
      <button
        onClick={onBack}
        className="mb-6 text-brand-text-secondary hover:text-brand-text transition-colors text-sm"
      >
        ← 返回
      </button>

      <h1 className="font-display text-2xl sm:text-3xl font-semibold text-brand-text mb-2">
        最后两个问题
      </h1>
      <p className="text-brand-text-secondary mb-8 text-sm">
        帮助我们更准确地给出建议
      </p>

      <div className="mb-8">
        <p className="text-brand-text font-medium mb-3">你目前使用 AI 工具的水平？</p>
        <div className="space-y-2">
          {PROFICIENCY_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className={[
                'flex items-start gap-3 rounded-xl border p-4 cursor-pointer transition-all',
                proficiency === opt.value
                  ? 'border-brand-border-active bg-brand-elevated'
                  : 'border-brand-border bg-brand-surface hover:border-brand-text-muted',
              ].join(' ')}
            >
              <input
                type="radio"
                name="proficiency"
                value={opt.value}
                checked={proficiency === opt.value}
                onChange={() => handleProficiencySelect(opt.value)}
                className="sr-only"
              />
              <div
                className={[
                  'flex-shrink-0 mt-0.5 w-4 h-4 rounded-full border-2 transition-colors',
                  proficiency === opt.value
                    ? 'border-brand-inverted bg-brand-inverted'
                    : 'border-brand-text-muted',
                ].join(' ')}
              >
                {proficiency === opt.value && (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  </div>
                )}
              </div>
              <div>
                <span className="text-brand-text font-medium">{opt.label}</span>
                <p className="text-brand-text-tertiary text-xs mt-0.5">{opt.desc}</p>
              </div>
            </label>
          ))}
        </div>
      </div>

      {showQ2 && (
        <div className="mb-8 animate-fadeIn">
          <div className="flex items-center justify-between mb-3">
            <p className="text-brand-text font-medium">你在用哪些 AI 工具？</p>
            <button
              onClick={handleSkip}
              className="text-brand-text-tertiary hover:text-brand-text-secondary text-xs transition-colors"
            >
              跳过
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {TOOL_OPTIONS.map((tool) => (
              <button
                key={tool}
                onClick={() => toggleTool(tool)}
                className={[
                  'px-4 py-2 rounded-full border text-sm transition-all',
                  tools.has(tool)
                    ? 'border-brand-border-active bg-brand-inverted text-white'
                    : 'border-brand-border bg-brand-surface text-brand-text hover:border-brand-text-muted',
                ].join(' ')}
              >
                {tool}
              </button>
            ))}
          </div>
        </div>
      )}

      {showQ2 && (
        <Button
          size="lg"
          className="w-full"
          onClick={handleContinue}
          disabled={!proficiency}
        >
          生成诊断报告
        </Button>
      )}
    </div>
  )
}
