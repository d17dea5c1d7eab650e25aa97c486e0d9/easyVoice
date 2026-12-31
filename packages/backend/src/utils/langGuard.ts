/** Strip ```json fences / leading prose so JSON.parse can succeed (#71). */
export function extractJsonPayload(content: string): string {
  const trimmed = (content || '').trim()
  if (!trimmed) return trimmed

  const fence = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i)
  if (fence) return fence[1].trim()

  // Content may wrap the object with prose; take the outermost JSON object/array.
  const objStart = trimmed.indexOf('{')
  const arrStart = trimmed.indexOf('[')
  let start = -1
  if (objStart >= 0 && arrStart >= 0) start = Math.min(objStart, arrStart)
  else start = Math.max(objStart, arrStart)
  if (start < 0) return trimmed

  const open = trimmed[start]
  const close = open === '{' ? '}' : ']'
  const end = trimmed.lastIndexOf(close)
  if (end > start) return trimmed.slice(start, end + 1)
  return trimmed
}

export function parseLLMJsonContent(content: string): unknown {
  return JSON.parse(extractJsonPayload(content))
}
