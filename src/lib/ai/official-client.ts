import { anthropic } from '@ai-sdk/anthropic'
import { streamText } from 'ai'

export async function callOfficialAnthropic(
  model: string,
  messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>,
): Promise<ReadableStream> {
  const result = streamText({
    model: anthropic(model),
    messages,
  })

  return result.textStream as unknown as ReadableStream
}
