import type { ModelTier } from '@/types'

interface ModelEntry {
  provider: 'anthropic' | 'openai'
  model: string
  inputCostPer1k: number
  outputCostPer1k: number
}

export const MODEL_MAP: Record<ModelTier, ModelEntry> = {
  simple: {
    provider: 'openai',
    model: 'gpt-4o-mini',
    inputCostPer1k: 0.00015,
    outputCostPer1k: 0.0006,
  },
  medium: {
    provider: 'anthropic',
    model: 'claude-sonnet-4-20250514',
    inputCostPer1k: 0.003,
    outputCostPer1k: 0.015,
  },
  complex: {
    provider: 'anthropic',
    model: 'claude-sonnet-4-20250514',
    inputCostPer1k: 0.003,
    outputCostPer1k: 0.015,
  },
  deep: {
    provider: 'anthropic',
    model: 'claude-opus-4-20250514',
    inputCostPer1k: 0.015,
    outputCostPer1k: 0.075,
  },
}

export function calcCostUsd(
  tier: ModelTier,
  inputTokens: number,
  outputTokens: number,
): number {
  const entry = MODEL_MAP[tier]
  return (
    (inputTokens / 1000) * entry.inputCostPer1k +
    (outputTokens / 1000) * entry.outputCostPer1k
  )
}

export async function routeAndExecute(
  _tier: ModelTier,
  _messages: Array<{ role: string; content: string }>,
): Promise<ReadableStream> {
  // TODO: implement real routing to relay or official client
  throw new Error('routeAndExecute not yet implemented')
}
