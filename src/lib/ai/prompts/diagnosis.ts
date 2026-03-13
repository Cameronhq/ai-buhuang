import type { UserProfile } from '@/types'

export function buildDiagnosisPrompt(
  profile: UserProfile,
  matchedSkills: Record<string, unknown>,
): string {
  const workflowList = profile.selectedWorkflows
    .map(
      (w, i) =>
        `${i + 1}. ${w.name}（每周 ${w.timePerWeekHours} 小时）\n` +
        `   - 输入来源: ${w.inputFormat}\n` +
        `   - 输出形式: ${w.outputFormat}\n` +
        `   - 最耗时环节: ${w.painPoint}`,
    )
    .join('\n')

  const skillContext = Object.keys(matchedSkills).length > 0
    ? `\n已匹配的预设技能: ${JSON.stringify(matchedSkills)}`
    : ''

  return `你是一位资深的 AI 效率顾问。请根据以下用户信息，生成 AI 效率诊断报告。

## 用户信息
- 行业: ${profile.industry}
- 岗位: ${profile.jobTitle}
- AI 熟练度: ${profile.aiProficiency}
- 已在使用的工具: ${profile.toolsUsed.length > 0 ? profile.toolsUsed.join('、') : '无'}
${profile.quizScore !== undefined ? `- AI 威胁指数测试得分: ${profile.quizScore}` : ''}

## 选择的工作流
${workflowList}
${skillContext}

## 输出要求
请为每个工作流生成以下内容:
1. name: 优化后的工作流名称（带"AI"字样）
2. description: 一句话描述 AI 如何优化这个流程
3. hoursPerWeek: 预计每周可节省的小时数（合理估计，不超过原时间的60%）
4. config: 包含 modelConfig、ui（inputs 和 outputFormat）、systemPrompt

同时给出:
- efficiencyScore: 0-100 的综合效率评分
- hoursSavedPerWeek: 所有工作流节省时间之和
- additionalOpportunities: 除选择的工作流外，还有多少个可优化环节

以 JSON 格式输出，严格遵循 DiagnosisResult 类型定义。`
}
