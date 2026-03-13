'use client'

import { useState, useEffect, useCallback, useRef, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { INDUSTRIES, type Industry } from '@/data/industries'
import { JOBS, type JobData } from '@/data/jobs'
import type { DiagnosisResult, WorkflowStep } from '@/types'
import { IndustrySelect } from '@/components/quiz/IndustrySelect'
import { JobSelect } from '@/components/quiz/JobSelect'
import { WorkflowSelectStep } from '@/components/diagnosis/WorkflowSelectStep'
import { FollowUpStep } from '@/components/diagnosis/FollowUpStep'
import { ProficiencyStep } from '@/components/diagnosis/ProficiencyStep'
import { GeneratingStep } from '@/components/diagnosis/GeneratingStep'
import { ReportPage } from '@/components/diagnosis/ReportPage'
import { track } from '@/lib/analytics'

type DiagnosisStep =
  | 'job-select'
  | 'workflow-select'
  | 'follow-up'
  | 'proficiency'
  | 'generating'
  | 'report'

interface QuizData {
  industry: string
  job: string
  weeklyHours?: Record<string, number>
  quizScore?: number
  threatScore?: number
}

function getAnonymousSessionId(): string {
  if (typeof window === 'undefined') return ''
  let id = sessionStorage.getItem('anon_session_id')
  if (!id) {
    id = crypto.randomUUID()
    sessionStorage.setItem('anon_session_id', id)
  }
  return id
}

export default function DiagnosisPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-spin h-8 w-8 border-2 border-brand-inverted border-t-transparent rounded-full" /></div>}>
      <DiagnosisPageInner />
    </Suspense>
  )
}

function DiagnosisPageInner() {
  const searchParams = useSearchParams()
  const initialized = useRef(false)

  const [step, setStep] = useState<DiagnosisStep>('job-select')
  const [industry, setIndustry] = useState<Industry | null>(null)
  const [job, setJob] = useState<JobData | null>(null)
  const [selectedWorkflows, setSelectedWorkflows] = useState<
    Array<{ name: string; timePerWeekHours: number }>
  >([])
  const [followUpData, setFollowUpData] = useState<WorkflowStep[]>([])
  const [aiProficiency, setAiProficiency] = useState<
    'none' | 'basic' | 'intermediate' | 'advanced'
  >('none')
  const [toolsUsed, setToolsUsed] = useState<string[]>([])
  const [diagnosisResult, setDiagnosisResult] = useState<DiagnosisResult | null>(null)
  const [anonymousSessionId] = useState(() => getAnonymousSessionId())
  const [apiReady, setApiReady] = useState(false)
  const [quizData, setQuizData] = useState<QuizData | null>(null)

  useEffect(() => {
    if (initialized.current) return
    initialized.current = true

    track('diagnosis_start')

    let data: QuizData | null = null

    const paramIndustry = searchParams.get('industry')
    const paramJob = searchParams.get('job')

    if (paramIndustry && paramJob) {
      data = { industry: paramIndustry, job: paramJob }
    }

    const stored = sessionStorage.getItem('quiz_result')
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        data = {
          industry: parsed.industry ?? data?.industry,
          job: parsed.job ?? data?.job,
          weeklyHours: parsed.weeklyHours,
          quizScore: parsed.quizScore,
          threatScore: parsed.threatScore,
        }
      } catch { /* ignore */ }
    }

    if (data) {
      setQuizData(data)

      const matchedIndustry = INDUSTRIES.find(
        (i) => i.id === data!.industry || i.name === data!.industry,
      )
      const matchedJob = JOBS.find((j) => j.name === data!.job)

      if (matchedIndustry) setIndustry(matchedIndustry)

      if (matchedJob) {
        setJob(matchedJob)
        setStep('workflow-select')
      } else if (matchedIndustry) {
        setStep('job-select')
      }
    }
  }, [searchParams])

  const handleIndustrySelect = (ind: Industry) => {
    setIndustry(ind)
  }

  const handleJobSelect = (j: JobData) => {
    setJob(j)
    setStep('workflow-select')
  }

  const handleWorkflowContinue = (
    selected: Array<{ name: string; timePerWeekHours: number }>,
  ) => {
    setSelectedWorkflows(selected)
    setStep('follow-up')
  }

  const handleFollowUpComplete = (data: WorkflowStep[]) => {
    setFollowUpData(data)
    setStep('proficiency')
  }

  const handleProficiencyContinue = useCallback(
    async (
      proficiency: 'none' | 'basic' | 'intermediate' | 'advanced',
      tools: string[],
    ) => {
      setAiProficiency(proficiency)
      setToolsUsed(tools)
      setStep('generating')

      const profile = {
        industry: industry?.name ?? '',
        jobTitle: job?.name ?? '',
        selectedWorkflows: followUpData,
        aiProficiency: proficiency,
        toolsUsed: tools,
        quizScore: quizData?.quizScore,
        threatScore: quizData?.threatScore,
      }

      try {
        const res = await fetch('/api/diagnosis/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(profile),
        })

        if (res.ok) {
          const result: DiagnosisResult = await res.json()
          setDiagnosisResult(result)
          track('diagnosis_generated', {
            hoursSaved: result.hoursSavedPerWeek,
            workflowCount: result.workflows.length,
          })
        }
      } catch {
        /* will show error state */
      } finally {
        setApiReady(true)
      }
    },
    [industry, job, followUpData, quizData],
  )

  const handleGenerateComplete = () => {
    setStep('report')
  }

  const handleLogin = () => {
    window.location.href = '/auth/login?redirect=/diagnosis'
  }

  return (
    <main className="min-h-screen bg-brand-bg">
      <div className="mx-auto max-w-xl px-4 py-8 sm:py-12">
        {step === 'job-select' && !industry && (
          <IndustrySelect onSelect={handleIndustrySelect} />
        )}

        {step === 'job-select' && industry && (
          <JobSelect
            industry={industry}
            onSelect={handleJobSelect}
            onBack={() => setIndustry(null)}
          />
        )}

        {step === 'workflow-select' && job && (
          <WorkflowSelectStep
            jobTitle={job.name}
            quizHours={quizData?.weeklyHours ?? job.weeklyHours}
            onContinue={handleWorkflowContinue}
            onBack={() => setStep('job-select')}
          />
        )}

        {step === 'follow-up' && (
          <FollowUpStep
            workflows={selectedWorkflows}
            onComplete={handleFollowUpComplete}
            onBack={() => setStep('workflow-select')}
          />
        )}

        {step === 'proficiency' && (
          <ProficiencyStep
            onContinue={handleProficiencyContinue}
            onBack={() => setStep('follow-up')}
          />
        )}

        {step === 'generating' && (
          <GeneratingStep
            isReady={apiReady}
            onComplete={handleGenerateComplete}
          />
        )}

        {step === 'report' && diagnosisResult && (
          <ReportPage
            result={diagnosisResult}
            anonymousSessionId={getAnonymousSessionId()}
            onLogin={handleLogin}
          />
        )}
      </div>
    </main>
  )
}
