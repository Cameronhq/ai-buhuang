import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase/admin'
import { verifyWechatSignature } from '@/lib/payment/wechat'

export async function POST(req: NextRequest) {
  const body = await req.text()

  const headers: Record<string, string> = {}
  req.headers.forEach((v, k) => {
    headers[k] = v
  })

  if (!verifyWechatSignature(body, headers)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 403 })
  }

  const payload = JSON.parse(body)
  const orderId = payload.resource?.out_trade_no ?? payload.out_trade_no

  if (!orderId) {
    return NextResponse.json({ error: 'Missing order id' }, { status: 400 })
  }

  const { data: order } = await supabaseAdmin
    .from('orders')
    .select('*')
    .eq('id', orderId)
    .maybeSingle()

  if (!order) {
    return NextResponse.json({ error: 'Order not found' }, { status: 404 })
  }

  if (order.status === 'paid') {
    return NextResponse.json({ success: true, message: 'Already processed' })
  }

  await supabaseAdmin
    .from('orders')
    .update({ status: 'paid', paid_at: new Date().toISOString() })
    .eq('id', orderId)

  if (order.type === 'credits') {
    await supabaseAdmin.rpc('earn_credits', {
      p_user_id: order.user_id,
      p_amount: order.metadata.credits,
      p_type: 'purchase',
      p_description: `购买${order.description}`,
    })
  } else if (order.type === 'subscription') {
    const periodEnd = new Date()
    periodEnd.setMonth(
      periodEnd.getMonth() +
        (order.metadata.plan === 'pro_yearly' ? 12 : 1),
    )

    await supabaseAdmin.from('subscriptions').upsert(
      {
        user_id: order.user_id,
        plan: order.metadata.plan,
        status: 'active',
        current_period_end: periodEnd.toISOString(),
        order_id: orderId,
      },
      { onConflict: 'user_id' },
    )
  }

  return NextResponse.json({ success: true })
}
