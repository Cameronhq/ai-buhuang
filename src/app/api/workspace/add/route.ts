import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth/require-auth'
import { supabaseAdmin } from '@/lib/supabase/admin'
import type { WorkflowConfig } from '@/types'

export async function POST(req: NextRequest) {
  try {
    const userId = await requireAuth()
    const { description, presetSkillId } = await req.json()

    if (!description && !presetSkillId) {
      return NextResponse.json(
        { error: '请提供描述或选择预设技能' },
        { status: 400 },
      )
    }

    const name = presetSkillId ?? description.slice(0, 30)

    const defaultConfig: WorkflowConfig = {
      modelConfig: {
        tier: 'medium',
        preferred_model: 'claude-sonnet-4-20250514',
        fallback_models: [],
        require_official_api: false,
      },
      ui: {
        inputs: [
          {
            key: 'content',
            label: '输入内容',
            type: 'textarea',
            placeholder: '请输入…',
            required: true,
          },
        ],
        outputFormat: 'markdown',
      },
      systemPrompt: `你是一个专业的AI助手，帮助用户完成${name}相关的任务。请提供详细、有条理的输出。`,
      promptTemplate: null,
      presetSkillId: presetSkillId ?? null,
    }

    const { data, error } = await supabaseAdmin
      .from('user_workflows')
      .insert({
        user_id: userId,
        name,
        description: description ?? null,
        config: defaultConfig,
        is_active: true,
      })
      .select('id, name, config')
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ workflow: data })
  } catch (err) {
    if (err instanceof Response) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: err.status })
    }
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
