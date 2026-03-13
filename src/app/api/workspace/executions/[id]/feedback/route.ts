import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth/require-auth'
import { supabaseAdmin } from '@/lib/supabase/admin'

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const userId = await requireAuth()
    const { id } = await params
    const { feedback, note } = await req.json()

    if (feedback !== 'good' && feedback !== 'bad') {
      return NextResponse.json(
        { error: '反馈必须为 good 或 bad' },
        { status: 400 },
      )
    }

    const { error } = await supabaseAdmin
      .from('workflow_executions')
      .update({
        feedback,
        feedback_note: note ?? null,
      })
      .eq('id', id)
      .eq('user_id', userId)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    if (err instanceof Response) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: err.status })
    }
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
