import { supabaseAdmin } from '@/lib/supabase/admin'

const BUCKET = 'workflow-files'

export async function generateAndStoreFile(
  content: string,
  fileName: string,
  userId: string,
): Promise<string> {
  const path = `${userId}/generated/${Date.now()}-${fileName}`
  const blob = new Blob([content], { type: 'application/octet-stream' })

  const { error } = await supabaseAdmin.storage
    .from(BUCKET)
    .upload(path, blob, { upsert: false })

  if (error) throw new Error(`文件存储失败: ${error.message}`)
  return path
}
