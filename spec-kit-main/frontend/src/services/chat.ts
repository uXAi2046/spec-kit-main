import { AppConfig } from '../config'
import { streamText } from './http'

export type Role = 'user' | 'assistant' | 'system'

export type Message = {
  role: Role
  content: string
}

export type ChatRequest = {
  messages: Message[]
  model: string
  thinking?: { type: string }
  stream?: boolean
}

export async function startChatStream(
  req: ChatRequest,
  onChunk: (text: string) => void,
  signal?: AbortSignal,
) {
  const url = `${AppConfig.apiBaseUrl}/chat`
  await streamText(url, { method: 'POST', body: { ...req, stream: true }, signal }, onChunk)
}