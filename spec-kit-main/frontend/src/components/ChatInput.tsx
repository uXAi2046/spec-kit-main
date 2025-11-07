import { useState } from 'react'
import type { KeyboardEvent } from 'react'

type Props = {
  onSend: (text: string) => void
  disabled?: boolean
}

export default function ChatInput({ onSend, disabled }: Props) {
  const [text, setText] = useState('')

  const submit = () => {
    const value = text.trim()
    if (!value) return
    onSend(value)
    setText('')
  }

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault()
      submit()
    }
  }

  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder={disabled ? '生成中…' : '输入你的问题（Cmd/Ctrl+Enter 发送）'}
        disabled={disabled}
        rows={3}
        style={{ flex: 1 }}
      />
      <button onClick={submit} disabled={disabled}>
        发送
      </button>
    </div>
  )
}
