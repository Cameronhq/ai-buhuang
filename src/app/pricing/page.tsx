'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Check, Zap, Crown, Sparkles } from 'lucide-react'
import { TrialOfferBanner } from '@/components/shared/TrialOfferBanner'

const CREDIT_PACKS = [
  { credits: 500, price: 9, perCredit: '0.018', popular: false },
  { credits: 2000, price: 29, perCredit: '0.015', popular: true },
  { credits: 5000, price: 59, perCredit: '0.012', popular: false },
]

const SUBSCRIPTION_PLANS = [
  {
    name: 'Pro 月付',
    price: 99,
    period: '月',
    perMonth: 99,
    features: ['每月 3000 积分', '无限工作流诊断', '优先排队', '高级模板'],
  },
  {
    name: 'Pro 年付',
    price: 948,
    period: '年',
    perMonth: 79,
    saving: '省 ¥240',
    features: ['每月 3000 积分', '无限工作流诊断', '优先排队', '高级模板'],
  },
]

const FREE_FEATURES = [
  { text: '注册送 100 积分', included: true },
  { text: '基础工作流诊断', included: true },
  { text: '3 个 AI 方案/天', included: true },
  { text: '社区模板', included: true },
  { text: '优先排队', included: false },
  { text: '高级模板', included: false },
]

const PRO_FEATURES = [
  { text: '每月 3000 积分', included: true },
  { text: '无限工作流诊断', included: true },
  { text: '无限 AI 方案', included: true },
  { text: '全部模板', included: true },
  { text: '优先排队', included: true },
  { text: '专属客服', included: true },
]

const USAGE_EXAMPLES = [
  { label: '工作流诊断', cost: 10 },
  { label: 'AI 方案生成', cost: 20 },
  { label: '方案导出', cost: 5 },
]

export default function PricingPage() {
  const [sliderValue, setSliderValue] = useState(50)
  const [showTrial, setShowTrial] = useState(false)

  useEffect(() => {
    const firstTrialAt = localStorage.getItem('first_trial_at')
    if (firstTrialAt) {
      const deadline = new Date(firstTrialAt).getTime() + 72 * 60 * 60 * 1000
      setShowTrial(Date.now() < deadline)
    }
  }, [])

  const estimatedUsage = Math.round(sliderValue * 2)

  const handleBuyPack = async (index: number) => {
    const res = await fetch('/api/payment/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'credits',
        packIndex: index,
        channel: 'wechat',
      }),
    })
    const data = await res.json()
    if (data.payUrl) {
      window.location.href = data.payUrl
    }
  }

  const handleSubscribe = async (index: number) => {
    const res = await fetch('/api/payment/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'subscription',
        packIndex: index,
        channel: 'wechat',
      }),
    })
    const data = await res.json()
    if (data.payUrl) {
      window.location.href = data.payUrl
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:py-16">
      {showTrial && <TrialOfferBanner className="mb-8" />}

      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold text-brand-text font-display sm:text-4xl">
          选择适合你的方案
        </h1>
        <p className="mt-3 text-brand-text-secondary">
          免费开始，按需升级，没有隐藏费用
        </p>
      </div>

      {/* Free vs Pro comparison */}
      <div className="mb-16 grid gap-6 sm:grid-cols-2">
        <Card className="relative">
          <div className="mb-4">
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-brand-text-tertiary" />
              <h3 className="text-lg font-semibold text-brand-text">免费版</h3>
            </div>
            <p className="mt-1 text-3xl font-bold text-brand-text">
              ¥0<span className="text-base font-normal text-brand-text-tertiary">/永久</span>
            </p>
          </div>
          <ul className="space-y-3">
            {FREE_FEATURES.map((f) => (
              <li key={f.text} className="flex items-center gap-2 text-sm">
                <Check
                  className={`h-4 w-4 shrink-0 ${f.included ? 'text-brand-success' : 'text-brand-text-muted'}`}
                />
                <span
                  className={
                    f.included
                      ? 'text-brand-text'
                      : 'text-brand-text-muted line-through'
                  }
                >
                  {f.text}
                </span>
              </li>
            ))}
          </ul>
          <Button variant="secondary" className="mt-6 w-full" href="/auth/login">
            免费开始
          </Button>
        </Card>

        <Card className="relative border-brand-accent">
          <Badge variant="accent" className="absolute -top-3 right-4">
            推荐
          </Badge>
          <div className="mb-4">
            <div className="flex items-center gap-2">
              <Crown className="h-5 w-5 text-brand-accent" />
              <h3 className="text-lg font-semibold text-brand-text">Pro</h3>
            </div>
            <p className="mt-1 text-3xl font-bold text-brand-text">
              ¥79
              <span className="text-base font-normal text-brand-text-tertiary">
                /月起
              </span>
            </p>
          </div>
          <ul className="space-y-3">
            {PRO_FEATURES.map((f) => (
              <li key={f.text} className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 shrink-0 text-brand-success" />
                <span className="text-brand-text">{f.text}</span>
              </li>
            ))}
          </ul>
          <Button variant="accent" className="mt-6 w-full" onClick={() => handleSubscribe(1)}>
            升级 Pro
          </Button>
        </Card>
      </div>

      {/* Credit packs */}
      <section className="mb-16">
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold text-brand-text font-display">
            积分包
          </h2>
          <p className="mt-1 text-sm text-brand-text-secondary">
            按需购买，永不过期
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {CREDIT_PACKS.map((pack, i) => (
            <Card key={pack.credits} hover className="relative text-center">
              {pack.popular && (
                <Badge variant="accent" className="absolute -top-3 left-1/2 -translate-x-1/2">
                  最受欢迎
                </Badge>
              )}
              <Sparkles className="mx-auto mb-2 h-6 w-6 text-brand-accent" />
              <p className="text-2xl font-bold text-brand-text">
                {pack.credits.toLocaleString()}
              </p>
              <p className="text-sm text-brand-text-tertiary">积分</p>
              <p className="mt-3 text-3xl font-bold text-brand-text">
                ¥{pack.price}
              </p>
              <p className="text-xs text-brand-text-muted">
                ¥{pack.perCredit}/积分
              </p>
              <Button
                variant={pack.popular ? 'accent' : 'secondary'}
                size="sm"
                className="mt-4 w-full"
                onClick={() => handleBuyPack(i)}
              >
                购买
              </Button>
            </Card>
          ))}
        </div>
      </section>

      {/* Subscription plans */}
      <section className="mb-16">
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold text-brand-text font-display">
            Pro 订阅
          </h2>
          <p className="mt-1 text-sm text-brand-text-secondary">
            解锁全部功能 + 每月积分
          </p>
        </div>

        <div className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-2">
          {SUBSCRIPTION_PLANS.map((plan, i) => (
            <Card key={plan.name} hover className="relative text-center">
              {plan.saving && (
                <Badge variant="low" className="absolute -top-3 left-1/2 -translate-x-1/2">
                  {plan.saving}
                </Badge>
              )}
              <h3 className="text-lg font-semibold text-brand-text">
                {plan.name}
              </h3>
              <p className="mt-2 text-3xl font-bold text-brand-text">
                ¥{plan.perMonth}
                <span className="text-base font-normal text-brand-text-tertiary">
                  /月
                </span>
              </p>
              {plan.period === '年' && (
                <p className="text-xs text-brand-text-muted">
                  ¥{plan.price}/年，按年计费
                </p>
              )}
              <ul className="mt-4 space-y-2 text-left">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-brand-text">
                    <Check className="h-3.5 w-3.5 text-brand-success" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                variant="accent"
                className="mt-4 w-full"
                onClick={() => handleSubscribe(i)}
              >
                立即订阅
              </Button>
            </Card>
          ))}
        </div>
      </section>

      {/* Usage estimator */}
      <section>
        <Card className="mx-auto max-w-xl text-center">
          <h3 className="text-lg font-semibold text-brand-text">
            积分估算器
          </h3>
          <p className="mt-1 text-sm text-brand-text-secondary">
            拖动滑块估算每月用量
          </p>

          <div className="mt-6">
            <input
              type="range"
              min={0}
              max={100}
              value={sliderValue}
              onChange={(e) => setSliderValue(Number(e.target.value))}
              className="w-full accent-brand-accent"
            />
            <p className="mt-2 text-2xl font-bold text-brand-text">
              ~{estimatedUsage} 积分/月
            </p>
          </div>

          <div className="mt-4 space-y-2">
            {USAGE_EXAMPLES.map((ex) => {
              const times = Math.round(estimatedUsage / ex.cost)
              return (
                <div
                  key={ex.label}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-brand-text-secondary">{ex.label}</span>
                  <span className="font-medium text-brand-text">
                    ≈ {times} 次
                  </span>
                </div>
              )
            })}
          </div>
        </Card>
      </section>
    </div>
  )
}
