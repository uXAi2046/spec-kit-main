export type SSEOptions = {
  method?: string
  headers?: Record<string, string>
  body?: any
  signal?: AbortSignal
}

export async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init)
  if (!res.ok) {
    const message = await safeText(res)
    throw new HttpError(res.status, message || 'Request failed')
  }
  return res.json() as Promise<T>
}

export async function streamText(url: string, opts: SSEOptions, onChunk: (text: string) => void): Promise<void> {
  const res = await fetch(url, {
    method: opts.method ?? 'POST',
    headers: { 'Content-Type': 'application/json', ...(opts.headers ?? {}) },
    body: opts.body ? JSON.stringify(opts.body) : undefined,
    signal: opts.signal,
  })
  if (!res.ok || !res.body) {
    const message = await safeText(res)
    throw new HttpError(res.status || 0, message || 'Stream failed')
  }
  const reader = res.body.getReader()
  const decoder = new TextDecoder()
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    const chunk = decoder.decode(value, { stream: true })
    // If SSE, split by lines starting with 'data:'; otherwise emit raw chunk
    const lines = chunk.split('\n')
    for (const line of lines) {
      if (line.startsWith('data:')) {
        const payload = line.slice(5).trim()
        if (payload) onChunk(payload)
      } else if (line.trim()) {
        onChunk(line)
      }
    }
  }
}

async function safeText(res: Response): Promise<string | null> {
  try {
    return await res.text()
  } catch {
    return null
  }
}

export class HttpError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
    this.name = 'HttpError'
  }
}