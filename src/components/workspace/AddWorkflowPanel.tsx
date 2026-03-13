'use client'

import { useState } from 'react'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'

const PRESETS = [
  '竞品分析', '周报生成', '会议纪要', '邮件回复',
  '数据清洗', '文案润色', '代码审查', '市场调研',
  '客户跟进', '方案撰写', '翻译校对', '面试准备',
]

interface AddWorkflowPanelProps {
  isOpen: boolean
  onClose: () => void
  onAdd: (data: { description?: string; presetSkillId?: string }) => void
}

export function AddWorkflowPanel({ isOpen, onClose, onAdd }: AddWorkflowPanelProps) {
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    if (!description.trim()) return
    setLoading(true)
    try {
      await onAdd({ description: description.trim() })
      setDescription('')
      onClose()
    } finally {
      setLoading(false)
    }
  }

  const handlePreset = async (name: string) => {
    setLoading(true)
    try {
      await onAdd({ presetSkillId: name })
      onClose()
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2 className="mb-4 text-lg font-semibold">
        你还有哪些工作环节想优化？
      </h2>

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="描述你想自动化的工作环节，例如：每周需要把产品数据整理成周报发给老板"
        rows={3}
        className="mb-4 w-full resize-none rounded-xl border border-brand-border bg-brand-surface px-4 py-2.5 text-sm outline-none placeholder:text-brand-text-placeholder focus:border-brand-border-active"
      />

      <Button
        onClick={handleSubmit}
        loading={loading}
        disabled={!description.trim()}
        className="mb-6 w-full"
      >
        生成 Workflow
      </Button>

      <div>
        <p className="mb-3 text-sm text-brand-text-tertiary">或选择热门技能</p>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((name) => (
            <button
              key={name}
              onClick={() => handlePreset(name)}
              disabled={loading}
              className="rounded-full border border-brand-border px-3 py-1 text-sm text-brand-text-secondary transition-colors hover:bg-brand-elevated hover:text-brand-text disabled:opacity-50"
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </Modal>
  )
}
