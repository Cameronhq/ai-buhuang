export async function streamWithCharLimit(
  stream: ReadableStream<Uint8Array>,
  charLimit: number,
  appendMsg: string,
): Promise<Response> {
  const reader = stream.getReader()
  const decoder = new TextDecoder()
  let totalChars = 0
  let truncated = false

  const output = new ReadableStream({
    async pull(controller) {
      const { done, value } = await reader.read()

      if (done) {
        if (truncated) {
          controller.enqueue(new TextEncoder().encode(appendMsg))
        }
        controller.close()
        return
      }

      const text = decoder.decode(value, { stream: true })
      const remaining = charLimit - totalChars

      if (remaining <= 0) {
        truncated = true
        controller.enqueue(new TextEncoder().encode(appendMsg))
        controller.close()
        reader.cancel()
        return
      }

      if (text.length > remaining) {
        controller.enqueue(new TextEncoder().encode(text.slice(0, remaining)))
        truncated = true
        controller.enqueue(new TextEncoder().encode(appendMsg))
        controller.close()
        reader.cancel()
        return
      }

      totalChars += text.length
      controller.enqueue(value)
    },
  })

  return new Response(output, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
