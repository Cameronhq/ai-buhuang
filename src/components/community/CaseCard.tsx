import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { JOB_TO_SLUG } from '@/data/job-slugs'
import type { CaseCard as CaseCardType } from '@/types'

interface CaseCardProps {
  data: CaseCardType
}

export function CaseCard({ data }: CaseCardProps) {
  const slug = JOB_TO_SLUG[data.jobTitle] ?? ''

  return (
    <Card hover className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <Badge variant="accent">{data.jobTitle}</Badge>
        <Badge variant="medium">{data.industry}</Badge>
      </div>

      <h3 className="text-lg font-semibold text-brand-text">
        {data.workflowName}：从 {data.timeBefore} → {data.timeAfter}
      </h3>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-brand-danger-bg p-3">
          <p className="mb-1 text-xs font-medium text-brand-danger">优化前</p>
          <p className="text-sm text-brand-text-secondary line-clamp-3">
            {data.beforeDesc}
          </p>
        </div>
        <div className="rounded-xl bg-brand-success-bg p-3">
          <p className="mb-1 text-xs font-medium text-brand-success">优化后</p>
          <p className="text-sm text-brand-text-secondary line-clamp-3">
            {data.afterDesc}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2">
        <span className="text-sm font-medium text-brand-accent">
          每周节省 {data.hoursSavedPerWeek} 小时
        </span>
        <Link
          href={`/community/${slug}/${data.id}`}
          className="text-sm font-medium text-brand-text-secondary hover:text-brand-text transition-colors"
        >
          查看完整方案 →
        </Link>
      </div>
    </Card>
  )
}
