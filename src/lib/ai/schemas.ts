import { z } from 'zod'

const InputFieldSchema = z.object({
  key: z.string(),
  label: z.string(),
  type: z.enum(['text', 'textarea', 'file', 'select']),
  placeholder: z.string().optional(),
  required: z.boolean(),
  options: z.array(z.string()).optional(),
  accept: z.string().optional(),
  default_value: z.string().optional(),
})

const ModelConfigSchema = z.object({
  tier: z.enum(['simple', 'medium', 'complex', 'deep']),
  preferred_model: z.string(),
  fallback_models: z.array(z.string()),
  require_official_api: z.boolean(),
})

const WorkflowConfigSchema = z.object({
  modelConfig: ModelConfigSchema,
  ui: z.object({
    inputs: z.array(InputFieldSchema),
    outputFormat: z.enum(['markdown', 'table', 'text', 'file']),
  }),
  systemPrompt: z.string(),
  promptTemplate: z.string().nullable(),
  presetSkillId: z.string().nullable(),
})

const DiagnosisWorkflowSchema = z.object({
  name: z.string(),
  description: z.string(),
  hoursPerWeek: z.number().min(0),
  config: WorkflowConfigSchema,
})

export const DiagnosisResultSchema = z.object({
  efficiencyScore: z.number().min(0).max(100),
  hoursSavedPerWeek: z.number().min(0),
  workflows: z.array(DiagnosisWorkflowSchema).min(1).max(5),
  additionalOpportunities: z.number().min(0),
})

const WorkflowStepSchema = z.object({
  name: z.string().min(1),
  timePerWeekHours: z.number().min(0),
  inputFormat: z.string(),
  outputFormat: z.string(),
  painPoint: z.string(),
})

export const UserProfileSchema = z.object({
  industry: z.string().min(1),
  jobTitle: z.string().min(1),
  selectedWorkflows: z.array(WorkflowStepSchema).min(1).max(5),
  aiProficiency: z.enum(['none', 'basic', 'intermediate', 'advanced']),
  toolsUsed: z.array(z.string()),
  quizScore: z.number().optional(),
  threatScore: z.number().optional(),
})
