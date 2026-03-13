import { supabaseAdmin } from '@/lib/supabase/admin'

const BUCKET = 'workflow-files'
const MAX_FILE_SIZE = 20 * 1024 * 1024

export async function uploadWorkflowFile(
  file: File,
  userId: string,
): Promise<string> {
  if (file.size > MAX_FILE_SIZE) {
    throw new Error('文件大小不能超过 20MB')
  }

  const ext = file.name.split('.').pop() ?? 'bin'
  const path = `${userId}/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`

  const { error } = await supabaseAdmin.storage
    .from(BUCKET)
    .upload(path, file, { contentType: file.type, upsert: false })

  if (error) throw new Error(`上传失败: ${error.message}`)
  return path
}

export async function getFileSignedUrl(path: string): Promise<string> {
  const { data, error } = await supabaseAdmin.storage
    .from(BUCKET)
    .createSignedUrl(path, 60 * 60)

  if (error || !data?.signedUrl) throw new Error('无法生成下载链接')
  return data.signedUrl
}
