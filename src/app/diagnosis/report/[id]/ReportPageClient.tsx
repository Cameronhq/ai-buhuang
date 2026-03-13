'use client'

import type { DiagnosisResult } from '@/types'
import { ReportPage } from '@/components/diagnosis/ReportPage'

interface Props {
  result: DiagnosisResult
}

export function ReportPageClient({ result }: Props) {
  const handleLogin = () => {
    window.location.href = '/auth/login?redirect=' + window.location.pathname
  }

  return <ReportPage result={result} onLogin={handleLogin} />
}
