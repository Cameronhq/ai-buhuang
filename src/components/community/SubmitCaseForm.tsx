'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { track } from '@/lib/analytics'

export function SubmitCaseForm() {
  const [workflowName, setWorkflowName] = useState('')
  const [timeBefore, setTimeBefore] = useState('')
  const [timeAfter, setTimeAfter] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch('/api/community/cases', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ workflowName, timeBefore, timeAfter }),
      })

      if (res.ok) {
        setSuccess(true)
        track('community_case_submit')
        setWorkflowName('')
        setTimeBefore('')
        setTimeAfter('')
      }
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <Card className="text-center">
        <p className="text-lg font-semibold text-brand-success">
          提交成功！
        </p>
        <p className="mt-2 text-sm text-brand-text-secondary">
          审核通过后将展示在社区中，感谢分享。
        </p>
        <Button
          variant="secondary"
          size="sm"
          className="mt-4"
          onClick={() => setSuccess(false)}
        >
          继续提交
        </Button>
      </Card>
    )
  }

  return (
    <Card>
      <h3 className="mb-4 text-lg font-semibold text-brand-text">
        分享你的 AI 提效案例
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-brand-text">
            你用 AI 做了什么？
          </label>
          <input
            type="text"
            value={workflowName}
            onChange={(e) => setWorkflowName(e.target.value)}
            placeholder="例如：用 AI 写竞品分析报告"
            required
            className="w-full rounded-xl border border-brand-border bg-brand-surface px-4 py-2.5 text-sm text-brand-text placeholder:text-brand-text-placeholder focus:border-brand-border-active focus:outline-none"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-brand-text">
              之前花多久？
            </label>
            <input
              type="text"
              value={timeBefore}
              onChange={(e) => setTimeBefore(e.target.value)}
              placeholder="例如：8小时/周"
              required
              className="w-full rounded-xl border border-brand-border bg-brand-surface px-4 py-2.5 text-sm text-brand-text placeholder:text-brand-text-placeholder focus:border-brand-border-active focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-brand-text">
              现在花多久？
            </label>
            <input
              type="text"
              value={timeAfter}
              onChange={(e) => setTimeAfter(e.target.value)}
              placeholder="例如：1小时/周"
              required
              className="w-full rounded-xl border border-brand-border bg-brand-surface px-4 py-2.5 text-sm text-brand-text placeholder:text-brand-text-placeholder focus:border-brand-border-active focus:outline-none"
            />
          </div>
        </div>
        <Button type="submit" loading={loading} disabled={loading}>
          提交案例
        </Button>
      </form>
    </Card>
  )
}
