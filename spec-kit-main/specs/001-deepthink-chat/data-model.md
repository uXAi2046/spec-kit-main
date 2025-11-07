# Data Model: Deepthink Chat Web App

## Entities

### Conversation
- id: string
- title: string (自动生成或首条消息截取)
- created_at: ISO datetime
- updated_at: ISO datetime
- message_count: number

### Message
- id: string
- conversation_id: string
- sender: enum("user","ai")
- content: string
- status: enum("generating","completed","failed")
- created_at: ISO datetime

### StreamSession
- id: string
- conversation_id: string
- state: enum("thinking","streaming","stopped","completed","failed")
- start_time: ISO datetime
- end_time: ISO datetime (nullable)

## Validation Rules
- Message.content 非空；长度与特殊字符限制按前端校验与后端策略。
- 会话删除需级联删除消息与流式会话（或软删除，NEEDS CLARIFICATION）。

## State Transitions
- thinking → streaming → completed | stopped | failed