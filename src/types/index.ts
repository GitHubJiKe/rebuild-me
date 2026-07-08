/** 用户身体档案 */
export interface Profile {
  id?: number
  createdAt: string
  updatedAt: string
  age: number
  height: number
  currentWeight: number
  targetWeight: number
  targetDate: string
  exerciseLevel: 'none' | 'light' | 'moderate' | 'active'
  dietPreference: string
  weeklyTrainingDays: number
  notes?: string
}

/** 体重记录 */
export interface WeightRecord {
  id?: number
  date: string
  weight: number
  note?: string
  createdAt: string
}

/** 运动记录 */
export interface WorkoutRecord {
  id?: number
  date: string
  exercise: string
  duration: number
  sets?: number
  reps?: number
  fatigue: 1 | 2 | 3 | 4 | 5
  note?: string
  createdAt: string
}

/** 每日饮食建议 */
export interface MealPlan {
  id?: number
  date: string
  data: unknown
  rawResponse: string
  provider: string
  createdAt: string
}

/** 周训练计划 */
export interface WeeklyPlan {
  id?: number
  weekStart: string
  data: unknown
  rawResponse: string
  provider: string
  createdAt: string
}

/** AI 生成历史 */
export interface AiGeneration {
  id?: number
  type: string
  date: string
  provider: string
  modelName: string
  inputContext: string
  rawResponse: string
  parsedData: unknown
  isValid: boolean
  createdAt: string
}

/** 导出记录元信息 */
export interface ExportRecord {
  id?: number
  exportedAt: string
  version: string
  recordCount: number
  format: string
}

/** AI Provider 配置（存 localStorage） */
export interface AiProviderConfig {
  type: 'deepseek' | 'custom'
  deepseekApiKey?: string
  customApiUrl?: string
  customApiKey?: string
  customModelName?: string
  customHeaders?: Record<string, string>
  customSystemPrompt?: string
}

/** 应用配置（存 localStorage） */
export interface AppConfig {
  theme: 'light' | 'dark' | 'system'
  language: 'zh-CN' | 'en'
  aiProvider: AiProviderConfig
  isFirstOpen: boolean
}
