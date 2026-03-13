'use client'

import { useState, useMemo } from 'react'
import { JOBS, type JobData } from '@/data/jobs'
import { type Industry } from '@/data/industries'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { track } from '@/lib/analytics'

interface JobSelectProps {
  industry: Industry
  onSelect: (job: JobData) => void
  onBack: () => void
}

function riskBadge(score: number) {
  if (score >= 4) return { variant: 'high' as const, label: 'HIGH' }
  if (score === 3) return { variant: 'medium' as const, label: 'MED' }
  return { variant: 'low' as const, label: 'LOW' }
}

export function JobSelect({ industry, onSelect, onBack }: JobSelectProps) {
  const [search, setSearch] = useState('')

  const filteredJobs = useMemo(() => {
    const byIndustry = JOBS.filter((j) => j.industries.includes(industry.id))
    if (!search.trim()) return byIndustry
    return byIndustry.filter((j) =>
      j.name.toLowerCase().includes(search.trim().toLowerCase()),
    )
  }, [industry.id, search])

  const handleSelect = (job: JobData) => {
    track('quiz_job_select', { job: job.name, industry: industry.name })
    onSelect(job)
  }

  const handleCustomJob = () => {
    const customJob: JobData = {
      name: search.trim(),
      industries: [industry.id],
      riskScore: 3,
      aiCanDo: 'AI可以辅助处理重复性任务、生成文档和报告、分析数据趋势',
      humanEdge: '创造性思维、人际沟通、复杂决策、应变能力',
      weeklyHours: { '日常工作': 20, '沟通协调': 10, '创造性工作': 10 },
    }
    track('quiz_job_select', { job: customJob.name, industry: industry.name, custom: true })
    onSelect(customJob)
  }

  return (
    <div className="animate-fadeIn">
      <button
        onClick={onBack}
        className="mb-6 text-brand-text-secondary hover:text-brand-text transition-colors text-sm"
      >
        ← 重新选择行业
      </button>

      <div className="flex items-center gap-2 mb-2">
        <span className="text-xl">{industry.icon}</span>
        <span className="text-brand-text-secondary text-sm">{industry.name}</span>
      </div>

      <h1 className="font-display text-2xl sm:text-3xl font-semibold text-brand-text mb-6">
        选择你的岗位
      </h1>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="搜索岗位..."
        className="w-full mb-6 px-4 py-3 rounded-xl border border-brand-border bg-brand-surface text-brand-text placeholder:text-brand-text-placeholder focus:outline-none focus:border-brand-border-active transition-colors"
      />

      <div className="space-y-2">
        {filteredJobs.map((job) => {
          const { variant, label } = riskBadge(job.riskScore)
          return (
            <Card
              key={job.name}
              hover
              className="cursor-pointer py-4 px-5 active:scale-[0.99] transition-transform"
            >
              <button
                onClick={() => handleSelect(job)}
                className="w-full flex items-center justify-between"
              >
                <span className="font-medium text-brand-text">{job.name}</span>
                <Badge variant={variant}>{label}</Badge>
              </button>
            </Card>
          )
        })}

        {filteredJobs.length === 0 && search.trim() && (
          <Card
            hover
            className="cursor-pointer py-4 px-5 active:scale-[0.99] transition-transform"
          >
            <button onClick={handleCustomJob} className="w-full text-left">
              <div className="font-medium text-brand-text">
                自定义输入：{search.trim()}
              </div>
              <div className="text-xs text-brand-text-tertiary mt-1">
                使用通用评估模型
              </div>
            </button>
          </Card>
        )}
      </div>
    </div>
  )
}
