export type ModelTier = 'simple' | 'medium' | 'complex' | 'deep'

export interface ModelConfig {
  tier: ModelTier
  preferred_model: string
  fallback_models: string[]
  require_official_api: boolean
}

export interface InputField {
  key: string
  label: string
  type: 'text' | 'textarea' | 'file' | 'select'
  placeholder?: string
  required: boolean
  options?: string[]
  accept?: string
  default_value?: string
}

export type OutputFormat = 'markdown' | 'table' | 'text' | 'file'

export interface WorkflowConfig {
  modelConfig: ModelConfig
  ui: {
    inputs: InputField[]
    outputFormat: OutputFormat
  }
  systemPrompt: string
  promptTemplate: string | null
  presetSkillId: string | null
}

export interface DiagnosisWorkflow {
  name: string
  description: string
  hoursPerWeek: number
  config: WorkflowConfig
}

export interface DiagnosisResult {
  efficiencyScore: number
  hoursSavedPerWeek: number
  workflows: DiagnosisWorkflow[]
  additionalOpportunities: number
}

export interface WorkflowStep {
  name: string
  timePerWeekHours: number
  inputFormat: string
  outputFormat: string
  painPoint: string
}

export interface UserProfile {
  industry: string
  jobTitle: string
  selectedWorkflows: WorkflowStep[]
  aiProficiency: 'none' | 'basic' | 'intermediate' | 'advanced'
  toolsUsed: string[]
  quizScore?: number
  threatScore?: number
}

export interface PresetSkill {
  id: string
  name: string
  matchRules: {
    inputFormat: string[]
    outputFormat: string[]
    taskTypes: string[]
  }
  execution: {
    modelConfig: ModelConfig
    systemPrompt: string
    inputs: InputField[]
    outputFormat: OutputFormat
  }
}

export type CreditTransactionType =
  | 'earn_register' | 'earn_diagnosis' | 'earn_referral_register'
  | 'earn_referral_diagnosis' | 'earn_daily_login' | 'earn_community_case'
  | 'earn_purchase' | 'earn_subscribe' | 'earn_refund'
  | 'spend_simple' | 'spend_medium' | 'spend_complex' | 'spend_deep'

export const CREDIT_COST: Record<ModelTier, number> = {
  simple: 1,
  medium: 5,
  complex: 8,
  deep: 12,
}

export interface CaseCard {
  id: string
  industry: string
  jobTitle: string
  workflowName: string
  timeBefore: string
  timeAfter: string
  hoursSavedPerWeek: number
  beforeDesc: string
  afterDesc: string
  isSeedContent: boolean
}
