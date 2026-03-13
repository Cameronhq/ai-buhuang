'use client'

import { useState } from 'react'
import { QUIZ_QUESTIONS } from '@/data/quiz-questions'

interface QuizQuestionProps {
  questionIndex: number
  answers: number[]
  onAnswer: (score: number) => void
  onBack: () => void
}

export function QuizQuestion({ questionIndex, answers, onAnswer, onBack }: QuizQuestionProps) {
  const [selected, setSelected] = useState<number | null>(null)
  const total = QUIZ_QUESTIONS.length
  const q = QUIZ_QUESTIONS[questionIndex]
  const progress = ((questionIndex + 1) / total) * 100

  const handleSelect = (score: number, idx: number) => {
    if (selected !== null) return
    setSelected(idx)
    setTimeout(() => {
      setSelected(null)
      onAnswer(score)
    }, 300)
  }

  return (
    <div className="animate-fadeIn">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onBack}
          className="text-brand-text-secondary hover:text-brand-text transition-colors text-sm"
        >
          ←
        </button>
        <span className="text-sm text-brand-text-secondary font-mono">
          {questionIndex + 1}/{total}
        </span>
      </div>

      <div className="w-full h-1.5 bg-brand-elevated rounded-full mb-8 overflow-hidden">
        <div
          className="h-full bg-brand-inverted rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2 className="font-display text-xl sm:text-2xl font-semibold text-brand-text mb-8 leading-relaxed">
        {q.question}
      </h2>

      <div className="space-y-3">
        {q.options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => handleSelect(opt.score, idx)}
            disabled={selected !== null}
            className={[
              'w-full text-left px-5 py-4 rounded-xl border transition-all duration-200',
              selected === idx
                ? 'border-brand-border-active bg-brand-inverted text-white scale-[0.98]'
                : 'border-brand-border bg-brand-surface text-brand-text hover:border-brand-border-active active:scale-[0.98]',
              selected !== null && selected !== idx ? 'opacity-50' : '',
            ].join(' ')}
          >
            {opt.text}
          </button>
        ))}
      </div>
    </div>
  )
}
