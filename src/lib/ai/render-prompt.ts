export function renderPrompt(
  template: string,
  inputs: Record<string, string>,
): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
    const val = inputs[key]
    if (val === undefined || val === '') {
      console.warn(`[renderPrompt] Missing input key: ${key}`)
      return ''
    }
    return val
  })
}
