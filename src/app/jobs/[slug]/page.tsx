import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { JOB_SLUGS } from '@/data/job-slugs'
import { getCasesByJob } from '@/lib/community/queries'
import { CaseCard } from '@/components/community/CaseCard'
import { Button } from '@/components/ui/Button'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return Object.keys(JOB_SLUGS).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const jobTitle = JOB_SLUGS[slug]
  if (!jobTitle) return { title: 'AI不慌' }

  return {
    title: `${jobTitle} 的 AI 工作流指南 | AI不慌`,
    description: `${jobTitle}必看的 AI 提效指南。了解${jobTitle}最常用的 AI 工作流、真实提效案例和操作步骤，快速上手 AI 工具。`,
    openGraph: {
      title: `${jobTitle} 的 AI 工作流指南`,
      description: `${jobTitle}必看的 AI 提效指南`,
    },
  }
}

const JOB_INTROS: Record<string, string> = {
  'product-manager':
    '产品经理的日常充斥着竞品分析、PRD撰写、用户反馈整理等重复性工作。AI 可以将这些工作从数小时压缩到几十分钟，让你把更多时间花在产品决策和创新上。',
  'data-analyst':
    '数据分析师每周花大量时间在数据清洗、报表制作和SQL编写上。AI 能自动化这些流程，让你聚焦于数据洞察和业务建议。',
  'finance-analyst':
    '财务分析师面对海量数据核对、报表编制和尽调工作。AI 可以大幅减少机械性工作，提升分析精度和效率。',
  'operations':
    '运营经理需要频繁策划活动、分析数据、管理用户分层。AI 帮你自动化方案生成和数据分析，聚焦策略思考。',
  'marketing':
    '市场经理的文案创作、市场调研、渠道管理占据大量时间。AI 能批量生成多版本内容，快速完成调研分析。',
  'engineer':
    '研发工程师在 Code Review、文档撰写和重复编码上耗费精力。AI 能辅助代码审查、自动生成文档，让你专注核心架构。',
  'hr':
    'HR 的简历筛选、员工分析和制度撰写工作量巨大。AI 能智能匹配候选人、自动分析员工数据，释放你的时间。',
  'designer':
    '设计师在需求拆解和设计规范维护上花费不少时间。AI 帮你快速理解需求、自动生成任务排期。',
  'sales':
    '销售BD需要快速了解客户、撰写跟进邮件、准备方案。AI 帮你秒级完成客户背调，个性化生成销售话术。',
  'consultant':
    '咨询顾问的行业研究和报告撰写耗时巨大。AI 能自动聚合行业数据，快速生成结构化分析报告。',
  'project-manager':
    '项目经理的周报汇总、进度追踪和风险识别。AI 帮你自动整合各组信息，快速输出项目状态报告。',
  'content-ops':
    '内容运营的选题策划、内容创作需要持续灵感。AI 追踪热点趋势，批量生成选题和大纲。',
  'ecommerce-ops':
    '电商运营的标题优化、数据分析和活动策划。AI 帮你批量优化商品信息，提升搜索排名。',
  'legal':
    '法务的合同审核和法律研究工作量大。AI 能自动对比条款、识别风险，大幅缩短审核时间。',
  'researcher':
    '研究员的研报撰写和数据建模耗时最长。AI 辅助提取数据、构建模型，加速研究产出。',
  'procurement':
    '采购专员的供应商比价和合同管理繁琐。AI 自动整理报价数据，多维度比较生成推荐方案。',
  'customer-service':
    '客服主管需要分析工单、提升服务质量。AI 自动分类工单、识别高频问题，生成改进方案。',
  'admin':
    '行政人员的会议纪要、制度文件整理占据大量时间。AI 自动转录和结构化信息，提升工作效率。',
  'social-media':
    '新媒体运营需要持续产出多平台内容。AI 根据品牌调性批量生成适配各平台的内容。',
  'strategy':
    '战略规划需要大量行业数据收集和分析框架。AI 自动聚合宏观数据，快速生成多维度战略分析。',
}

export default async function JobLandingPage({ params }: Props) {
  const { slug } = await params
  const jobTitle = JOB_SLUGS[slug]

  if (!jobTitle) notFound()

  const cases = await getCasesByJob(slug)
  const topCases = cases.slice(0, 3)
  const totalHours = cases.reduce((s, c) => s + c.hoursSavedPerWeek, 0)
  const intro = JOB_INTROS[slug] ?? `${jobTitle}可以通过 AI 优化多个工作流，大幅提升工作效率。`

  const workflows = cases.map((c) => ({
    name: c.workflowName,
    hoursSaved: c.hoursSavedPerWeek,
  }))

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
      <header className="mb-12">
        <h1 className="text-3xl font-bold text-brand-text sm:text-4xl">
          {jobTitle} 的 AI 工作流指南
        </h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-brand-text-secondary">
          {intro}
        </p>
      </header>

      {workflows.length > 0 && (
        <section className="mb-12">
          <h2 className="mb-6 text-xl font-semibold text-brand-text">
            热门 AI 工作流
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {workflows.map((w) => (
              <div
                key={w.name}
                className="rounded-2xl border border-brand-border bg-brand-surface p-5"
              >
                <h3 className="font-medium text-brand-text">{w.name}</h3>
                <p className="mt-2 text-sm text-brand-accent">
                  每周节省 {w.hoursSaved} 小时
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-brand-text-tertiary">
            以上工作流合计每周可节省约 {totalHours} 小时
          </p>
        </section>
      )}

      {topCases.length > 0 && (
        <section className="mb-12">
          <h2 className="mb-6 text-xl font-semibold text-brand-text">
            真实提效案例
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {topCases.map((c) => (
              <CaseCard key={c.id} data={c} />
            ))}
          </div>
        </section>
      )}

      <section className="rounded-2xl bg-brand-elevated p-8 text-center">
        <h2 className="text-xl font-semibold text-brand-text">
          {jobTitle}，用 AI 提效从诊断开始
        </h2>
        <p className="mt-2 text-sm text-brand-text-secondary">
          3 分钟完成诊断，获取你的专属 AI 提效方案
        </p>
        <Button href="/diagnosis" size="lg" className="mt-6">
          免费开始诊断 →
        </Button>
      </section>
    </div>
  )
}
