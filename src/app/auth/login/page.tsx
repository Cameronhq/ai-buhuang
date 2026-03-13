'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { Card } from '@/components/ui/Card'
import { OtpLoginForm } from '@/components/auth/OtpLoginForm'

function LoginContent() {
  const router = useRouter()
  const params = useSearchParams()
  const redirect = params.get('redirect') || '/workspace'

  return (
    <div className="flex min-h-[calc(100vh-56px)] items-center justify-center px-4">
      <Card className="w-full max-w-[400px]">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-brand-text font-display">
            登录 AI不慌
          </h1>
          <p className="mt-2 text-sm text-brand-text-secondary">
            输入工作邮箱，10秒完成登录
          </p>
        </div>

        <OtpLoginForm
          onSuccess={() => {
            router.push(redirect)
            router.refresh()
          }}
        />

        <p className="mt-6 text-center text-xs text-brand-text-muted">
          登录即表示同意
          <a href="/terms" className="underline hover:text-brand-text-secondary">
            服务条款
          </a>
          {' 和 '}
          <a href="/privacy" className="underline hover:text-brand-text-secondary">
            隐私政策
          </a>
        </p>
      </Card>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginContent />
    </Suspense>
  )
}
