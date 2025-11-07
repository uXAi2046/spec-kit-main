# Glm4.6-DeepThink Constitution

## Core Principles

### 代码质量（非协商）
朴实清晰、便于维护与测试：
- 单一职责，避免过早抽象，意图可读可审查。
- 组合优先继承，接口优先单例，依赖显式注入。
- 每次提交必须编译成功、通过所有现有测试与格式/检查。
- 错误处理尽早失败，消息可调试，严禁静默吞异常。
- 提交信息解释“为什么”，保持小步可逆变更。
（理由：降低长期复杂度，提升可读性与可测试性。）

### 测试标准（测试驱动）
以测试驱动保障质量与演进安全：
- TDD：先写测试（红）→ 实现（绿）→ 重构（保持绿）。
- 测行为不测实现；测试名清晰；尽量一个断言。
- 必备类型：单元、契约（接口/边界）、集成（关键流程）。
- 测试必须确定性；不得跳过或禁用；新增功能必须有测试。
- CI 门禁：测试失败阻塞合并；覆盖率与关键路径门槛由计划明确。
（理由：确保可回归与信心，避免回归风险。）

### 用户体验一致性
一致的体验降低认知负担：
- 统一设计令牌与组件库；交互/文案保持一致性。
- 可访问性与国际化为默认要求；错误信息友好明确。
- 性能与响应一致（关键交互 <100ms、动画/滚动 60fps 目标）。
- 以项目“快速上手/运行时指导”规范一致性实践。
（理由：提升满意度与可用性，减少惊喜式行为。）

### 性能要求
为规模化与良好体验设定可度量目标：
- 每个功能须在计划中定义性能预算与度量方法。
- 参考基准：后端 p95 延迟 <200ms；前端关键交互 <100ms；动画 60fps。
- 资源预算：常驻内存 <100MB（服务视情境）；并发与吞吐目标明确。
- 建立性能基准与监测；优化以数据驱动。
（理由：防止性能回归并确保稳定体验。）

### 简洁性与可逆性
选择最简单可行方案并确保可回退：
- 朴实方案优先，避免花哨技巧与过度抽象。
- 小步提交、渐进优化、变更可回退。
- 一致性优先于新奇，遵循项目既有模式与工具。
（理由：降低复杂度与风险，便于长期维护。）

## 附加约束与安全要求

安全与合规作为基础约束：
- 输入校验、结构化日志、最小权限、依赖更新；严禁明文秘钥。
- 保留审计记录与变更说明；错误上下文便于定位与追踪。
- 部署配置分环境管理；回滚策略明确；自动化检查与只读文档。

## 开发流程与质量关卡

以门禁确保交付质量：
- Definition of Done：测试编写并通过；无格式/检查警告；提交信息清晰。
- 评审门禁：代码质量、测试完整性、UX 一致性、性能预算达标。
- 结构化任务：按用户故事独立实现与测试；记录度量与门槛。
- 复杂度跟踪：违反宪章时，计划中记录并说明替代方案被拒绝原因。

## Governance
<!-- Example: Constitution supersedes all other practices; Amendments require documentation, approval, migration plan -->

宪章治理与版本策略：
- 宪章高于其他实践；修订需提交 PR，附影响说明与迁移计划。
- 语义化版本：
  - MAJOR：不兼容的治理或原则移除/重定义。
  - MINOR：新增原则或显著扩展指导。
  - PATCH：澄清措辞、错别字、非语义性优化。
- 合规评审：每季度或重大版本前进行；CI 强制检查执行宪章门禁。
- 运行时指导：参考项目快速上手与运行时指导文档（例如 `specs/quickstart.md`）。

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): 初次采纳日期未知 | **Last Amended**: 2025-11-06
<!-- Sync Impact Report
Version change: N/A → 1.0.0

Modified principles:
- PRINCIPLE_1_NAME → 代码质量（非协商）
- PRINCIPLE_2_NAME → 测试标准（测试驱动）
- PRINCIPLE_3_NAME → 用户体验一致性
- PRINCIPLE_4_NAME → 性能要求
- PRINCIPLE_5_NAME → 简洁性与可逆性

Added sections:
- 附加约束与安全要求（由占位符定义为具体内容）
- 开发流程与质量关卡（由占位符定义为具体内容）

Removed sections:
- 无

Templates requiring updates:
- .specify/templates/plan-template.md ✅ updated（移除过时 commands 路径引用）
- .specify/templates/spec-template.md ✅ aligned（与新原则无冲突）
- .specify/templates/tasks-template.md ✅ updated（测试默认强制、测试先行）
- .claude/commands/speckit.constitution.md ⚠ pending（存在代理特定命名，保持不变）

Follow-up TODOs:
- RATIFICATION_DATE 需项目决定后补充。
- 建立项目级运行时指导文档（如 `docs/quickstart.md`）。
-->
