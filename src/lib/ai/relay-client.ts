export interface RelayRequest {
  model: string
  messages: Array<{ role: string; content: string }>
  stream?: boolean
  max_tokens?: number
}

export interface RelayResponse {
  stream: ReadableStream
  usage?: { input_tokens: number; output_tokens: number }
}

const RELAY_BASE_URL = process.env.AI_RELAY_URL ?? 'https://relay.example.com'
const RELAY_API_KEY = process.env.AI_RELAY_KEY ?? ''

export async function callRelay(req: RelayRequest): Promise<RelayResponse> {
  const res = await fetch(`${RELAY_BASE_URL}/v1/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${RELAY_API_KEY}`,
    },
    body: JSON.stringify({
      model: req.model,
      messages: req.messages,
      stream: req.stream ?? true,
      max_tokens: req.max_tokens ?? 4096,
    }),
  })

  if (!res.ok || !res.body) {
    throw new Error(`Relay error: ${res.status} ${res.statusText}`)
  }

  return { stream: res.body }
}
