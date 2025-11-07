const baseUrl = import.meta.env.VITE_API_BASE_URL || '/api'
const timeoutMs = Number(import.meta.env.VITE_API_TIMEOUT_MS || 30000)
const enableThinking = String(import.meta.env.VITE_ENABLE_THINKING || 'true') === 'true'

export const AppConfig = {
  apiBaseUrl: baseUrl,
  apiTimeoutMs: timeoutMs,
  enableThinking,
}