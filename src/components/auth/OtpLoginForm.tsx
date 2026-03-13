'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { Mail, ArrowLeft } from 'lucide-react'

interface OtpLoginFormProps {
  onSuccess: (user: any) => void
  compact?: boolean
}

type Step = 'email' | 'code'

export function OtpLoginForm({ onSuccess, compact }: OtpLoginFormProps) {
  const [step, setStep] = useState<Step>('email')
  const [email, setEmail] = useState('')
  const [code, setCode] = useState<string[]>(Array(6).fill(''))
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [countdown, setCountdown] = useState(0)

  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (countdown <= 0) return
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000)
    return () => clearTimeout(timer)
  }, [countdown])

  const validateEmail = (v: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

  const sendOtp = useCallback(async () => {
    if (!validateEmail(email)) {
      setError('请输入有效的邮箱地址')
      return
    }
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/auth/otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'send', email }),
      })
      const data = await res.json().catch(() => ({}))

      if (!res.ok) {
        setError(data.error || '发送失败，请重试')
        return
      }

      setStep('code')
      setCountdown(60)
      setCode(Array(6).fill(''))
      setTimeout(() => inputRefs.current[0]?.focus(), 50)
    } catch (err) {
      setError(err instanceof TypeError ? '无法连接服务器，请检查网络' : '发送失败，请重试')
    } finally {
      setLoading(false)
    }
  }, [email])

  const verifyOtp = useCallback(
    async (fullCode: string) => {
      setError('')
      setLoading(true)

      try {
        const headers: Record<string, string> = {
          'Content-Type': 'application/json',
        }
        const referralCode = sessionStorage.getItem('referralCode')
        if (referralCode) {
          headers['X-Referral-Code'] = referralCode
        }

        const res = await fetch('/api/auth/otp', {
          method: 'POST',
          headers,
          body: JSON.stringify({
            action: 'verify',
            email,
            token: fullCode,
          }),
        })
        const data = await res.json()

        if (!res.ok) {
          setError(data.error || '验证失败，请重试')
          setCode(Array(6).fill(''))
          inputRefs.current[0]?.focus()
          return
        }

        onSuccess(data.user)
      } catch (err) {
        setError(err instanceof TypeError ? '无法连接服务器，请检查网络' : '验证失败，请重试')
      } finally {
        setLoading(false)
      }
    },
    [email, onSuccess],
  )

  const handleCodeChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return

    const next = [...code]
    next[index] = value.slice(-1)
    setCode(next)

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }

    const fullCode = next.join('')
    if (fullCode.length === 6) {
      verifyOtp(fullCode)
    }
  }

  const handleCodeKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleCodePaste = (e: React.ClipboardEvent) => {
    e.preventDefault()
    const pasted = e.clipboardData
      .getData('text')
      .replace(/\D/g, '')
      .slice(0, 6)
    if (!pasted) return

    const next = Array(6).fill('')
    for (let i = 0; i < pasted.length; i++) {
      next[i] = pasted[i]
    }
    setCode(next)

    if (pasted.length === 6) {
      verifyOtp(pasted)
    } else {
      inputRefs.current[pasted.length]?.focus()
    }
  }

  const gap = compact ? 'gap-4' : 'gap-6'

  return (
    <div className={`flex flex-col ${gap}`}>
      {step === 'email' && (
        <>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-text-tertiary" />
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setError('')
              }}
              onKeyDown={(e) => e.key === 'Enter' && sendOtp()}
              placeholder="your@work-email.com"
              className="w-full rounded-xl border border-brand-border bg-brand-surface py-3 pl-10 pr-4 text-brand-text placeholder:text-brand-text-placeholder focus:border-brand-border-active focus:outline-none transition-colors"
              autoFocus
            />
          </div>
          <Button
            onClick={sendOtp}
            loading={loading}
            disabled={!email}
            className="w-full"
          >
            发送验证码
          </Button>
        </>
      )}

      {step === 'code' && (
        <>
          <button
            onClick={() => {
              setStep('email')
              setError('')
            }}
            className="flex items-center gap-1.5 text-sm text-brand-text-secondary hover:text-brand-text transition-colors self-start"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {email}
          </button>

          <div className="flex justify-center gap-2" onPaste={handleCodePaste}>
            {code.map((digit, i) => (
              <input
                key={i}
                ref={(el) => {
                  inputRefs.current[i] = el
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleCodeChange(i, e.target.value)}
                onKeyDown={(e) => handleCodeKeyDown(i, e)}
                className="h-12 w-10 rounded-lg border border-brand-border bg-brand-surface text-center text-lg font-mono text-brand-text focus:border-brand-border-active focus:outline-none transition-colors"
              />
            ))}
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-brand-text-tertiary">
              验证码已发送至邮箱
            </span>
            {countdown > 0 ? (
              <span className="text-sm text-brand-text-muted">
                {countdown}s 后重发
              </span>
            ) : (
              <button
                onClick={sendOtp}
                disabled={loading}
                className="text-sm font-medium text-brand-accent hover:opacity-80 transition-opacity disabled:opacity-50"
              >
                重新发送
              </button>
            )}
          </div>

          {loading && (
            <p className="text-center text-sm text-brand-text-tertiary">
              验证中…
            </p>
          )}
        </>
      )}

      {error && (
        <p className="rounded-lg bg-brand-danger-bg px-3 py-2 text-sm text-brand-danger">
          {error}
        </p>
      )}
    </div>
  )
}
