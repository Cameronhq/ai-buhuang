import { NextResponse, type NextRequest } from 'next/server'
import { requireAuth } from '@/lib/auth/require-auth'
import { UserProfileSchema, DiagnosisResultSchema } from '@/lib/ai/schemas'
import { saveReportToDb } from '@/lib/diagnosis/save-report'

export async function POST(req: NextRequest) {
  let userId: string
  try {
    userId = await requireAuth()
  } catch {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const { profile: rawProfile, result: rawResult } = body as Record<string, unknown>

  const profileParsed = UserProfileSchema.safeParse(rawProfile)
  if (!profileParsed.success) {
    return NextResponse.json(
      { error: 'Invalid profile', details: profileParsed.error.flatten() },
      { status: 400 },
    )
  }

  const resultParsed = DiagnosisResultSchema.safeParse(rawResult)
  if (!resultParsed.success) {
    return NextResponse.json(
      { error: 'Invalid result', details: resultParsed.error.flatten() },
      { status: 400 },
    )
  }

  try {
    const saved = await saveReportToDb(
      userId,
      profileParsed.data,
      resultParsed.data,
    )
    return NextResponse.json({ success: true, ...saved })
  } catch (err) {
    console.error('[claim] DB error:', err)
    return NextResponse.json(
      { error: 'Failed to save report' },
      { status: 500 },
    )
  }
}
