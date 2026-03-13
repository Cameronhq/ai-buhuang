import { NextResponse, type NextRequest } from 'next/server'

const sessionTrials = new Map<string, number>()

export async function POST(req: NextRequest) {
  let body: { workflowConfig: unknown; inputs: Record<string, string>; anonymousSessionId: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const { inputs, anonymousSessionId } = body
  const sessionId = anonymousSessionId || 'anon'

  const trials = sessionTrials.get(sessionId) ?? 0
  if (trials >= 3) {
    return NextResponse.json(
      { error: '试用次数已达上限，登录后可继续使用' },
      { status: 429 },
    )
  }
  sessionTrials.set(sessionId, trials + 1)

  const inputText = Object.values(inputs).join(' ').slice(0, 200)

  const sampleOutput = `## AI 分析结果

根据你的描述："${inputText}"，以下是优化建议：

### 1. 流程自动化
- 将重复性的信息收集环节自动化，通过模板和 AI 预填减少手动输入
- 建立标准化的输出模板，AI 自动生成初稿后人工审核

### 2. 效率提升要点
- **时间节省**：预计每次可节省 30-60 分钟
- **质量提升**：通过 AI 辅助检查减少低级错误
- **一致性**：统一输出格式和表达风格

### 3. 推荐工作流
1. 输入原始材料 → AI 自动分析提取关键信息
2. 根据模板生成初稿
3. 人工审核调整 → 最终交付

> 💡 这只是一个简化示例。完整版本将根据你的具体场景提供更详细的方案。`

  const truncated =
    sampleOutput.length > 1200
      ? sampleOutput.slice(0, 1200) + '\n\n[登录后获取完整输出 →]'
      : sampleOutput

  return NextResponse.json({ output: truncated })
}
