import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase/admin'
import { verifyAlipaySignature } from '@/lib/payment/alipay'

export async function POST(req: NextRequest) {
  const formData = await req.formData()
  const params: Record<string, string> = {}
  formData.forEach((v, k) => {
    params[k] = v.toString()
  })

  if (!verifyAlipaySignature(params)) {
    return new NextResponse('fail', { status: 403 })
  }

  const orderId = params.out_trade_no
  if (!orderId) {
    return new NextResponse('fail', { status: 400 })
  }

  if (params.trade_status !== 'TRADE_SUCCESS') {
    return new NextResponse('success')
  }

  const { data: order } = await supabaseAdmin
    .from('orders')
    .select('*')
    .eq('id', orderId)
    .maybeSingle()

  if (!order) {
    return new NextResponse('fail', { status: 404 })
  }

  if (order.status === 'paid') {
    return new NextResponse('success')
  }

  await supabaseAdmin
    .from('orders')
    .update({
      status: 'paid',
      paid_at: new Date().toISOString(),
      channel_trade_no: params.trade_no,
    })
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

  return new NextResponse('success')
}
