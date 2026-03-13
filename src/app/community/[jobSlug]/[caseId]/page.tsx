import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { JOB_SLUGS } from '@/data/job-slugs'
import { getCaseById, getCasesByJob } from '@/lib/community/queries'
import { CaseDetail } from '@/components/community/CaseDetail'
import { Button } from '@/components/ui/Button'

interface Props {
  params: Promise<{ jobSlug: string; caseId: string }>
}

export async function generateStaticParams() {
  const allParams: { jobSlug: string; caseId: string }[] = []
  for (const jobSlug of Object.keys(JOB_SLUGS)) {
    const cases = await getCasesByJob(jobSlug)
    for (const c of cases) {
      allParams.push({ jobSlug, caseId: c.id })
    }
  }
  return allParams
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { caseId } = await params
  const data = await getCaseById(caseId)
  if (!data) return { title: 'AI不慌' }

  const title = `${data.workflowName}从${data.timeBefore}到${data.timeAfter} | ${data.jobTitle} AI提效案例`
  const description = `${data.jobTitle}(${data.industry})用 AI 优化「${data.workflowName}」，每周节省 ${data.hoursSavedPerWeek} 小时。查看完整方案和实现步骤。`

  return {
    title,
    description,
    openGraph: { title, description },
  }
}

export default async function CaseDetailPage({ params }: Props) {
  const { jobSlug, caseId } = await params
  const jobTitle = JOB_SLUGS[jobSlug]

  if (!jobTitle) notFound()

  const data = await getCaseById(caseId)
  if (!data || data.jobTitle !== jobTitle) notFound()

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `${data.jobTitle}怎么用 AI 优化${data.workflowName}？`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: data.afterDesc,
        },
      },
      {
        '@type': 'Question',
        name: `${data.workflowName}用 AI 能节省多少时间？`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `通过 AI 优化，${data.workflowName}从${data.timeBefore}缩短到${data.timeAfter}，每周节省 ${data.hoursSavedPerWeek} 小时。`,
        },
      },
    ],
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <CaseDetail data={data} />

      <div className="mt-12 rounded-2xl bg-brand-elevated p-8 text-center">
        <h2 className="text-xl font-semibold text-brand-text">
          想要同款 AI 方案？
        </h2>
        <p className="mt-2 text-sm text-brand-text-secondary">
          免费诊断你的工作流，3 分钟生成专属 AI 提效方案
        </p>
        <Button href="/diagnosis" size="lg" className="mt-6">
          免费开始诊断，生成你的专属方案 →
        </Button>
      </div>
    </div>
  )
}
