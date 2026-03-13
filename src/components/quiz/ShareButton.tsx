'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { track } from '@/lib/analytics'

interface ShareButtonProps {
  jobName: string
  threat: number
}

export function ShareButton({ jobName, threat }: ShareButtonProps) {
  const [copied, setCopied] = useState(false)

  const days = Math.round(threat * 3.65)
  const emoji = threat >= 80 ? '🔴' : threat >= 60 ? '🟠' : threat >= 30 ? '🟡' : '🟢'

  const text = `我测了「${jobName}」被AI替代的风险：${threat}%！\n倒计时${days}天 ${emoji}\n你的工作还安全吗？来「AI不慌」测测👉\nhttps://aibuhuang.com/quiz`

  const handleShare = async () => {
    track('quiz_share_click', { jobName, threat })

    if (navigator.share) {
      try {
        await navigator.share({ text })
        return
      } catch {
        // User cancelled or share failed, fall through to clipboard
      }
    }

    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Button
      onClick={handleShare}
      className="w-full bg-brand-success text-white hover:opacity-90"
      size="lg"
    >
      {copied ? '已复制' : '分享给朋友'}
    </Button>
  )
}
