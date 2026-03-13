import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { supabaseAdmin } from '@/lib/supabase/admin'
import type { DiagnosisResult } from '@/types'
import { ReportPageClient } from './ReportPageClient'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params

  const { data } = await supabaseAdmin
    .from('diagnosis_reports')
    .select('result')
    .eq('id', id)
    .single()

  if (!data) {
    return { title: 'AI效率诊断 - AI不慌' }
  }

  const result = data.result as DiagnosisResult
  return {
    title: `每周省 ${result.hoursSavedPerWeek} 小时 - AI效率诊断 | AI不慌`,
    description: `AI 效率诊断报告：预计每周可节省 ${result.hoursSavedPerWeek} 小时，包含 ${result.workflows.length} 个优化方案。`,
    openGraph: {
      title: `每周省 ${result.hoursSavedPerWeek} 小时 - AI效率诊断`,
      description: `AI 效率诊断报告：${result.workflows.map((w) => w.name).join('、')}`,
    },
  }
}

export default async function ReportByIdPage({ params }: Props) {
  const { id } = await params

  const { data, error } = await supabaseAdmin
    .from('diagnosis_reports')
    .select('result')
    .eq('id', id)
    .single()

  if (error || !data) {
    notFound()
  }

  const result = data.result as DiagnosisResult

  return (
    <main className="min-h-screen bg-brand-bg">
      <div className="mx-auto max-w-xl px-4 py-8 sm:py-12">
        <ReportPageClient result={result} />
      </div>
    </main>
  )
}
