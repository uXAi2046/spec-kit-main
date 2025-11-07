# Research: Deepthink Chat Web App

**Date**: 2025-11-06  
**Branch**: 001-deepthink-chat  
**Spec**: specs/001-deepthink-chat/spec.md

## Topics & Findings

### GLM-4.6 流式调用与思考模式
- 模型：`glm-4.6`，支持 `stream: true` 与 `thinking: { type: "enabled" }`；鉴权使用 `Authorization: Bearer <API_KEY>`。
- 最大 tokens：`max_tokens` 可设置（文档示例 65536）；温度可配置。
- 决策：前端调用通过后端代理转发，避免泄露密钥；响应以 SSE/分块传输流式到前端。
- 参考：GLM‑4.6 官方文档（https://docs.bigmodel.cn/cn/guide/models/text/glm-4.6）。

### 前端流式实现方案
- 首选 Fetch + ReadableStream 解析分块文本；回退方案：SSE。
- 中断与恢复：提供停止生成、错误提示与重试；弱网下可断点续传（后端维护生成会话）。
- UI 反馈："思考中"→首块响应≤1s→持续流式→完成/停止。

### 安全与密钥管理
- 风险：前端直连泄露密钥、配额不可控。
- 方案：后端代理（隐藏密钥），或使用服务端签名/临时令牌；默认采用代理。

### 持久化与登录绑定
- 匿名模式：本地存储（IndexedDB）快速 MVP。
- 登录绑定：云端持久化（数据库）支持跨设备历史；需后端与鉴权。
- 决策：NEEDS CLARIFICATION（是否要求登录绑定与保留期限）。

## Decisions
- 采用后端代理隐藏密钥；前端以流式协议接入。
- UI 以状态机驱动，严格遵循性能与一致性预算。

## Alternatives Considered
- 纯前端直连：安全不可接受（API Key 暴露）。
- WebSocket：可行但与服务端 API 契约需匹配；优先使用 HTTP 流式。