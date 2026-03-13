'use client'

import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'

interface PaywallProps {
  type: 'insufficient_credits' | 'login_required'
  isOpen: boolean
  onClose: () => void
  currentBalance?: number
  requiredCredits?: number
}

const creditPacks = [
  { amount: 500, price: 9 },
  { amount: 2000, price: 29 },
]

export function Paywall({
  type,
  isOpen,
  onClose,
  currentBalance,
  requiredCredits,
}: PaywallProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      {type === 'insufficient_credits' ? (
        <InsufficientCredits
          currentBalance={currentBalance}
          requiredCredits={requiredCredits}
        />
      ) : (
        <LoginRequired />
      )}
    </Modal>
  )
}

function InsufficientCredits({
  currentBalance,
  requiredCredits,
}: {
  currentBalance?: number
  requiredCredits?: number
}) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold">积分不足</h2>
        <div className="mt-2 flex items-center gap-3 text-sm text-brand-text-secondary">
          <span>
            当前：
            <span className="font-medium text-brand-accent">
              {currentBalance ?? 0}
            </span>
          </span>
          <span>
            需要：
            <span className="font-medium text-brand-text">
              {requiredCredits ?? 0}
            </span>
          </span>
        </div>
      </div>

      <div className="space-y-2">
        {creditPacks.map((pack) => (
          <button
            key={pack.amount}
            className="flex w-full items-center justify-between rounded-xl border border-brand-border px-4 py-3 text-sm transition-colors hover:bg-brand-elevated"
          >
            <span className="font-medium">{pack.amount} 积分</span>
            <span className="text-brand-text-secondary">¥{pack.price}</span>
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-brand-elevated p-4">
        <p className="text-sm font-medium">升级 Pro 更划算</p>
        <p className="mt-1 text-xs text-brand-text-tertiary">
          每月 5000 积分 + 专属模板，¥59/月
        </p>
        <Button variant="primary" size="sm" className="mt-3 w-full">
          了解 Pro
        </Button>
      </div>
    </div>
  )
}

function LoginRequired() {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold">登录后继续</h2>
        <p className="mt-1 text-sm text-brand-text-secondary">
          注册即送 150 积分，立即体验全部功能
        </p>
      </div>

      <div className="space-y-3">
        <label className="block text-sm font-medium">手机号</label>
        <input
          type="tel"
          placeholder="输入手机号"
          className="w-full rounded-xl border border-brand-border bg-brand-surface px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-brand-text-placeholder focus:border-brand-border-active"
        />
        <Button variant="primary" size="md" className="w-full">
          获取验证码
        </Button>
      </div>
    </div>
  )
}
