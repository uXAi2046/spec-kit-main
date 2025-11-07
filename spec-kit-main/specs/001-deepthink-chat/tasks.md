---

description: "Tasks for Deepthink Chat Web App feature implementation"
---

# Tasks: Deepthink Chat Web App

**Input**: Design documents from `specs/001-deepthink-chat/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/

**Tests**: 本特性为非平凡功能，测试为强制要求。请先编写测试并确保其失败，然后实现功能直至通过（红→绿→重构）。

**Organization**: 任务按用户故事分组，保证每个故事可独立实现与测试。

## Format: `[ID] [P?] [Story] Description`

- **[P]**: 可并行执行（不同文件、无未完成依赖）
- **[Story]**: 归属的用户故事（US1/US2/US3）
- 描述中必须包含精确文件路径（相对仓库根）

---

## Phase 1: Setup (共享基础设施)

**Purpose**: 项目初始化与基本结构

- [ ] T001 Create project structure per implementation plan in `frontend/`
- [ ] T002 Initialize TypeScript Vite+React project in `frontend/`
- [ ] T003 [P] Configure ESLint + Prettier in `frontend/.eslintrc.cjs` and `frontend/.prettierrc`
- [ ] T004 [P] Setup Vitest + React Testing Library in `frontend/vite.config.ts` and `frontend/tests/setup.ts`
- [ ] T005 [P] Create environment template `frontend/.env.example` (e.g. `VITE_API_BASE_URL`)

---

## Phase 2: Foundational (阻塞前置条件)

**Purpose**: 在开始用户故事前必须完成的核心基础设施

**⚠️ CRITICAL**: 未完成本阶段不得启动任何用户故事工作

- [ ] T006 Setup HTTP client and SSE helper in `frontend/src/services/http.ts`
- [ ] T007 [P] Implement error utility and typed errors in `frontend/src/utils/error.ts`
- [ ] T008 [P] Initialize lightweight app state (context/hooks) in `frontend/src/store/index.ts`
- [ ] T009 Create base UI tokens/components in `frontend/src/components/ui/` (Spinner, Button)
- [ ] T010 Setup routes/shell in `frontend/src/App.tsx` and `frontend/src/pages/`

**Checkpoint**: Foundation ready — 用户故事可并行开始

---

## Phase 3: User Story 1 - 发起深度思考对话并流式查看回答 (Priority: P1) 🎯 MVP

**Goal**: 用户可输入问题并看到“思考中”与流式文本返回，支持停止与新建，不影响历史。

**Independent Test**: 输入后 ≤1s 出现首段响应；弱网下清晰失败与重试；停止保留已生成内容。

### Tests for User Story 1 (MANDATORY - write first) ⚠️

- [ ] T011 [P] [US1] Contract test for `/api/chat` SSE in `frontend/tests/contract/chat.contract.test.ts`
- [ ] T012 [P] [US1] Integration test for streaming UI in `frontend/tests/integration/chat.streaming.test.ts`

### Implementation for User Story 1

- [ ] T013 [P] [US1] Implement `ChatService.startStream` in `frontend/src/services/chat.ts`
- [ ] T014 [P] [US1] Create `ChatInput` in `frontend/src/components/ChatInput.tsx`
- [ ] T015 [P] [US1] Create `ChatView` streaming viewport in `frontend/src/components/ChatView.tsx`
- [ ] T016 [US1] Compose `ChatPage` wiring in `frontend/src/pages/ChatPage.tsx`
- [ ] T017 [US1] Implement Stop control in `frontend/src/components/StopButton.tsx`
- [ ] T018 [US1] Add thinking indicator in `frontend/src/components/ThinkingIndicator.tsx`
- [ ] T019 [US1] Validation & error handling in `frontend/src/pages/ChatPage.tsx`
- [ ] T020 [US1] Audit logging for streaming events in `frontend/src/utils/audit.ts`

**Checkpoint**: User Story 1 可独立运行与测试（MVP）

---

## Phase 4: User Story 2 - 查看对话历史与详情 (Priority: P2)

**Goal**: 用户可查看对话列表并进入详情查看完整消息序列，支持分页/滚动与筛选。

**Independent Test**: 列表加载与详情打开独立可测；返回列表状态保持。

### Tests for User Story 2 (MANDATORY - write first) ⚠️

- [ ] T021 [P] [US2] Integration test for history list/detail in `frontend/tests/integration/history.test.ts`

### Implementation for User Story 2

- [ ] T022 [P] [US2] Create `Conversation` model in `frontend/src/models/conversation.ts`
- [ ] T023 [P] [US2] Create `Message` model in `frontend/src/models/message.ts`
- [ ] T024 [US2] Implement `HistoryService` with provider pattern in `frontend/src/services/history/index.ts`
- [ ] T025 [P] [US2] Implement `ApiHistoryProvider` in `frontend/src/services/history/api.ts`
- [ ] T026 [P] [US2] Implement `LocalHistoryProvider` (IndexedDB) in `frontend/src/services/history/local.ts`
- [ ] T027 [US2] Create `ConversationListPage` in `frontend/src/pages/ConversationListPage.tsx`
- [ ] T028 [US2] Create `ConversationDetailPage` in `frontend/src/pages/ConversationDetailPage.tsx`
- [ ] T029 [US2] Implement search/sort filter in `frontend/src/components/HistoryFilter.tsx`
- [ ] T030 [US2] Implement pagination/infinite scroll in `frontend/src/components/InfiniteList.tsx`
- [ ] T031 [US2] Persist message creation/update counts in `frontend/src/services/history/index.ts`

**Checkpoint**: User Stories 1 与 2 独立可运行

---

## Phase 5: User Story 3 - 删除历史与新建对话 (Priority: P3)

**Goal**: 用户可删除对话（确认）并新建独立会话；上下文互不影响。

**Independent Test**: 删除后列表与详情均移除；新建会话可独立流式生成。

### Tests for User Story 3 (MANDATORY - write first) ⚠️

- [ ] T032 [P] [US3] Integration test for delete/new in `frontend/tests/integration/delete_create.test.ts`

### Implementation for User Story 3

- [ ] T033 [US3] Implement delete conversation in `frontend/src/services/history/index.ts`
- [ ] T034 [US3] Add delete confirm dialog in `frontend/src/components/ConfirmDialog.tsx`
- [ ] T035 [US3] Implement new conversation button/route in `frontend/src/components/NewConversationButton.tsx`
- [ ] T036 [US3] Ensure context isolation in `frontend/src/pages/ChatPage.tsx`

**Checkpoint**: 所有用户故事独立可运行

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: 跨故事的改进与收尾

- [ ] T037 [P] Documentation updates in `specs/001-deepthink-chat/quickstart.md`
- [ ] T038 Code cleanup and refactoring across `frontend/src/`
- [ ] T039 Performance optimization for streaming UI in `frontend/src/components/`
- [ ] T040 [P] Additional unit tests in `frontend/tests/unit/`
- [ ] T041 Security hardening for API calls in `frontend/src/services/`
- [ ] T042 Run quickstart validation scripts following `specs/001-deepthink-chat/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- Setup (Phase 1): 无依赖，可立即开始
- Foundational (Phase 2): 依赖 Setup 完成，阻塞所有用户故事
- User Stories (Phase 3+): 依赖 Foundational 完成；之后可并行或按优先级顺序（P1 → P2 → P3）
- Polish (Final Phase): 依赖所有目标用户故事完成

### User Story Dependencies

- User Story 1 (P1): Foundational 完成后可开始；不依赖其他故事
- User Story 2 (P2): Foundational 完成后可开始；可与 US1 集成但需保持独立可测
- User Story 3 (P3): Foundational 完成后可开始；与 US1/US2 集成但需保持独立可测

### Within Each User Story

- 测试先行并确保失败 → 实现 → 通过 → 重构
- 模型先于服务，服务先于页面/端点
- 核心实现后再做集成
- 当前故事完成再进入下一优先级

### Parallel Opportunities

- 所有标记 [P] 的任务均可并行执行（不同文件，无未完成依赖）
- Foundational 完成后，不同用户故事可并行开发
- 同一故事内的模型/组件标记 [P] 可并行
- 测试任务标记 [P] 可并行执行

---

## Parallel Example: User Story 1

```bash
# 并行运行 US1 契约与集成测试（测试先行）
Task: "Contract test for /api/chat in frontend/tests/contract/chat.contract.test.ts"
Task: "Integration test for streaming UI in frontend/tests/integration/chat.streaming.test.ts"

# 并行开发 US1 的组件
Task: "Create ChatInput in frontend/src/components/ChatInput.tsx"
Task: "Create ChatView in frontend/src/components/ChatView.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. 完成 Phase 1: Setup
2. 完成 Phase 2: Foundational（阻塞）
3. 完成 Phase 3: User Story 1（MVP）
4. 停止并验证：独立测试 US1
5. 准备部署/演示

### Incremental Delivery

1. 完成 Setup + Foundational → 基础就绪
2. 添加 US1 → 独立测试 → 部署/演示（MVP）
3. 添加 US2 → 独立测试 → 部署/演示
4. 添加 US3 → 独立测试 → 部署/演示

### Parallel Team Strategy

1. 团队共同完成 Setup + Foundational
2. Foundational 完成后：
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. 各故事独立完成并集成

---

## Notes

- [P] 任务 = 不同文件、无未完成依赖
- [Story] 标签用于追踪与独立测试
- 每个用户故事应可独立完成与验证
- 确认测试失败后再实施
- 每个任务或逻辑组完成后提交
- 遵循 `specs/001-deepthink-chat/plan.md` 的技术栈与结构