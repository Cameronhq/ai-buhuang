import type { Metadata } from 'next'
import { getJobStats } from '@/lib/community/queries'
import { JobGrid } from '@/components/community/JobGrid'
import { SubmitCaseForm } from '@/components/community/SubmitCaseForm'

export const metadata: Metadata = {
  title: '同行案例社区 - 找找同行怎么用 AI 提效的 | AI不慌',
  description:
    '看看你的同行怎么用 AI 提效的。覆盖产品经理、数据分析师、运营、市场、HR 等 20+ 岗位的真实提效案例。',
  openGraph: {
    title: '同行案例社区 | AI不慌',
    description: '覆盖 20+ 岗位的真实 AI 提效案例，找找同行怎么用 AI 提效的。',
  },
}

export default async function CommunityPage() {
  const stats = await getJobStats()
  const totalCases = stats.reduce((sum, s) => sum + s.count, 0)

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:py-16">
      <section className="mb-12 text-center">
        <h1 className="text-3xl font-bold text-brand-text sm:text-4xl">
          找找同行怎么用 AI 提效的
        </h1>
        <p className="mt-4 text-brand-text-secondary">
          已收录 {totalCases} 个真实案例，覆盖 {stats.length} 个岗位
        </p>
      </section>

      <section className="mb-16">
        <JobGrid stats={stats} />
      </section>

      <section className="mx-auto max-w-xl">
        <SubmitCaseForm />
      </section>
    </div>
  )
}
