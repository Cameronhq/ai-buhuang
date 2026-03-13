'use client'

import { useState, useCallback } from 'react'
import { type Industry } from '@/data/industries'
import { type JobData } from '@/data/jobs'
import { QUIZ_QUESTIONS } from '@/data/quiz-questions'
import { IndustrySelect } from '@/components/quiz/IndustrySelect'
import { JobSelect } from '@/components/quiz/JobSelect'
import { QuizQuestion } from '@/components/quiz/QuizQuestion'
import { QuizResult } from '@/components/quiz/QuizResult'
import { track } from '@/lib/analytics'

type QuizStep = 'industry' | 'job' | 'questions' | 'result'

interface QuizState {
  step: QuizStep
  industry: Industry | null
  job: JobData | null
  questionIndex: number
  answers: number[]
  quizScore: number
  threat: number
}

const initialState: QuizState = {
  step: 'industry',
  industry: null,
  job: null,
  questionIndex: 0,
  answers: [],
  quizScore: 0,
  threat: 0,
}

export default function QuizPage() {
  const [state, setState] = useState<QuizState>(() => {
    track('quiz_start')
    return initialState
  })

  const handleIndustrySelect = useCallback((industry: Industry) => {
    setState((s) => ({ ...s, step: 'job', industry }))
  }, [])

  const handleJobSelect = useCallback((job: JobData) => {
    setState((s) => ({ ...s, step: 'questions', job }))
  }, [])

  const handleAnswer = useCallback(
    (score: number) => {
      setState((s) => {
        const answers = [...s.answers]
        answers[s.questionIndex] = score
        const nextIndex = s.questionIndex + 1

        if (nextIndex >= QUIZ_QUESTIONS.length) {
          const quizScore = answers.reduce((a, b) => a + b, 0)
          const quizNorm = ((quizScore - 10) / 30) * 100
          const jobNorm = ((s.job!.riskScore - 1) / 4) * 100
          const threat = Math.round(
            Math.max(3, Math.min(97, quizNorm * 0.5 + jobNorm * 0.5)),
          )
          track('quiz_complete', {
            job: s.job!.name,
            industry: s.industry!.name,
            quizScore,
            threat,
          })
          return { ...s, answers, quizScore, threat, step: 'result' }
        }

        return { ...s, answers, questionIndex: nextIndex }
      })
    },
    [],
  )

  const handleQuestionBack = useCallback(() => {
    setState((s) => {
      if (s.questionIndex === 0) {
        return { ...s, step: 'job', answers: [] }
      }
      return { ...s, questionIndex: s.questionIndex - 1 }
    })
  }, [])

  const handleRestart = useCallback(() => {
    track('quiz_start')
    setState(initialState)
  }, [])

  return (
    <div className="min-h-screen bg-brand-bg">
      <div className="mx-auto max-w-lg px-4 py-8 sm:py-12">
        {state.step === 'industry' && (
          <IndustrySelect onSelect={handleIndustrySelect} />
        )}

        {state.step === 'job' && state.industry && (
          <JobSelect
            industry={state.industry}
            onSelect={handleJobSelect}
            onBack={() => setState((s) => ({ ...s, step: 'industry' }))}
          />
        )}

        {state.step === 'questions' && (
          <QuizQuestion
            questionIndex={state.questionIndex}
            answers={state.answers}
            onAnswer={handleAnswer}
            onBack={handleQuestionBack}
          />
        )}

        {state.step === 'result' && state.industry && state.job && (
          <QuizResult
            industry={state.industry}
            job={state.job}
            quizScore={state.quizScore}
            onRestart={handleRestart}
          />
        )}
      </div>
    </div>
  )
}
