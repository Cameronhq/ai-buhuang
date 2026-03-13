'use client'

import { useParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import { WorkflowSidebar, type SidebarWorkflow } from '@/components/workspace/WorkflowSidebar'
import { ExecutionArea, type WorkflowData } from '@/components/workspace/ExecutionArea'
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
      modelConfig: { tier: 'complex', preferred_model: 'claude-sonnet-4-20250514', fallback_models: [], require_official_api: false },
      ui: {
        inputs: [
          { key: 'competitor', label: '竞品公司名称', type: 'text', placeholder: '如：字节跳动', required: true },
          { key: 'focus', label: '分析维度', type: 'select', required: true, options: ['产品功能', '市场策略', '技术架构', '商业模式'] },
          { key: 'context', label: '补充说明', type: 'textarea', placeholder: '任何额外的背景信息', required: false },
        ],
        outputFormat: 'markdown',
      },
      systemPrompt: '你是一位资深行业分析师。',
      promptTemplate: '请帮我分析{{competitor}}的{{focus}}。{{context}}',
      presetSkillId: null,
    },
    history: [],
  },
  {
    id: 'wf-2',
    name: '周报生成',
    lastUsed: '3天前',
    hoursSaved: 8,
    config: {
      modelConfig: { tier: 'medium', preferred_model: 'claude-sonnet-4-20250514', fallback_models: [], require_official_api: false },
      ui: {
        inputs: [
          { key: 'tasks', label: '本周完成的工作', type: 'textarea', placeholder: '用列表描述', required: true },
        ],
        outputFormat: 'markdown',
      },
      systemPrompt: '你是一位职场写作助手。',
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
      modelConfig: { tier: 'simple', preferred_model: 'gpt-4o-mini', fallback_models: [], require_official_api: false },
      ui: {
        inputs: [
          { key: 'transcript', label: '会议内容', type: 'textarea', placeholder: '粘贴会议记录', required: true },
        ],
        outputFormat: 'markdown',
      },
      systemPrompt: '你是一位会议纪要整理专家。',
      promptTemplate: null,
      presetSkillId: null,
    },
    history: [],
  },
]

export default function WorkflowByIdPage() {
  const params = useParams()
  const id = params.id as string

  const [workflows, setWorkflows] = useState(SAMPLE_WORKFLOWS)
  const [selectedId, setSelectedId] = useState<string | null>(id)
  const [showAddPanel, setShowAddPanel] = useState(false)

  useEffect(() => {
    setSelectedId(id)
    track('workspace_open', { workflowId: id })
  }, [id])

  const sidebarItems: SidebarWorkflow[] = workflows.map((wf) => ({
    id: wf.id,
    name: wf.name,
  }))

  const selectedWorkflow = workflows.find((wf) => wf.id === selectedId) ?? null

  const handleRename = (wfId: string) => {
    const name = prompt('新名称：')
    if (!name?.trim()) return
    setWorkflows((prev) =>
      prev.map((wf) => (wf.id === wfId ? { ...wf, name: name.trim() } : wf)),
    )
  }

  const handleDeactivate = (wfId: string) => {
    setWorkflows((prev) => prev.filter((wf) => wf.id !== wfId))
    if (selectedId === wfId) {
      setSelectedId(workflows.find((wf) => wf.id !== wfId)?.id ?? null)
    }
  }

  const handleAdd = async (data: { description?: string; presetSkillId?: string }) => {
    const newWorkflow: WorkflowData = {
      id: `wf-${Date.now()}`,
      name: data.presetSkillId ?? data.description?.slice(0, 20) ?? '新 Workflow',
      config: {
        modelConfig: { tier: 'medium', preferred_model: 'claude-sonnet-4-20250514', fallback_models: [], require_official_api: false },
        ui: {
          inputs: [{ key: 'content', label: '输入内容', type: 'textarea', placeholder: '请输入…', required: true }],
          outputFormat: 'markdown',
        },
        systemPrompt: `你是一个AI助手，帮助完成${data.presetSkillId ?? data.description ?? '任务'}。`,
        promptTemplate: null,
        presetSkillId: data.presetSkillId ?? null,
      },
      history: [],
    }
    setWorkflows((prev) => [...prev, newWorkflow])
    setSelectedId(newWorkflow.id)
  }

  return (
    <div className="flex h-[calc(100vh-56px)] flex-col md:flex-row">
      <WorkflowSidebar
        workflows={sidebarItems}
        selectedId={selectedId}
        onSelect={setSelectedId}
        onAdd={() => setShowAddPanel(true)}
        onRename={handleRename}
        onDeactivate={handleDeactivate}
      />

      {selectedWorkflow ? (
        <ExecutionArea key={selectedWorkflow.id} workflow={selectedWorkflow} />
      ) : (
        <div className="flex flex-1 items-center justify-center text-brand-text-tertiary">
          未找到该 Workflow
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
