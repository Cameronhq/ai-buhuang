import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth/require-auth'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { supabaseAdmin } from '@/lib/supabase/admin'
import { buildInputSchema } from '@/lib/ai/build-input-schema'
import { CREDIT_COST } from '@/types'
import type { WorkflowConfig } from '@/types'

export async function POST(req: NextRequest) {
  try {
    const userId = await requireAuth()
    const { workflowId, inputs, idempotencyKey } = await req.json()

    if (!workflowId || !inputs || !idempotencyKey) {
      return NextResponse.json({ error: '缺少必要参数' }, { status: 400 })
    }

    const { data: existing } = await supabaseAdmin
      .from('workflow_executions')
      .select('id, output, status')
      .eq('idempotency_key', idempotencyKey)
      .single()

    if (existing) {
      return NextResponse.json({
        executionId: existing.id,
        output: existing.output,
        status: existing.status,
      })
    }

    const { data: workflow, error: wfError } = await supabaseAdmin
      .from('user_workflows')
      .select('config')
      .eq('id', workflowId)
      .eq('user_id', userId)
      .eq('is_active', true)
      .single()

    if (wfError || !workflow) {
      return NextResponse.json({ error: 'Workflow 不存在' }, { status: 404 })
    }

    const config = workflow.config as WorkflowConfig
    const schema = buildInputSchema(config.ui.inputs)
    const parsed = schema.safeParse(inputs)

    if (!parsed.success) {
      return NextResponse.json(
        { error: '输入验证失败', details: parsed.error.flatten() },
        { status: 400 },
      )
    }

    const tier = config.modelConfig.tier
    const cost = CREDIT_COST[tier]

    const supabase = await createServerSupabaseClient()
    const { error: spendError } = await supabase.rpc('spend_credits', {
      p_user_id: userId,
      p_amount: cost,
      p_type: `spend_${tier}`,
      p_description: `执行 Workflow`,
      p_execution_id: null,
    })

    if (spendError) {
      const isInsufficient = spendError.message.includes('insufficient')
      return NextResponse.json(
        { error: isInsufficient ? '积分不足' : spendError.message },
        { status: isInsufficient ? 402 : 500 },
      )
    }

    const { data: execution, error: insertError } = await supabaseAdmin
      .from('workflow_executions')
      .insert({
        workflow_id: workflowId,
        user_id: userId,
        inputs,
        idempotency_key: idempotencyKey,
        status: 'running',
        tier,
        credits_spent: cost,
      })
      .select('id')
      .single()

    if (insertError || !execution) {
      return NextResponse.json({ error: '创建执行记录失败' }, { status: 500 })
    }

    const inputSummary = Object.entries(inputs as Record<string, string>)
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n')

    const mockOutput = `## 执行结果\n\n根据你的输入，以下是AI为你生成的分析结果：\n\n${inputSummary}\n\n### 分析\n\n这是一个示例输出。在正式环境中，这里会显示真实的AI分析结果。\n\n### 建议\n\n1. 建议进一步细化输入内容以获得更精准的结果\n2. 可以尝试不同的分析维度\n3. 将结果导出后与团队分享讨论`

    await supabaseAdmin
      .from('workflow_executions')
      .update({ status: 'completed', output: mockOutput })
      .eq('id', execution.id)

    return NextResponse.json({
      executionId: execution.id,
      output: mockOutput,
      status: 'completed',
    })
  } catch (err) {
    if (err instanceof Response) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: err.status })
    }
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
