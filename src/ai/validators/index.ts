import type { ZodType, ZodError } from 'zod'

/** 校验 AI 返回的 JSON */
export function validateAiOutput<T>(
  schema: ZodType<T>,
  raw: string,
): { success: true; data: T } | { success: false; error: ZodError; raw: string } {
  try {
    const parsed = JSON.parse(raw)
    const result = schema.safeParse(parsed)
    if (result.success) {
      return { success: true, data: result.data }
    }
    return { success: false, error: result.error, raw }
  } catch {
    // JSON 解析失败，尝试从 markdown 代码块中提取
    const jsonMatch = raw.match(/```(?:json)?\s*([\s\S]*?)```/)
    if (jsonMatch?.[1]) {
      try {
        const parsed = JSON.parse(jsonMatch[1].trim())
        const result = schema.safeParse(parsed)
        if (result.success) {
          return { success: true, data: result.data }
        }
        return { success: false, error: result.error, raw }
      } catch {
        // 二次解析也失败
      }
    }
    return {
      success: false,
      error: new Error('无法解析 JSON') as unknown as ZodError,
      raw,
    }
  }
}
