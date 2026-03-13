import { NextResponse, type NextRequest } from 'next/server'
import { UserProfileSchema } from '@/lib/ai/schemas'

export async function POST(req: NextRequest) {
  const forwarded = req.headers.get('x-forwarded-for') ?? 'unknown'
  const ip = forwarded.split(',')[0].trim()

  const rateLimitKey = `diagnosis:${ip}`
  const existing = globalRateLimit.get(rateLimitKey)
  if (existing && existing.count >= 5 && Date.now() - existing.ts < 3600_000) {
    return NextResponse.json(
      { error: '请求过于频繁，请稍后再试' },
      { status: 429 },
    )
  }
  globalRateLimit.set(rateLimitKey, {
    count: (existing?.count ?? 0) + 1,
    ts: existing?.ts ?? Date.now(),
  })

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const parsed = UserProfileSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid profile', details: parsed.error.flatten() },
      { status: 400 },
    )
  }

  const profile = parsed.data

  const mockResult = {
    efficiencyScore: 72,
    hoursSavedPerWeek: parseFloat(
      profile.selectedWorkflows
        .reduce((sum, w) => sum + Math.min(w.timePerWeekHours * 0.5, 4), 0)
        .toFixed(1),
    ),
    workflows: profile.selectedWorkflows.slice(0, 3).map((w) => ({
      name: `${w.name}自动化`,
      description: `用 AI 优化${w.name}流程，减少重复性工作`,
      hoursPerWeek: parseFloat(Math.min(w.timePerWeekHours * 0.5, 4).toFixed(1)),
      config: {
        modelConfig: {
          tier: 'medium' as const,
          preferred_model: 'claude-sonnet-4-6',
          fallback_models: ['gpt-4o'],
          require_official_api: false,
        },
        ui: {
          inputs: [
            {
              key: 'context',
              label: '请描述你的需求',
              type: 'textarea' as const,
              placeholder: `关于${w.name}，请详细说明...`,
              required: true,
            },
            {
              key: 'format',
              label: '输出格式偏好',
              type: 'select' as const,
              options: ['Markdown', '表格', '纯文本'],
              required: false,
            },
          ],
          outputFormat: 'markdown' as const,
        },
        systemPrompt: `你是一位职场效率助手，专注于帮助${profile.jobTitle}提高${w.name}的效率。请根据用户的描述，给出具体可执行的建议和内容。输出格式清晰，使用 Markdown。`,
        promptTemplate: null,
        presetSkillId: null,
      },
    })),
    additionalOpportunities: 3,
  }

  return NextResponse.json(mockResult)
}

const globalRateLimit = new Map<string, { count: number; ts: number }>()
