import { NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth/require-auth'
import { createServerSupabaseClient } from '@/lib/supabase/server'

export async function GET() {
  try {
    const userId = await requireAuth()
    const supabase = await createServerSupabaseClient()

    const { data, error } = await supabase
      .from('user_credits')
      .select('balance')
      .eq('user_id', userId)
      .maybeSingle()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ balance: data?.balance ?? 0 })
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
