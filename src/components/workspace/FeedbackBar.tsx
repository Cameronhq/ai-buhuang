'use client'

import { useState } from 'react'
import { ThumbsUp, ThumbsDown, Check } from 'lucide-react'

interface FeedbackBarProps {
  executionId: string
}

export function FeedbackBar({ executionId }: FeedbackBarProps) {
  const [submitted, setSubmitted] = useState(false)
  const [showNote, setShowNote] = useState(false)
  const [note, setNote] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const submit = async (feedback: 'good' | 'bad', feedbackNote?: string) => {
    setSubmitting(true)
    try {
      await fetch(`/api/workspace/executions/${executionId}/feedback`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ feedback, note: feedbackNote }),
      })
      setSubmitted(true)
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="flex items-center gap-2 py-3 text-sm text-brand-success">
        <Check className="h-4 w-4" />
        已提交
      </div>
    )
  }

  return (
    <div className="py-3">
      <div className="flex items-center gap-3">
        <span className="text-sm text-brand-text-secondary">这次结果怎么样？</span>
        <button
          disabled={submitting}
          onClick={() => submit('good')}
          className="inline-flex items-center gap-1.5 rounded-lg border border-brand-border px-3 py-1.5 text-sm transition-colors hover:bg-brand-elevated disabled:opacity-50"
        >
          <ThumbsUp className="h-3.5 w-3.5" />
          有用
        </button>
        <button
          disabled={submitting}
          onClick={() => setShowNote(true)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-brand-border px-3 py-1.5 text-sm transition-colors hover:bg-brand-elevated disabled:opacity-50"
        >
          <ThumbsDown className="h-3.5 w-3.5" />
          没用
        </button>
      </div>

      {showNote && (
        <div className="mt-3 flex gap-2">
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="哪里不满意？（可选）"
            className="flex-1 rounded-lg border border-brand-border bg-brand-surface px-3 py-1.5 text-sm outline-none placeholder:text-brand-text-placeholder focus:border-brand-border-active"
          />
          <button
            disabled={submitting}
            onClick={() => submit('bad', note)}
            className="rounded-lg bg-brand-inverted px-4 py-1.5 text-sm text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            提交
          </button>
        </div>
      )}
    </div>
  )
}
