'use client'

import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import type { CaseCard } from '@/types'

interface CaseDetailProps {
  data: CaseCard & { steps?: string[] }
}

export function CaseDetail({ data }: CaseDetailProps) {
  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: `${data.workflowName} - AI提效案例`,
        text: `${data.jobTitle}用 AI 把${data.workflowName}从${data.timeBefore}优化到${data.timeAfter}`,
        url: window.location.href,
      })
    } else {
      await navigator.clipboard.writeText(window.location.href)
      alert('链接已复制')
    }
  }

  return (
    <article className="space-y-8">
      <header className="space-y-4">
        <div className="flex items-center gap-2">
          <Badge variant="accent">{data.jobTitle}</Badge>
          <Badge variant="medium">{data.industry}</Badge>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl bg-brand-accent/10 px-4 py-2">
          <span className="text-2xl font-bold text-brand-accent">
            {data.hoursSavedPerWeek}
          </span>
          <span className="text-sm text-brand-text-secondary">
            小时/周节省
          </span>
        </div>

        <h1 className="text-2xl font-bold text-brand-text sm:text-3xl">
          {data.workflowName}：从 {data.timeBefore} → {data.timeAfter}
        </h1>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl bg-brand-danger-bg p-6">
          <h2 className="mb-3 text-base font-semibold text-brand-danger">
            优化前
          </h2>
          <p className="text-sm leading-relaxed text-brand-text-secondary">
            {data.beforeDesc}
          </p>
        </div>
        <div className="rounded-2xl bg-brand-success-bg p-6">
          <h2 className="mb-3 text-base font-semibold text-brand-success">
            优化后
          </h2>
          <p className="text-sm leading-relaxed text-brand-text-secondary">
            {data.afterDesc}
          </p>
        </div>
      </div>

      {data.steps && data.steps.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-semibold text-brand-text">
            实现步骤
          </h2>
          <ol className="space-y-3">
            {data.steps.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-accent/10 text-sm font-semibold text-brand-accent">
                  {i + 1}
                </span>
                <span className="pt-0.5 text-sm leading-relaxed text-brand-text-secondary">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}

      <div className="flex items-center gap-3">
        <Button variant="secondary" size="sm" onClick={handleShare}>
          分享案例
        </Button>
      </div>
    </article>
  )
}
