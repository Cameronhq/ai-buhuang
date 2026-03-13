'use client'

import { useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { type Industry } from '@/data/industries'
import { type JobData } from '@/data/jobs'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { ThreatNumber } from './ThreatNumber'
import { Countdown } from './Countdown'
import { ShareButton } from './ShareButton'
import { track } from '@/lib/analytics'

interface QuizResultProps {
  industry: Industry
  job: JobData
  quizScore: number
  onRestart: () => void
}

function getThreatLevel(threat: number) {
  if (threat >= 80) return { label: 'CRITICAL', color: 'text-red-600', variant: 'high' as const }
  if (threat >= 60) return { label: 'HIGH', color: 'text-brand-danger', variant: 'high' as const }
  if (threat >= 30) return { label: 'MEDIUM', color: 'text-brand-accent', variant: 'medium' as const }
  return { label: 'LOW', color: 'text-brand-success', variant: 'low' as const }
}

export function QuizResult({ industry, job, quizScore, onRestart }: QuizResultProps) {
  const router = useRouter()

  const threat = useMemo(() => {
    const quizNorm = ((quizScore - 10) / 30) * 100
    const jobNorm = ((job.riskScore - 1) / 4) * 100
    return Math.round(Math.max(3, Math.min(97, quizNorm * 0.5 + jobNorm * 0.5)))
  }, [quizScore, job.riskScore])

  const level = getThreatLevel(threat)

  const targetDate = useMemo(() => {
    const d = new Date()
    d.setDate(d.getDate() + threat)
    return d
  }, [threat])

  const commentary = useMemo(() => {
    if (threat >= 70) {
      return `作为${job.name}，你的部分工作已经可以被 AI 高效完成——${job.aiCanDo}。但别慌，${job.humanEdge}——这些是 AI 短期内无法替代的核心竞争力。现在行动，把 AI 变成你的加速器而非替代者。`
    }
    if (threat >= 40) {
      return `${job.name}的日常工作中，AI 已经能覆盖不少环节：${job.aiCanDo}。不过你的优势依然明显——${job.humanEdge}。关键是尽快学会与 AI 协作，让它处理机械性工作，你专注高价值产出。`
    }
    return `好消息！${job.name}目前受 AI 影响较小。不过 AI 仍然可以帮助你：${job.aiCanDo}。而${job.humanEdge}是你最大的护城河。主动拥抱 AI 工具，你会比同行跑得更快。`
  }, [threat, job])

  const handleDiagnosis = () => {
    track('quiz_diagnosis_click', { job: job.name, threat })
    sessionStorage.setItem(
      'quiz_profile',
      JSON.stringify({
        industry: industry.name,
        jobTitle: job.name,
        weeklyHours: job.weeklyHours,
        quizScore,
        threatScore: threat,
      }),
    )
    router.push(
      `/diagnosis?from=quiz&industry=${encodeURIComponent(industry.name)}&job=${encodeURIComponent(job.name)}&quizScore=${quizScore}&threatScore=${threat}`,
    )
  }

  return (
    <div className="animate-slideUp space-y-6">
      <div className="text-center">
        <Badge variant={level.variant} className="mb-4">
          {industry.icon} {industry.name} · {job.name}
        </Badge>

        <div className={`text-[64px] leading-none font-display ${level.color} mt-4`}>
          <ThreatNumber target={threat} />
        </div>

        <p className={`text-lg font-semibold mt-2 ${level.color}`}>
          {level.label} THREAT
        </p>
      </div>

      <Card className="bg-brand-inverted text-white text-center !border-0">
        <p className="text-sm opacity-70 mb-3">AI 全面冲击倒计时</p>
        <Countdown targetDate={targetDate} />
      </Card>

      <Card>
        <p className="text-brand-text leading-relaxed">{commentary}</p>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        <Card className="bg-brand-danger-bg !border-brand-danger/20">
          <h3 className="text-sm font-semibold text-brand-danger mb-2">AI 能做的</h3>
          <p className="text-sm text-brand-text-secondary leading-relaxed">{job.aiCanDo}</p>
        </Card>
        <Card className="bg-brand-success-bg !border-brand-success/20">
          <h3 className="text-sm font-semibold text-brand-success mb-2">人类优势</h3>
          <p className="text-sm text-brand-text-secondary leading-relaxed">{job.humanEdge}</p>
        </Card>
      </div>

      <ShareButton jobName={job.name} threat={threat} />

      <Card hover className="cursor-pointer active:scale-[0.99] transition-transform" >
        <button onClick={handleDiagnosis} className="w-full text-left">
          <p className="font-semibold text-brand-text">
            免费开始诊断，找到你的武器 →
          </p>
          <p className="text-sm text-brand-text-tertiary mt-1">
            AI 会分析你的工作流，生成个性化的 AI 协作方案
          </p>
        </button>
      </Card>

      <button
        onClick={onRestart}
        className="w-full text-center text-sm text-brand-text-tertiary hover:text-brand-text-secondary transition-colors py-2"
      >
        重新测试
      </button>
    </div>
  )
}
