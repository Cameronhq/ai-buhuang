import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase/admin'
import { requireAuth } from '@/lib/auth/require-auth'

export async function POST(req: NextRequest) {
  try {
    const { userId, amount, type, description } = await req.json()

    const serviceKey = req.headers.get('x-service-key')
    const isServiceCall =
      serviceKey === process.env.SUPABASE_SERVICE_ROLE_KEY

    if (!isServiceCall) {
      const authUserId = await requireAuth()
      if (userId && userId !== authUserId) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
      }
    }

    const targetUserId = userId || (isServiceCall ? null : await requireAuth())
    if (!targetUserId) {
      return NextResponse.json(
        { error: 'userId is required' },
        { status: 400 },
      )
    }

    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: '积分数量必须大于 0' },
        { status: 400 },
      )
    }

    const { data, error } = await supabaseAdmin.rpc('earn_credits', {
      p_user_id: targetUserId,
      p_amount: amount,
      p_type: type ?? 'bonus',
      p_description: description ?? '',
    })

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true, newBalance: data })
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
