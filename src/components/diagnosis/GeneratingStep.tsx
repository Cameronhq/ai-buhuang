'use client'

import { useState, useEffect, useRef } from 'react'

interface GeneratingStepProps {
  isReady: boolean
  onComplete: () => void
}

const STAGES = [
  { message: '正在分析你的工作流…', range: [0, 25] as const },
  { message: '匹配最佳 AI 工具和技能…', range: [25, 55] as const },
  { message: '计算效率提升空间…', range: [55, 80] as const },
  { message: '生成个性化方案…', range: [80, 92] as const },
]

export function GeneratingStep({ isReady, onComplete }: GeneratingStepProps) {
  const [stageIdx, setStageIdx] = useState(0)
  const [progress, setProgress] = useState<number>(0)
  const completedRef = useRef(false)

  useEffect(() => {
    if (isReady && !completedRef.current) {
      completedRef.current = true
      setProgress(100)
      const timer = setTimeout(onComplete, 600)
      return () => clearTimeout(timer)
    }
  }, [isReady, onComplete])

  useEffect(() => {
    if (completedRef.current) return

    const interval = setInterval(() => {
      setStageIdx((prev) => {
        const next = prev < STAGES.length - 1 ? prev + 1 : prev
        return next
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (completedRef.current) return

    const stage = STAGES[stageIdx]
    const min: number = stage.range[0]
    const max: number = stage.range[1]
    const duration = 1800
    const steps = 20
    const increment = (max - min) / steps
    let current: number = min

    const interval = setInterval(() => {
      current = Math.min(current + increment, max)
      setProgress(Math.round(current))
      if (current >= max) clearInterval(interval)
    }, duration / steps)

    return () => clearInterval(interval)
  }, [stageIdx])

  const currentStage = STAGES[Math.min(stageIdx, STAGES.length - 1)]

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] animate-fadeIn">
      <div className="w-12 h-12 mb-8 relative">
        <div className="absolute inset-0 rounded-full border-2 border-brand-elevated" />
        <div
          className="absolute inset-0 rounded-full border-2 border-brand-inverted border-t-transparent animate-spin"
        />
      </div>

      <p className="text-brand-text font-medium mb-6 text-center">
        {completedRef.current ? '完成！' : currentStage.message}
      </p>

      <div className="w-full max-w-xs">
        <div className="h-2 bg-brand-elevated rounded-full overflow-hidden">
          <div
            className="h-full bg-brand-inverted rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-brand-text-tertiary text-xs text-center mt-2">
          {progress}%
        </p>
      </div>
    </div>
  )
}
