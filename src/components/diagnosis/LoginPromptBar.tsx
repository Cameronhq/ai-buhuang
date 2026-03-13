'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { track } from '@/lib/analytics'

interface LoginPromptBarProps {
  visible: boolean
  onLogin: () => void
  onDismiss: () => void
}

export function LoginPromptBar({ visible, onLogin, onDismiss }: LoginPromptBarProps) {
  const [show, setShow] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    if (!visible || dismissed) return
    const timer = setTimeout(() => {
      setShow(true)
      track('diagnosis_login_prompt_shown')
    }, 3000)
    return () => clearTimeout(timer)
  }, [visible, dismissed])

  if (!show || dismissed) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 animate-slideUp">
      <div className="mx-auto max-w-2xl px-4 pb-4">
        <div className="flex items-center justify-between gap-4 rounded-2xl border border-brand-border bg-brand-surface p-4 shadow-lg">
          <p className="text-brand-text text-sm flex-1 min-w-0">
            登录保存这个结果，下次直接用这个 Workflow
          </p>
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={() => {
                setDismissed(true)
                onDismiss()
              }}
              className="text-brand-text-tertiary hover:text-brand-text-secondary text-sm transition-colors"
            >
              暂时不用
            </button>
            <Button size="sm" onClick={onLogin}>
              登录，10秒完成
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
