# Quickstart: Deepthink Chat Web App

## Prerequisites
- Node.js >= 18（NEEDS CLARIFICATION）
- 设置环境变量：`BIGMODEL_API_KEY`（后端代理读取）

## Frontend Setup (Vite + React)
```bash
npm create vite@latest frontend -- --template react-ts
cd frontend
npm install
npm install -D vitest @testing-library/react @testing-library/jest-dom
```

## Run & Test
```bash
npm run dev
npm run test
```

## Streaming Client Sketch
- 使用 `fetch` 并读取 `ReadableStream`；为弱网与中断提供重试与停止按钮。

## Notes
- GLM‑4.6 API 参考：https://docs.bigmodel.cn/cn/guide/models/text/glm-4.6
- 安全：前端不应持有真实 API Key；通过后端代理转发。