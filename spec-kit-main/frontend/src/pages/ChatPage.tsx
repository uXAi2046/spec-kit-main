import { useEffect, useMemo, useRef, useState } from 'react'
import ChatInput from '../components/ChatInput'
import MessageList from '../components/MessageList'
import { AppConfig } from '../config'
import type { Message } from '../services/chat'
import { startChatStream } from '../services/chat'

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [streaming, setStreaming] = useState(false)
  const abortRef = useRef<AbortController | null>(null)

  const model = useMemo(() => 'glm-4.6', [])
  const thinking = useMemo(() => (AppConfig.enableThinking ? { type: 'enabled' } : undefined), [])

  useEffect(() => {
    const el = document.getElementById('chat-bottom')
    el?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages])

  const onSend = async (text: string) => {
    if (streaming) return
    // append user message
    const next: Message[] = [...messages, { role: 'user', content: text }]
    // append assistant placeholder
    next.push({ role: 'assistant', content: '' })
    setMessages(next)
    setStreaming(true)
    const controller = new AbortController()
    abortRef.current = controller
    try {
      await startChatStream(
        { messages: next.filter((m) => m.role !== 'assistant'), model, thinking, stream: true },
        (chunk) => {
          setMessages((curr) => {
            const idx = curr.findIndex((m) => m.role === 'assistant' && m.content !== undefined)
            if (idx >= 0) {
              const updated = [...curr]
              updated[idx] = { ...updated[idx], content: (updated[idx].content || '') + chunk }
              return updated
            }
            return curr
          })
        },
        controller.signal,
      )
    } catch (err) {
      setMessages((curr) => [...curr, { role: 'system', content: `错误：${(err as Error).message}` }])
    } finally {
      setStreaming(false)
      abortRef.current = null
    }
  }

  const onStop = () => {
    abortRef.current?.abort()
  }

  const onNew = () => {
    setMessages([])
    setStreaming(false)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <header style={{ padding: '12px 16px', borderBottom: '1px solid #eee' }}>
        <strong>Deepthink Chat</strong>
      </header>
      <main style={{ flex: 1, padding: 16, overflow: 'auto' }}>
        <MessageList messages={messages} />
        <div id="chat-bottom" />
      </main>
      <footer style={{ padding: 16, borderTop: '1px solid #eee', display: 'flex', gap: 8 }}>
        <ChatInput onSend={onSend} disabled={streaming} />
        <button onClick={onStop} disabled={!streaming}>
          停止
        </button>
        <button onClick={onNew} disabled={streaming}>
          新对话
        </button>
      </footer>
    </div>
  )
}