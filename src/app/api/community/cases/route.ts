import { NextResponse, type NextRequest } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { getCasesByJob, getAllCases } from '@/lib/community/queries'

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl
  const jobSlug = searchParams.get('jobSlug')
  const filter = searchParams.get('filter') ?? undefined

  const cases = jobSlug
    ? await getCasesByJob(jobSlug, filter)
    : await getAllCases()

  return NextResponse.json({ cases })
}

export async function POST(req: NextRequest) {
  const supabase = await createServerSupabaseClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: '请先登录' }, { status: 401 })
  }

  const body = await req.json()
  const { workflowName, timeBefore, timeAfter } = body

  if (!workflowName || !timeBefore || !timeAfter) {
    return NextResponse.json({ error: '请填写完整信息' }, { status: 400 })
  }

  const { error } = await supabase.from('community_cases').insert({
    user_id: user.id,
    workflow_name: workflowName,
    time_before: timeBefore,
    time_after: timeAfter,
    status: 'pending',
  })

  if (error) {
    return NextResponse.json({ error: '提交失败，请重试' }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
