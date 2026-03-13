import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth/require-auth'
import { supabaseAdmin } from '@/lib/supabase/admin'
import { getFileSignedUrl } from '@/lib/storage/upload'

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const userId = await requireAuth()
    const { id } = await params

    const { data, error } = await supabaseAdmin
      .from('workflow_executions')
      .select('output_file_path')
      .eq('id', id)
      .eq('user_id', userId)
      .single()

    if (error || !data) {
      return NextResponse.json({ error: '执行记录不存在' }, { status: 404 })
    }

    if (!data.output_file_path) {
      return NextResponse.json({ error: '该执行没有文件输出' }, { status: 404 })
    }

    const url = await getFileSignedUrl(data.output_file_path)
    return NextResponse.json({ url })
  } catch (err) {
    if (err instanceof Response) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: err.status })
    }
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
