import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import type { Metadata } from 'next'
import { JOB_SLUGS } from '@/data/job-slugs'
import {
  getCasesByJob,
  getWorkflowFilters,
} from '@/lib/community/queries'
import { CaseCard } from '@/components/community/CaseCard'
import { CaseFilter } from '@/components/community/CaseFilter'
import { Button } from '@/components/ui/Button'

export const revalidate = 3600

interface Props {
  params: Promise<{ jobSlug: string }>
  searchParams: Promise<{ filter?: string }>
}

export async function generateStaticParams() {
  return Object.keys(JOB_SLUGS).map((jobSlug) => ({ jobSlug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { jobSlug } = await params
  const jobTitle = JOB_SLUGS[jobSlug]
  if (!jobTitle) return { title: 'AI不慌' }

  return {
    title: `${jobTitle} 的 AI 提效案例 | AI不慌`,
    description: `${jobTitle}岗位的真实 AI 提效案例合集，看看同行怎么用 AI 优化工作流、每周节省数小时。`,
    openGraph: {
      title: `${jobTitle} 的 AI 提效案例`,
      description: `${jobTitle}岗位的真实 AI 提效案例合集`,
    },
  }
}

export default async function JobCasesPage({ params, searchParams }: Props) {
  const { jobSlug } = await params
  const { filter } = await searchParams
  const jobTitle = JOB_SLUGS[jobSlug]

  if (!jobTitle) notFound()

  const cases = await getCasesByJob(jobSlug, filter)
  const allCases = await getCasesByJob(jobSlug)
  const filters = getWorkflowFilters(allCases)
  const avgHours =
    allCases.length > 0
      ? Math.round(
          (allCases.reduce((s, c) => s + c.hoursSavedPerWeek, 0) /
            allCases.length) *
            10,
        ) / 10
      : 0

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:py-16">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-brand-text sm:text-3xl">
          {jobTitle} 的 AI 提效案例
        </h1>
        <p className="mt-3 text-brand-text-secondary">
          共 {allCases.length} 个案例 · 平均每周节省 {avgHours} 小时
        </p>
      </header>

      <div className="mb-8">
        <Suspense>
          <CaseFilter filters={filters} />
        </Suspense>
      </div>

      {cases.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2">
          {cases.map((c) => (
            <CaseCard key={c.id} data={c} />
          ))}
        </div>
      ) : (
        <p className="py-12 text-center text-brand-text-tertiary">
          暂无匹配的案例
        </p>
      )}

      <div className="mt-12 text-center">
        <Button href="/diagnosis" size="lg">
          免费开始诊断，生成你的专属方案 →
        </Button>
      </div>
    </div>
  )
}
