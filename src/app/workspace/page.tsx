'use client'

import { useState } from 'react'
import { WorkflowSidebar, type SidebarWorkflow } from '@/components/workspace/WorkflowSidebar'
import { ExecutionArea, type WorkflowData } from '@/components/workspace/ExecutionArea'
import { EmptyState } from '@/components/workspace/EmptyState'
import { AddWorkflowPanel } from '@/components/workspace/AddWorkflowPanel'
import { track } from '@/lib/analytics'

const SAMPLE_WORKFLOWS: WorkflowData[] = [
  {
    id: 'wf-1',
    name: '竞品分析报告',
    lastUsed: '昨天',
    hoursSaved: 12,
    defaultValues: { competitor: '字节跳动' },
    config: {
      modelConfig: {
        tier: 'complex',
        preferred_model: 'claude-sonnet-4-20250514',
        fallback_models: [],
        require_official_api: false,
      },
      ui: {
        inputs: [
          { key: 'competitor', label: '竞品公司名称', type: 'text', placeholder: '如：字节跳动', required: true },
          { key: 'focus', label: '分析维度', type: 'select', required: true, options: ['产品功能', '市场策略', '技术架构', '商业模式'] },
          { key: 'context', label: '补充说明', type: 'textarea', placeholder: '任何额外的背景信息或重点关注方向', required: false },
        ],
        outputFormat: 'markdown',
      },
      systemPrompt: '你是一位资深行业分析师，擅长竞品分析。',
      promptTemplate: '请帮我分析{{competitor}}的{{focus}}。补充说明：{{context}}',
      presetSkillId: null,
    },
    history: [
      { id: 'ex-1', date: '3月10日', output: '## 竞品分析：字节跳动\n\n### 产品功能对比\n\n字节跳动在短视频领域占据绝对优势…', inputData: { competitor: '字节跳动', focus: '产品功能', context: '' } },
      { id: 'ex-2', date: '3月8日', output: '## 竞品分析：美团\n\n### 市场策略\n\n美团采用了本地生活服务全覆盖策略…', inputData: { competitor: '美团', focus: '市场策略', context: '' } },
    ],
  },
  {
    id: 'wf-2',
    name: '周报生成',
    lastUsed: '3天前',
    hoursSaved: 8,
    config: {
      modelConfig: {
        tier: 'medium',
        preferred_model: 'claude-sonnet-4-20250514',
        fallback_models: [],
        require_official_api: false,
      },
      ui: {
        inputs: [
          { key: 'tasks', label: '本周完成的工作', type: 'textarea', placeholder: '用简单的列表描述本周做了什么', required: true },
          { key: 'blockers', label: '遇到的问题', type: 'textarea', placeholder: '可选：有什么阻塞或困难', required: false },
          { key: 'nextWeek', label: '下周计划', type: 'textarea', placeholder: '可选：下周打算做什么', required: false },
        ],
        outputFormat: 'markdown',
      },
      systemPrompt: '你是一位专业的职场写作助手，帮用户生成结构清晰、语言专业的周报。',
      promptTemplate: null,
      presetSkillId: null,
    },
    history: [],
  },
  {
    id: 'wf-3',
    name: '会议纪要',
    lastUsed: '上周',
    hoursSaved: 5,
    config: {
      modelConfig: {
        tier: 'simple',
        preferred_model: 'gpt-4o-mini',
        fallback_models: [],
        require_official_api: false,
      },
      ui: {
        inputs: [
          { key: 'transcript', label: '会议内容', type: 'textarea', placeholder: '粘贴会议录音转文字或手写笔记', required: true },
          { key: 'attendees', label: '参会人员', type: 'text', placeholder: '如：张三、李四、王五', required: false },
        ],
        outputFormat: 'markdown',
      },
      systemPrompt: '你是一位会议纪要整理专家，能够从杂乱的会议记录中提取关键信息。',
      promptTemplate: null,
      presetSkillId: null,
    },
    history: [],
  },
  {
    id: 'wf-4',
    name: '数据报表分析',
    lastUsed: '2周前',
    hoursSaved: 3,
    config: {
      modelConfig: {
        tier: 'deep',
        preferred_model: 'claude-opus-4-20250514',
        fallback_models: [],
        require_official_api: true,
      },
      ui: {
        inputs: [
          { key: 'file', label: '上传数据文件', type: 'file', accept: '.csv,.xlsx,.xls', required: true },
          { key: 'question', label: '你想了解什么', type: 'text', placeholder: '如：各月销售趋势是什么？', required: true },
        ],
        outputFormat: 'table',
      },
      systemPrompt: '你是一位数据分析专家，擅长从数据中发现洞察。',
      promptTemplate: null,
      presetSkillId: null,
    },
    history: [],
  },
]

export default function WorkspacePage() {
  const [workflows, setWorkflows] = useState(SAMPLE_WORKFLOWS)
  const [selectedId, setSelectedId] = useState<string | null>(
    SAMPLE_WORKFLOWS[0]?.id ?? null,
  )
  const [showAddPanel, setShowAddPanel] = useState(false)

  const sidebarItems: SidebarWorkflow[] = workflows.map((wf) => ({
    id: wf.id,
    name: wf.name,
  }))

  const selectedWorkflow = workflows.find((wf) => wf.id === selectedId) ?? null

  const handleSelect = (id: string) => {
    setSelectedId(id)
    track('workspace_open', { workflowId: id })
  }

  const handleRename = (id: string) => {
    const name = prompt('新名称：')
    if (!name?.trim()) return
    setWorkflows((prev) =>
      prev.map((wf) => (wf.id === id ? { ...wf, name: name.trim() } : wf)),
    )
  }

  const handleDeactivate = (id: string) => {
    setWorkflows((prev) => prev.filter((wf) => wf.id !== id))
    if (selectedId === id) {
      setSelectedId(workflows.find((wf) => wf.id !== id)?.id ?? null)
    }
  }

  const handleAdd = async (data: { description?: string; presetSkillId?: string }) => {
    const newWorkflow: WorkflowData = {
      id: `wf-${Date.now()}`,
      name: data.presetSkillId ?? data.description?.slice(0, 20) ?? '新 Workflow',
      config: {
        modelConfig: {
          tier: 'medium',
          preferred_model: 'claude-sonnet-4-20250514',
          fallback_models: [],
          require_official_api: false,
        },
        ui: {
          inputs: [
            { key: 'content', label: '输入内容', type: 'textarea', placeholder: '请输入…', required: true },
          ],
          outputFormat: 'markdown',
        },
        systemPrompt: `你是一个专业的AI助手，帮助用户完成${data.presetSkillId ?? data.description ?? '任务'}。`,
        promptTemplate: null,
        presetSkillId: data.presetSkillId ?? null,
      },
      history: [],
    }
    setWorkflows((prev) => [...prev, newWorkflow])
    setSelectedId(newWorkflow.id)
    track('workflow_add_complete', { name: newWorkflow.name })
  }

  const handleChipClick = (name: string) => {
    handleAdd({ presetSkillId: name })
  }

  return (
    <div className="flex h-[calc(100vh-56px)] flex-col md:flex-row">
      {workflows.length > 0 && (
        <WorkflowSidebar
          workflows={sidebarItems}
          selectedId={selectedId}
          onSelect={handleSelect}
          onAdd={() => setShowAddPanel(true)}
          onRename={handleRename}
          onDeactivate={handleDeactivate}
        />
      )}

      {workflows.length === 0 ? (
        <EmptyState onChipClick={handleChipClick} />
      ) : selectedWorkflow ? (
        <ExecutionArea key={selectedWorkflow.id} workflow={selectedWorkflow} />
      ) : (
        <div className="flex flex-1 items-center justify-center text-brand-text-tertiary">
          选择一个 Workflow 开始
        </div>
      )}

      <AddWorkflowPanel
        isOpen={showAddPanel}
        onClose={() => setShowAddPanel(false)}
        onAdd={handleAdd}
      />
    </div>
  )
}
