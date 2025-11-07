# Implementation Plan: Deepthink Chat Web App

**Branch**: `[001-deepthink-chat]` | **Date**: 2025-11-06 | **Spec**: specs/001-deepthink-chat/spec.md
**Input**: Feature specification from `/specs/001-deepthink-chat/spec.md`

## Summary

构建一个类似 DeepSeek 的 AI 深度思考、支持“流式文字返回”的 Web 对话应用。用户可输入问题，AI 流式生成回答；可查看/删除历史并创建新对话。前端采用 Vite + React 实现，API 调用参考 GLM‑4.6 官方文档（模型 `glm-4.6`，支持 `stream: true` 与 `thinking: { type: "enabled" }`，Bearer 令牌鉴权）。参考文档：https://docs.bigmodel.cn/cn/guide/models/text/glm-4.6。

## Technical Context

**Language/Version**: TypeScript, React 18, Vite 5（NEEDS CLARIFICATION: Node 版本要求，建议 >=18）  
**Primary Dependencies**: React、Vite（最小依赖集；NEEDS CLARIFICATION: 是否引入 React Router 与状态管理库）  
**Storage**: 浏览器本地（IndexedDB/LocalStorage）或后端持久化（NEEDS CLARIFICATION: 是否需要登录绑定与云端历史）  
**Testing**: Vitest + React Testing Library（单元/契约/集成；测试先行）  
**Target Platform**: Web（现代浏览器，移动/桌面自适应）  
**Project Type**: web  
**Performance Goals**: 首段响应 ≤1s、滚动/动画 60fps、交互反馈 <100ms  
**Constraints**: 
- GLM‑4.6 API 需使用 `Authorization: Bearer <API_KEY>`；前端直连会泄露密钥（NEEDS CLARIFICATION: 是否允许后端代理）
- 流式实现使用 Fetch + ReadableStream；弱网需断点恢复或清晰失败反馈
- 设计与文案一致性（统一令牌与组件库）；可访问性默认开启

**Scale/Scope**: 初期单人/小规模用户，后续扩展至 10k 并发读（前端侧无状态；流式连接由后端或服务端代理扩展）

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- 代码质量（非协商）：小步提交、编译与测试全过；错误处理可调试，无静默异常（PASS 需在 CI 配置门禁）。
- 测试标准（TDD）：单元/契约/集成齐全；测试先行；不得跳过测试（PASS 需为关键流程编写契约与集成测试）。
- 用户体验一致性：统一组件与文案；默认可访问性与国际化；关键交互 <100ms（PASS 需定义设计令牌与 UI 约束）。
- 性能要求：首段响应 ≤1s、动画 60fps；建立性能基准与监测（PASS 需设定预算与度量方案）。
- 简洁性与可逆性：朴实方案优先；变更可回退；遵循既有模式（PASS 需最小依赖与简单结构）。

若任一门禁无法满足 → ERROR：需在计划中给出理由、替代方案与验证路径。

## Project Structure

### Documentation (this feature)

```text
specs/001-deepthink-chat/
├── plan.md              # 本文件
├── research.md          # Phase 0 输出（API/安全/流式实现研究）
├── data-model.md        # Phase 1 输出（会话/消息/流式状态）
├── quickstart.md        # Phase 1 输出（Vite+React 前端脚手架与运行）
├── contracts/           # Phase 1 输出（若采用后端代理，协议文档）
└── checklists/          # 质量检查清单
```

### Source Code (repository root)

```text
frontend/
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/        # API 客户端（直连或代理）
│   ├── store/           # （可选）状态管理
│   └── utils/
└── tests/
    ├── unit/
    ├── contract/
    └── integration/
```

**Structure Decision**: 采用单前端项目（Vite+React）。为保护 API Key，建议提供极简后端代理（/api/chat SSE/流式转发）；如用户坚持前端直连，则需采用临时令牌或服务端签名方案（NEEDS CLARIFICATION）。

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| 无后端代理直连大模型 | 快速 MVP | API Key 泄露风险高，安全与配额不可控 |
| 引入路由与状态管理 | 清晰页面与对话切换 | 复杂度可控且提升可维护性 |

## Implementation Strategy

### MVP First（User Story 1 Only）

1. 初始化 Vite+React 项目与基础页面（输入框、流式输出区、状态指示）。
2. 接入 GLM‑4.6 流式 API（`stream: true`，首段响应 ≤1s）。
3. 编写契约与集成测试（流式协议、错误处理、停止生成）。
4. 验证性能与交互预算（弱网容错与恢复）。

### Incremental Delivery

1. 历史列表与详情（分页/滚动载入）。
2. 删除与新建对话（确认、上下文独立）。
3. 可访问性与国际化细化（文案与键盘导航）。

### Parallel Team Strategy

- 测试与流式协议 → 组件与页面 → 历史与持久化 → 性能与可访问性。

---

## Phase 0: Outline & Research（生成 research.md）

- GLM‑4.6 流式调用参数与思考模式（`thinking: enabled`）。
- 前端流式实现（Fetch + ReadableStream/SSE）与错误/重试策略。
- API Key 安全：后端代理/服务端签名/临时令牌方案比较。
- 浏览器持久化与登录绑定策略（IndexedDB vs 后端存储）。

## Phase 1: Design & Contracts（生成 data-model.md、contracts/、quickstart.md）

- 数据模型：Conversation/Message/StreamSession 字段与状态机。
- 合同：若采用后端代理，定义 `/api/chat`（POST，流式返回）与历史 CRUD。否则记录直连方案的安全与限制。
- 快速上手：Vite 脚手架命令、开发与测试脚本、环境变量（`BIGMODEL_API_KEY`）。

## Notes

- 参考文档（GLM‑4.6）：https://docs.bigmodel.cn/cn/guide/models/text/glm-4.6
- 关键澄清沿用规格中的 3 项：登录绑定、保留期限、思考过程可见性；以及是否采用后端代理。