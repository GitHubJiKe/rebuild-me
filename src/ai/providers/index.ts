import type { AiProviderConfig } from '@/types'

export interface AiCompletionRequest {
  messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>
  temperature?: number
  maxTokens?: number
}

export interface AiCompletionResponse {
  content: string
  provider: string
  modelName: string
}

/** 统一的 AI Provider 接口 */
export interface AiProvider {
  readonly name: string
  complete(request: AiCompletionRequest): Promise<AiCompletionResponse>
}

/** DeepSeek Provider */
export class DeepSeekProvider implements AiProvider {
  readonly name = 'deepseek'
  private apiKey: string
  private modelName: string

  constructor(apiKey: string, modelName = 'deepseek-chat') {
    this.apiKey = apiKey
    this.modelName = modelName
  }

  async complete(request: AiCompletionRequest): Promise<AiCompletionResponse> {
    const res = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: this.modelName,
        messages: request.messages,
        temperature: request.temperature ?? 0.7,
        max_tokens: request.maxTokens ?? 2048,
      }),
    })

    if (!res.ok) {
      throw new Error(`DeepSeek API error: ${res.status} ${res.statusText}`)
    }

    const data = await res.json()
    return {
      content: data.choices[0].message.content,
      provider: 'deepseek',
      modelName: this.modelName,
    }
  }
}

/** 自定义 OpenAI-compatible Provider */
export class CustomProvider implements AiProvider {
  readonly name = 'custom'
  private apiUrl: string
  private apiKey: string
  private modelName: string
  private headers?: Record<string, string>

  constructor(config: {
    apiUrl: string
    apiKey: string
    modelName: string
    headers?: Record<string, string>
  }) {
    this.apiUrl = config.apiUrl
    this.apiKey = config.apiKey
    this.modelName = config.modelName
    this.headers = config.headers
  }

  async complete(request: AiCompletionRequest): Promise<AiCompletionResponse> {
    const res = await fetch(this.apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`,
        ...this.headers,
      },
      body: JSON.stringify({
        model: this.modelName,
        messages: request.messages,
        temperature: request.temperature ?? 0.7,
        max_tokens: request.maxTokens ?? 2048,
      }),
    })

    if (!res.ok) {
      throw new Error(`Custom API error: ${res.status} ${res.statusText}`)
    }

    const data = await res.json()
    return {
      content: data.choices[0].message.content,
      provider: 'custom',
      modelName: this.modelName,
    }
  }
}

/** 根据配置创建 Provider */
export function createProvider(config: AiProviderConfig): AiProvider {
  if (config.type === 'deepseek') {
    if (!config.deepseekApiKey) {
      throw new Error('DeepSeek API Key 未配置')
    }
    return new DeepSeekProvider(config.deepseekApiKey)
  }

  if (!config.customApiUrl || !config.customApiKey || !config.customModelName) {
    throw new Error('自定义 Provider 配置不完整')
  }

  return new CustomProvider({
    apiUrl: config.customApiUrl,
    apiKey: config.customApiKey,
    modelName: config.customModelName,
    headers: config.customHeaders,
  })
}
