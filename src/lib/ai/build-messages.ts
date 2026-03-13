import type { WorkflowConfig } from '@/types'
import { renderPrompt } from './render-prompt'

interface TextPart {
  type: 'text'
  text: string
}

interface ImagePart {
  type: 'image'
  image: string
}

export type ContentPart = TextPart | ImagePart

export interface Message {
  role: 'system' | 'user'
  content: string | ContentPart[]
}

export function buildMessages(
  config: WorkflowConfig,
  inputs: Record<string, string | { name: string; dataUrl: string }>,
): Message[] {
  const messages: Message[] = [
    { role: 'system', content: config.systemPrompt },
  ]

  const textInputs: Record<string, string> = {}
  const fileParts: ContentPart[] = []

  for (const field of config.ui.inputs) {
    const value = inputs[field.key]
    if (value === undefined) continue

    if (typeof value === 'string') {
      textInputs[field.key] = value
    } else {
      fileParts.push({ type: 'image', image: value.dataUrl })
      textInputs[field.key] = `[file: ${value.name}]`
    }
  }

  const userText = config.promptTemplate
    ? renderPrompt(config.promptTemplate, textInputs)
    : Object.entries(textInputs)
        .map(([key, val]) => `${key}: ${val}`)
        .join('\n')

  if (fileParts.length > 0) {
    messages.push({
      role: 'user',
      content: [{ type: 'text', text: userText }, ...fileParts],
    })
  } else {
    messages.push({ role: 'user', content: userText })
  }

  return messages
}
