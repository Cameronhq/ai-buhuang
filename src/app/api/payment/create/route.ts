import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth/require-auth'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { createWechatOrder } from '@/lib/payment/wechat'
import { createAlipayOrder } from '@/lib/payment/alipay'

const CREDIT_PACKS = [
  { credits: 500, price: 900, label: '500 积分' },
  { credits: 2000, price: 2900, label: '2000 积分' },
  { credits: 5000, price: 5900, label: '5000 积分' },
]

const SUBSCRIPTION_PLANS = [
  { plan: 'pro_monthly', price: 9900, label: 'Pro 月付' },
  { plan: 'pro_yearly', price: 94800, label: 'Pro 年付' },
]

export async function POST(req: NextRequest) {
  try {
    const userId = await requireAuth()
    const supabase = await createServerSupabaseClient()
    const { type, packIndex, channel, discountCode } = await req.json()

    let amount: number
    let description: string
    let metadata: Record<string, unknown> = {}

    if (type === 'credits') {
      const pack = CREDIT_PACKS[packIndex]
      if (!pack) {
        return NextResponse.json(
          { error: '无效的积分包' },
          { status: 400 },
        )
      }
      amount = pack.price
      description = pack.label
      metadata = { credits: pack.credits }
    } else if (type === 'subscription') {
      const plan = SUBSCRIPTION_PLANS[packIndex]
      if (!plan) {
        return NextResponse.json(
          { error: '无效的订阅方案' },
          { status: 400 },
        )
      }
      amount = plan.price
      description = plan.label
      metadata = { plan: plan.plan }
    } else {
      return NextResponse.json({ error: '无效的订单类型' }, { status: 400 })
    }

    if (discountCode) {
      metadata.discountCode = discountCode
    }

    const orderId = `ord_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
    const notifyUrl = `${process.env.NEXT_PUBLIC_SITE_URL}/api/payment/webhook/${channel}`

    const { error: insertError } = await supabase.from('orders').insert({
      id: orderId,
      user_id: userId,
      type,
      amount,
      channel,
      status: 'pending',
      metadata,
      description,
    })

    if (insertError) {
      return NextResponse.json(
        { error: insertError.message },
        { status: 500 },
      )
    }

    let payUrl: string
    if (channel === 'wechat') {
      const result = await createWechatOrder({
        orderId,
        amount,
        description,
        notifyUrl,
      })
      payUrl = result.payUrl
    } else if (channel === 'alipay') {
      const result = await createAlipayOrder({
        orderId,
        amount,
        description,
        notifyUrl,
      })
      payUrl = result.payUrl
    } else {
      return NextResponse.json(
        { error: '不支持的支付渠道' },
        { status: 400 },
      )
    }

    return NextResponse.json({ orderId, payUrl })
  } catch (err) {
    if (err instanceof Response) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: err.status },
      )
    }
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
