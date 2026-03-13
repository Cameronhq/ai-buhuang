import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth/require-auth'
import { createServerSupabaseClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  try {
    const userId = await requireAuth()
    const supabase = await createServerSupabaseClient()
    const { amount, type, description, executionId } = await req.json()

    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: '积分数量必须大于 0' },
        { status: 400 },
      )
    }

    const { data, error } = await supabase.rpc('spend_credits', {
      p_user_id: userId,
      p_amount: amount,
      p_type: type ?? 'usage',
      p_description: description ?? '',
      p_execution_id: executionId ?? null,
    })

    if (error) {
      const isInsufficient = error.message.includes('insufficient')
      return NextResponse.json(
        { error: isInsufficient ? '积分不足' : error.message },
        { status: isInsufficient ? 402 : 500 },
      )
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
