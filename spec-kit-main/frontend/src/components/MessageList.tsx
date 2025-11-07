import type { Message } from '../services/chat'

type Props = {
  messages: Message[]
}

export default function MessageList({ messages }: Props) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {messages.map((m, idx) => (
        <div
          key={idx}
          style={{
            alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
            maxWidth: '80%',
            padding: '8px 12px',
            borderRadius: 8,
            background: m.role === 'user' ? '#e6f0ff' : '#f6f6f6',
            whiteSpace: 'pre-wrap',
          }}
        >
          {m.content || (m.role === 'assistant' ? '…' : '')}
        </div>
      ))}
    </div>
  )
}